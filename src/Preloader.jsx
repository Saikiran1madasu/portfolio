import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

// Pen-tool preloader, drawn like a real vector editor: the pen tip draws an "SK" monogram along its actual
// bezier path, anchor points drop in as it passes them, the active point shows its handles, and at 100% the
// shape gets a selection box with a size badge, fills, and the name appears. Then everything shrinks into
// a lime dot for the home intro.
// Waits for the real page (window load, fonts, and whatever `waitFor` resolves), never less than MIN_MS.
const MIN_MS = 2000;

// Monogram, in a 240 x 140 artboard. Two subpaths: S, then K.
// Each stroke is its own path so it draws in order (browsers restart dashes on every subpath)
const STROKES = [
    'M 92 32 C 82 14 32 12 30 40 C 28 66 94 60 94 94 C 94 128 36 130 22 108',
    'M 130 18 L 130 122',
    'M 212 18 L 142 76 L 216 122',
];
const PATH = STROKES.join(' ');
// Anchor points with their bezier handles (in / out), the way a vector editor shows them
const ANCHORS = [
    { x: 92, y: 32, out: [82, 14] },
    { x: 30, y: 40, in: [32, 12], out: [28, 66] },
    { x: 94, y: 94, in: [94, 60], out: [94, 128] },
    { x: 22, y: 108, in: [36, 130] },
    { x: 130, y: 18 },
    { x: 130, y: 122 },
    { x: 212, y: 18 },
    { x: 142, y: 76 },
    { x: 216, y: 122 },
];

function onWindowLoad() {
    if (document.readyState === 'complete') return Promise.resolve();
    return new Promise((res) => window.addEventListener('load', () => res(), { once: true }));
}

const Preloader = ({ finishLoading, waitFor }) => {
    const root = useRef(null);
    const stage = useRef(null);
    const strokeEls = useRef([]);
    const fillPath = useRef(null);
    const anchorEls = useRef([]);
    const handleIn = useRef(null);
    const handleOut = useRef(null);
    const pen = useRef(null);
    const select = useRef(null);
    const name = useRef(null);
    const count = useRef(null);
    const dot = useRef(null);
    const finishRef = useRef(finishLoading);
    finishRef.current = finishLoading;

    useLayoutEffect(() => {
        const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        let alive = true;
        const state = { p: 0 };
        const els = strokeEls.current;
        const lens = els.map((e) => e.getTotalLength());
        const starts = lens.map((_, i) => lens.slice(0, i).reduce((a, b) => a + b, 0));
        const total = lens.reduce((a, b) => a + b, 0);
        // Point on the whole drawing at a given length
        const pointAt = (len) => {
            let i = els.length - 1;
            while (i > 0 && len < starts[i]) i--;
            return els[i].getPointAtLength(Math.min(lens[i], Math.max(0.01, len - starts[i])));
        };

        // Where along the drawing each anchor sits
        const at = ANCHORS.map((a) => {
            let best = 0;
            let dist = Infinity;
            for (let i = 0; i <= 800; i++) {
                const l = (i / 800) * total;
                const pt = pointAt(l);
                const d = (pt.x - a.x) ** 2 + (pt.y - a.y) ** 2;
                if (d < dist) { dist = d; best = l; }
            }
            return best;
        });

        const setHandle = (line, a, h) => {
            if (!h) { line.setAttribute('opacity', '0'); return; }
            line.setAttribute('opacity', '1');
            line.querySelector('line').setAttribute('x1', a.x);
            line.querySelector('line').setAttribute('y1', a.y);
            line.querySelector('line').setAttribute('x2', h[0]);
            line.querySelector('line').setAttribute('y2', h[1]);
            line.querySelector('circle').setAttribute('cx', h[0]);
            line.querySelector('circle').setAttribute('cy', h[1]);
        };

        let active = -1;
        const render = () => {
            const len = (state.p / 100) * total;
            els.forEach((e, i) => {
                const drawn = Math.min(lens[i], Math.max(0, len - starts[i]));
                e.style.strokeDashoffset = `${lens[i] - drawn}`;
            });
            const tip = pointAt(len);
            pen.current.setAttribute('transform', `translate(${tip.x} ${tip.y})`);
            // Anchors appear as the pen reaches them; the latest one is "selected" and shows its handles
            let last = -1;
            at.forEach((l, i) => {
                const on = len >= l - 0.5;
                anchorEls.current[i].setAttribute('opacity', on ? '1' : '0');
                if (on) last = i;
            });
            if (last !== active) {
                anchorEls.current.forEach((a, i) => a.classList.toggle('is-active', i === last));
                const a = ANCHORS[last];
                setHandle(handleIn.current, a || {}, a && a.in);
                setHandle(handleOut.current, a || {}, a && a.out);
                active = last;
            }
            const pct = Math.floor(state.p);
            count.current.textContent = pct >= 100 ? 'READY' : `${String(pct).padStart(3, '0')}%`;
            root.current.setAttribute('aria-label', `Loading ${pct}%`);
        };

        const ctx = gsap.context(() => {
            els.forEach((e, i) => { e.style.strokeDasharray = `${lens[i]}`; e.style.strokeDashoffset = `${lens[i]}`; });
            gsap.fromTo('.pen-artboard', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' });
            render();

            // Drawing creeps toward 90% while the page loads, at an even hand-drawn pace...
            const creep = gsap.to(state, { p: 90, duration: 6, ease: 'power1.out', onUpdate: render });

            const done = () => {
                const tl = gsap.timeline({ onComplete: () => finishRef.current() });
                tl.set([handleIn.current, handleOut.current], { opacity: 0 })
                    .to(pen.current, { opacity: 0, duration: 0.15 })
                    // Selection box with its size badge snaps around the shape, anchors hide
                    .to(anchorEls.current, { opacity: 0, duration: 0.15 }, 0.1)
                    .fromTo(select.current, { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0.1)
                    // Shape fills, the name and role come in under it
                    .to(fillPath.current, { opacity: 1, duration: 0.35, ease: 'power2.out' }, 0.25)
                    .to(strokeEls.current, { opacity: 0, duration: 0.3 }, 0.3)
                    .fromTo(name.current, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' }, 0.3);
                if (reduce) return;
                tl.to({}, { duration: 0.45 })
                    .to(select.current, { opacity: 0, duration: 0.15 })
                    // Everything shrinks into the centre and leaves a lime dot for the home intro
                    .to(stage.current, { scale: 0, opacity: 0, duration: 0.45, ease: 'power3.in' })
                    .fromTo(dot.current, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1.4, duration: 0.18, ease: 'power2.out' }, '-=0.1')
                    .to(dot.current, { scale: 1, duration: 0.18, ease: 'power2.inOut' });
            };

            // ...and finishes once everything is actually in
            const start = performance.now();
            Promise.all([
                onWindowLoad(),
                document.fonts ? document.fonts.ready : Promise.resolve(),
                waitFor ? waitFor().catch(() => {}) : Promise.resolve(),
            ]).then(() => {
                const wait = Math.max(0, MIN_MS - (performance.now() - start)) / 1000;
                gsap.delayedCall(wait, () => {
                    if (!alive) return;
                    creep.kill();
                    gsap.to(state, {
                        p: 100,
                        duration: reduce ? 0 : 0.6,
                        ease: 'power1.inOut',
                        onUpdate: render,
                        onComplete: () => { render(); done(); },
                    });
                });
            });
        }, root);

        return () => {
            alive = false;
            ctx.revert();
        };
    }, [waitFor]);

    return (
        <div ref={root} className="glitch-loader pen-canvas" role="status" aria-label="Loading 0%">
            <div ref={stage} className="pen-stage">
                <div className="pen-artboard">
                    <span className="pen-frame-label" aria-hidden="true">Logo / SK</span>
                    <svg className="pen-svg" viewBox="-12 -12 264 164" aria-hidden="true">
                        {/* Filled shape, shown at the end */}
                        <path ref={fillPath} d={PATH} fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" opacity="0" />
                        {/* The stroke the pen is drawing */}
                        {STROKES.map((d, i) => (
                            <path key={i} ref={(r) => { strokeEls.current[i] = r; }} d={d} fill="none" stroke="#c8ff3d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        ))}

                        {/* Bezier handles of the active anchor */}
                        <g ref={handleIn} opacity="0"><line stroke="#7cc4ff" strokeWidth="0.9" /><circle r="2.6" fill="#0b0b0e" stroke="#7cc4ff" strokeWidth="1" /></g>
                        <g ref={handleOut} opacity="0"><line stroke="#7cc4ff" strokeWidth="0.9" /><circle r="2.6" fill="#0b0b0e" stroke="#7cc4ff" strokeWidth="1" /></g>

                        {/* Anchor points */}
                        {ANCHORS.map((a, i) => (
                            <rect
                                key={i}
                                ref={(r) => { anchorEls.current[i] = r; }}
                                className="pen-anchor"
                                x={a.x - 3.2}
                                y={a.y - 3.2}
                                width="6.4"
                                height="6.4"
                                opacity="0"
                            />
                        ))}

                        {/* Selection box with size badge */}
                        <g ref={select} opacity="0">
                            <rect x="14" y="8" width="210" height="128" fill="none" stroke="#7cc4ff" strokeWidth="1" />
                            {[[14, 8], [224, 8], [14, 136], [224, 136]].map(([x, y]) => (
                                <rect key={`${x}-${y}`} x={x - 3} y={y - 3} width="6" height="6" fill="#fff" stroke="#7cc4ff" strokeWidth="1" />
                            ))}
                            <rect x="91" y="143" width="56" height="13" rx="2" fill="#7cc4ff" />
                            <text x="119" y="152.5" textAnchor="middle" fontSize="7.5" fontFamily="ui-sans-serif, system-ui" fill="#06121c">210 × 128</text>
                        </g>

                        {/* Pen cursor: the nib's tip sits exactly on the drawing point */}
                        <g ref={pen}>
                            <g transform="translate(1 -1)">
                                <path
                                    d="M 0 0 L 4 -11 L 11 -18 L 18 -11 L 11 -4 Z"
                                    fill="#fff"
                                    stroke="#000"
                                    strokeWidth="1"
                                    strokeLinejoin="round"
                                />
                                <line x1="0" y1="0" x2="7" y2="-7" stroke="#000" strokeWidth="0.9" />
                                <circle cx="7.6" cy="-7.6" r="1.4" fill="#000" />
                                <path d="M 11 -18 L 14 -21 L 21 -14 L 18 -11" fill="#fff" stroke="#000" strokeWidth="1" strokeLinejoin="round" />
                            </g>
                        </g>
                    </svg>
                </div>

                <div ref={name} className="pen-name-block" style={{ opacity: 0 }}>
                    <p className="pen-title">SAI KIRAN</p>
                    <p className="glitch-role pen-role" style={{ opacity: 1 }}>
                        <span className="glitch-bracket">[</span>
                        <span className="glitch-lime">UI/UX</span>
                        <span className="glitch-bracket">+</span>
                        <span className="glitch-lime">FULL STACK</span>
                        <span className="glitch-sky">DESIGNER</span>
                        <span className="glitch-bracket">]</span>
                    </p>
                </div>
                <p className="glitch-count pen-count">[ <span ref={count}>000%</span> ]</p>
            </div>

            {/* What's left after the stage shrinks away: a lime dot, which the home intro grows from */}
            <span ref={dot} className="glitch-dot" style={{ opacity: 0 }} aria-hidden="true" />
        </div>
    );
};

export default Preloader;
