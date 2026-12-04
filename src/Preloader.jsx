import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import GLYPHS from './data/penGlyphs';

// Pen-tool preloader: a Figma-style pen builds "SAI KIRAN" one anchor at a time.
// It clicks to drop an anchor, a rubber-band line follows the pen to the next point, on curves it
// click-drags to pull out bezier handles and bend the segment, and it clicks the first anchor to close
// each shape. Once the name is built and the page is ready, it gets a selection box, fills white,
// and shrinks into a lime dot for the home intro.
const BUILD_S = 8.5; // how long the full construction takes
const ROLES = ['UI/UX', 'FULL STACK'];
const PAD = 0;
const { w: GW, cap: CAP, contours: CONTOURS } = GLYPHS;
const VB = { x: -PAD, y: -PAD, w: GW + PAD * 2, h: CAP + PAD * 2 };

function onWindowLoad() {
    if (document.readyState === 'complete') return Promise.resolve();
    return new Promise((res) => window.addEventListener('load', () => res(), { once: true }));
}

const lerp = (a, b, t) => a + (b - a) * t;
const lerpP = (p, q, t) => [lerp(p[0], q[0], t), lerp(p[1], q[1], t)];
const dist = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const out = (t) => 1 - Math.pow(1 - t, 3);
const pt = (p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
const segD = (s) => (s[0] === 'L' ? `L${pt(s[1])}` : `C${pt(s[1])} ${pt(s[2])} ${pt(s[3])}`);
const end = (s) => s[s.length - 1];
const contourD = (c) => `M${pt(c.start)}${c.segs.map(segD).join('')}Z`;
const FULL_D = CONTOURS.map(contourD).join('');

// Turn the glyph data into a timed list of pen actions
function buildSteps() {
    const steps = [];
    let pen = [VB.x + VB.w * 0.5, CAP + PAD * 2.2];
    const push = (s) => steps.push(s);
    CONTOURS.forEach((c, ci) => {
        push({ kind: 'travel', ci, from: pen, to: c.start, d: 0.1 + Math.min(dist(pen, c.start) / 9000, 0.22) });
        push({ kind: 'click', ci, at: c.start, d: 0.06 });
        let last = c.start;
        const segs = [...c.segs];
        // Close with a straight line when the outline doesn't end on its first point
        if (dist(end(segs[segs.length - 1]), c.start) > 0.5) segs.push(['L', c.start]);
        segs.forEach((s, si) => {
            const to = end(s);
            const closing = si === segs.length - 1;
            push({ kind: 'move', ci, si, from: last, to, d: 0.07 + Math.min(dist(last, to) / 5200, 0.14) });
            if (s[0] === 'C') push({ kind: 'drag', ci, si, from: last, s, d: 0.2 });
            push({ kind: closing ? 'close' : 'click', ci, si, at: to, d: closing ? 0.16 : 0.05 });
            last = to;
        });
        pen = c.start;
    });
    // Scale everything to the target build time
    const natural = steps.reduce((a, s) => a + s.d, 0);
    let t = 0;
    steps.forEach((s) => { s.d *= BUILD_S / natural; s.t0 = t; t += s.d; });
    return { steps, total: t, segsOf: CONTOURS.map((c) => (dist(end(c.segs[c.segs.length - 1]), c.start) > 0.5 ? [...c.segs, ['L', c.start]] : c.segs)) };
}

const PLAN = buildSteps();

const Preloader = ({ finishLoading, waitFor }) => {
    const root = useRef(null);
    const stage = useRef(null);
    const svg = useRef(null);
    const guides = useRef(null);
    const donePath = useRef(null);
    const livePath = useRef(null);
    const bandPath = useRef(null);
    const fillPath = useRef(null);
    const anchors = useRef(null);
    const handle = useRef(null);
    const ring = useRef(null);
    const pen = useRef(null);
    const select = useRef(null);
    const role = useRef(null);
    const roleText = useRef(null);
    const count = useRef(null);
    const dot = useRef(null);
    const finishRef = useRef(finishLoading);
    finishRef.current = finishLoading;

    useLayoutEffect(() => {
        const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        let alive = true;
        let loaded = false;
        let u = 1; // SVG units per screen pixel
        const state = { t: 0 };
        const { steps, total, segsOf } = PLAN;

        const measure = () => {
            const wpx = svg.current?.getBoundingClientRect().width || 1;
            u = VB.w / wpx;
            guides.current.querySelectorAll('line').forEach((l) => l.setAttribute('stroke-dasharray', `${4 * u} ${4 * u}`));
        };

        const square = (p, s) => `M${p[0] - s} ${p[1] - s}h${s * 2}v${s * 2}h${-s * 2}Z`;
        const circle = (p, r) => `M${p[0] - r} ${p[1]}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`;

        let doneCount = -1;
        const render = () => {
            const t = state.t;
            let i = 0;
            while (i < steps.length - 1 && t >= steps[i].t0 + steps[i].d) i++;
            const st = steps[i];
            const k = Math.min(1, Math.max(0, (t - st.t0) / st.d));
            const ci = st.ci;
            const finished = t >= total;
            const segs = segsOf[ci];
            const c = CONTOURS[ci];

            // Shapes closed so far
            const closedN = finished ? CONTOURS.length : ci + (st.kind === 'close' && k >= 1 ? 1 : 0);
            if (closedN !== doneCount) {
                doneCount = closedN;
                donePath.current.setAttribute('d', CONTOURS.slice(0, closedN).map(contourD).join(''));
            }

            let live = '';
            let band = '';
            let penAt = st.at || st.to;
            let pts = [];
            let hd = '';
            let ringD = '';
            let press = 0;

            if (!finished && closedN === ci) {
                const placed = st.kind === 'travel' ? -1 : st.si === undefined ? 0 : st.si + (st.kind === 'move' || st.kind === 'drag' ? 0 : 1);
                pts = placed < 0 ? [] : [c.start, ...segs.slice(0, placed).map(end)];
                live = placed < 0 ? '' : `M${pt(c.start)}${segs.slice(0, placed).map(segD).join('')}`;

                if (st.kind === 'travel') {
                    penAt = lerpP(st.from, st.to, ease(k));
                } else if (st.kind === 'move') {
                    // Rubber band: a straight preview line from the last anchor to the pen
                    penAt = lerpP(st.from, st.to, ease(k));
                    band = `M${pt(st.from)}L${pt(penAt)}`;
                } else if (st.kind === 'drag') {
                    // Click-drag: handles grow out of the new anchor and the segment bends into its curve
                    const s = st.s;
                    const a = st.from;
                    const e = end(s);
                    const kk = out(k);
                    const c1 = lerpP(lerpP(a, e, 1 / 3), s[1], kk);
                    const c2 = lerpP(lerpP(a, e, 2 / 3), s[2], kk);
                    const tip = [e[0] + (e[0] - c2[0]), e[1] + (e[1] - c2[1])];
                    band = `M${pt(a)}C${pt(c1)} ${pt(c2)} ${pt(e)}`;
                    penAt = tip;
                    hd = `M${pt(c2)}L${pt(tip)}`;
                    pts.push(e);
                    press = 1;
                    ringD = circle(c2, 3 * u) + circle(tip, 3 * u);
                } else if (st.kind === 'click' || st.kind === 'close') {
                    press = k < 0.6 ? 1 : 0;
                    if (st.kind === 'close') {
                        live += 'Z';
                        // Figma's little close-path circle on the first anchor
                        ringD = circle(c.start, (6 + 4 * (1 - k)) * u);
                    }
                }
            } else if (finished) {
                penAt = CONTOURS[CONTOURS.length - 1].start;
            }

            livePath.current.setAttribute('d', live);
            bandPath.current.setAttribute('d', band);
            anchors.current.setAttribute('d', pts.map((p) => square(p, 3.2 * u)).join(''));
            handle.current.setAttribute('d', hd);
            ring.current.setAttribute('d', ringD);
            pen.current.setAttribute('transform', `translate(${penAt[0]} ${penAt[1]}) scale(${u * (press ? 0.88 : 1)})`);

            let pct = Math.floor((t / total) * 100);
            if (!loaded) pct = Math.min(pct, 99);
            if (finished && loaded) pct = 100;
            count.current.textContent = `[ ${pct >= 100 ? 'READY' : `${String(pct).padStart(3, '0')}%`} ]`;
            root.current.setAttribute('aria-label', `Loading ${pct}%`);
        };

        const ctx = gsap.context(() => {
            measure();
            window.addEventListener('resize', measure);
            fillPath.current.setAttribute('d', FULL_D);

            // Artboard guides draw in first: cap height and baseline
            guides.current.querySelectorAll('line').forEach((l, n) => {
                gsap.fromTo(l, { attr: { x2: VB.x } }, { attr: { x2: VB.x + VB.w + GW * 0.08 }, duration: 0.6, delay: n * 0.08, ease: 'power3.out' });
            });
            gsap.fromTo(pen.current, { opacity: 0 }, { opacity: 1, duration: 0.25, delay: 0.1 });

            let built = false;
            const finish = () => {
                if (!alive) return;
                render();
                const tl = gsap.timeline({ onComplete: () => finishRef.current() });
                // Selection box snaps around the name, the outlines fill white, the role appears
                tl.to(pen.current, { opacity: 0, duration: 0.2 })
                    .fromTo(select.current, { opacity: 0, scale: 1.06 }, { opacity: 1, scale: 1, duration: 0.25, ease: 'back.out(2)' }, 0)
                    .to(fillPath.current, { opacity: 1, duration: 0.35, ease: 'power2.out' }, 0.15)
                    .fromTo(role.current, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 0.2);
                tl.call(() => { roleText.current.textContent = ROLES[1]; }, null, 0.85);
                if (reduce) return;
                tl.to({}, { duration: 0.35 })
                    // Everything shrinks into the centre and leaves a lime dot for the home intro
                    .to(stage.current, { scale: 0, opacity: 0, duration: 0.45, ease: 'power3.in' })
                    .to('.glitch-corners', { opacity: 0, duration: 0.3 }, '<')
                    .fromTo(dot.current, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1.4, duration: 0.18, ease: 'power2.out' }, '-=0.1')
                    .to(dot.current, { scale: 1, duration: 0.18, ease: 'power2.inOut' });
            };
            const maybeFinish = () => { if (built && loaded) finish(); };

            if (reduce) {
                state.t = total;
                built = true;
                render();
            } else {
                render();
                gsap.to(state, {
                    t: total, duration: total, ease: 'none', delay: 0.35, onUpdate: render,
                    onComplete: () => { built = true; maybeFinish(); },
                });
            }

            Promise.all([
                onWindowLoad(),
                document.fonts ? document.fonts.ready : Promise.resolve(),
                waitFor ? waitFor().catch(() => {}) : Promise.resolve(),
            ]).then(() => {
                if (!alive) return;
                loaded = true;
                render();
                maybeFinish();
            });
        }, root);

        return () => {
            alive = false;
            window.removeEventListener('resize', measure);
            ctx.revert();
        };
    }, [waitFor]);

    const g0 = VB.x;
    return (
        <div ref={root} className="glitch-loader" role="status" aria-label="Loading 0%">
            <div className="glitch-corners" aria-hidden="true"><i /><i /><i /><i /></div>

            <div ref={stage} className="pen-stage">
                <div className="pen-name">
                    <svg ref={svg} className="pen-svg" viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`} overflow="visible" aria-hidden="true">
                        {/* Artboard guides: cap height and baseline */}
                        <g ref={guides} stroke="rgba(124,196,255,0.35)" strokeWidth="1" vectorEffect="non-scaling-stroke">
                            <line x1={g0 - GW * 0.08} y1="0" x2={g0} y2="0" vectorEffect="non-scaling-stroke" />
                            <line x1={g0 - GW * 0.08} y1={CAP} x2={g0} y2={CAP} vectorEffect="non-scaling-stroke" />
                        </g>
                        <path ref={fillPath} fill="#fff" opacity="0" />
                        <path ref={donePath} fill="none" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                        <path ref={livePath} fill="none" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                        <path ref={bandPath} fill="none" stroke="#7cc4ff" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
                        <path ref={handle} fill="none" stroke="#7cc4ff" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                        <path ref={ring} fill="#000" stroke="#7cc4ff" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
                        <path ref={anchors} fill="#fff" stroke="#7cc4ff" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
                        {/* Pen tool cursor, drawn in screen pixels with its nib tip on the anchor */}
                        <g ref={pen} style={{ opacity: 0 }}>
                            <path d="M0 0 L3 -12 L12 -21 L21 -12 L12 -3 Z" fill="#fff" stroke="#000" strokeWidth="1" strokeLinejoin="round" />
                            <path d="M0 0 L9.5 -9.5" stroke="#000" strokeWidth="1" />
                            <circle cx="10.5" cy="-10.5" r="1.8" fill="#000" />
                            <path d="M12 -21 L15 -24 L24 -15 L21 -12" fill="#fff" stroke="#000" strokeWidth="1" strokeLinejoin="round" />
                        </g>
                    </svg>
                    <span className="sr-only">SAI KIRAN</span>
                    {/* Figma-style selection box */}
                    <div ref={select} className="pen-select" aria-hidden="true"><b /><b /><b /><b /></div>
                </div>

                <p ref={role} className="glitch-role pen-role" style={{ opacity: 0 }}>
                    <span className="glitch-bracket">[</span>
                    <span ref={roleText} className="glitch-lime">{ROLES[0]}</span>
                    <span className="glitch-sky">DESIGNER</span>
                    <span className="glitch-bracket">]</span>
                </p>
                <p ref={count} className="glitch-count">[ 000% ]</p>
            </div>

            {/* What's left after the stage shrinks away: a lime dot, which the home intro grows from */}
            <span ref={dot} className="glitch-dot" style={{ opacity: 0 }} aria-hidden="true" />
        </div>
    );
};

export default Preloader;
