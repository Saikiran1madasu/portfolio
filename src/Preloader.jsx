import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

// Pen-tool preloader, drawn like a real vector editor: the pen tip draws an "SK" monogram along its actual
// bezier path, anchor points drop in as it passes them, the active point shows its handles, and at 100% the
// shape gets a selection box with a size badge, fills, and the name appears. Then everything shrinks into
// a lime dot for the home intro.
// Waits for the real page (window load, fonts, and whatever `waitFor` resolves), never less than MIN_MS.
const MIN_MS = 2000;

// "SAI KIRAN" drawn as monoline vector strokes, each letter in its own 64 x 100 box (y 10 to 110).
// Every stroke is its own path so it draws in order (browsers restart dashes on every subpath).
const LETTERS = [
    {
        x: 0, // S
        strokes: ['M 58 24 C 50 8 8 6 6 32 C 4 58 60 54 60 84 C 60 114 10 116 2 96'],
        anchors: [
            { x: 58, y: 24, out: [50, 8] },
            { x: 6, y: 32, in: [8, 6], out: [4, 58] },
            { x: 60, y: 84, in: [60, 54], out: [60, 114] },
            { x: 2, y: 96, in: [10, 116] },
        ],
    },
    { x: 84, strokes: ['M 0 110 L 32 10 L 64 110', 'M 13 72 L 51 72'], anchors: [{ x: 0, y: 110 }, { x: 32, y: 10 }, { x: 64, y: 110 }, { x: 13, y: 72 }, { x: 51, y: 72 }] }, // A
    { x: 172, strokes: ['M 0 10 L 0 110'], anchors: [{ x: 0, y: 10 }, { x: 0, y: 110 }] }, // I
    { x: 228, strokes: ['M 0 10 L 0 110', 'M 56 10 L 2 64 L 60 110'], anchors: [{ x: 0, y: 10 }, { x: 0, y: 110 }, { x: 56, y: 10 }, { x: 2, y: 64 }, { x: 60, y: 110 }] }, // K
    { x: 312, strokes: ['M 0 10 L 0 110'], anchors: [{ x: 0, y: 10 }, { x: 0, y: 110 }] }, // I
    {
        x: 340, // R
        strokes: ['M 0 110 L 0 10 L 32 10 C 66 10 66 62 32 62 L 0 62', 'M 28 62 L 60 110'],
        anchors: [{ x: 0, y: 110 }, { x: 0, y: 10 }, { x: 32, y: 10, out: [66, 10] }, { x: 32, y: 62, in: [66, 62] }, { x: 0, y: 62 }, { x: 28, y: 62 }, { x: 60, y: 110 }],
    },
    { x: 420, strokes: ['M 0 110 L 32 10 L 64 110', 'M 13 72 L 51 72'], anchors: [{ x: 0, y: 110 }, { x: 32, y: 10 }, { x: 64, y: 110 }, { x: 13, y: 72 }, { x: 51, y: 72 }] }, // A
    { x: 508, strokes: ['M 0 110 L 0 10 L 60 110 L 60 10'], anchors: [{ x: 0, y: 110 }, { x: 0, y: 10 }, { x: 60, y: 110 }, { x: 60, y: 10 }] }, // N
];
// Shift every x in a path by dx (paths only use absolute M / L / C with x y pairs)
const shift = (d, dx) => {
    let i = 0;
    return d.replace(/-?\d+(\.\d+)?/g, (n) => (i++ % 2 === 0 ? String(+n + dx) : n));
};
const STROKES = LETTERS.flatMap((l) => l.strokes.map((d) => shift(d, l.x)));
const ANCHORS = LETTERS.flatMap((l) =>
    l.anchors.map((a) => ({
        x: a.x + l.x,
        y: a.y,
        in: a.in && [a.in[0] + l.x, a.in[1]],
        out: a.out && [a.out[0] + l.x, a.out[1]],
    }))
);
const PATH = STROKES.join(' ');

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

        // Where along the drawing each anchor sits (anchors are listed in drawing order, so search forward only)
        const STEPS = 4000;
        let from = 0;
        const at = ANCHORS.map((a) => {
            let best = from;
            let dist = Infinity;
            for (let i = from; i <= STEPS; i++) {
                const pt = pointAt((i / STEPS) * total);
                const d = (pt.x - a.x) ** 2 + (pt.y - a.y) ** 2;
                if (d < dist) { dist = d; best = i; }
                if (dist < 0.5 && d > 40) break; // found it and moved past
            }
            from = best;
            return (best / STEPS) * total;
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
                    <span className="pen-frame-label" aria-hidden="true">Name / Vector</span>
                    <svg className="pen-svg" viewBox="-16 -6 600 150" aria-hidden="true">
                        {/* Filled shape, shown at the end */}
                        <path ref={fillPath} d={PATH} fill="none" stroke="#fff" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" opacity="0" />
                        {/* The stroke the pen is drawing */}
                        {STROKES.map((d, i) => (
                            <path key={i} ref={(r) => { strokeEls.current[i] = r; }} d={d} fill="none" stroke="#c8ff3d" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                        ))}

                        {/* Bezier handles of the active anchor */}
                        <g ref={handleIn} opacity="0"><line stroke="#7cc4ff" strokeWidth="1.3" /><circle r="3.8" fill="#0b0b0e" stroke="#7cc4ff" strokeWidth="1.4" /></g>
                        <g ref={handleOut} opacity="0"><line stroke="#7cc4ff" strokeWidth="1.3" /><circle r="3.8" fill="#0b0b0e" stroke="#7cc4ff" strokeWidth="1.4" /></g>

                        {/* Anchor points */}
                        {ANCHORS.map((a, i) => (
                            <rect
                                key={i}
                                ref={(r) => { anchorEls.current[i] = r; }}
                                className="pen-anchor"
                                x={a.x - 4.5}
                                y={a.y - 4.5}
                                width="9"
                                height="9"
                                opacity="0"
                            />
                        ))}

                        {/* Selection box with size badge */}
                        <g ref={select} opacity="0">
                            <rect x="-8" y="2" width="584" height="116" fill="none" stroke="#7cc4ff" strokeWidth="1.2" />
                            {[[-8, 2], [576, 2], [-8, 118], [576, 118]].map(([x, y]) => (
                                <rect key={`${x}-${y}`} x={x - 3} y={y - 3} width="6" height="6" fill="#fff" stroke="#7cc4ff" strokeWidth="1" />
                            ))}
                            <rect x="250" y="126" width="68" height="16" rx="3" fill="#7cc4ff" />
                            <text x="284" y="137.5" textAnchor="middle" fontSize="10" fontFamily="ui-sans-serif, system-ui" fill="#06121c">584 × 116</text>
                        </g>

                        {/* Pen cursor: the nib's tip sits exactly on the drawing point */}
                        <g ref={pen}>
                            <g transform="translate(1 -1) scale(1.5)">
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
