import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

// Pen-tool preloader: a design cursor traces "SAI KIRAN" as an outline while the page loads,
// the outline gets a Figma-style selection box and fills white at 100%, then it all shrinks into a lime dot.
// Waits for the real page (window load, fonts, and whatever `waitFor` resolves), never less than MIN_MS.
const MIN_MS = 1800;
const ROLES = ['UI/UX', 'FULL STACK'];

function onWindowLoad() {
    if (document.readyState === 'complete') return Promise.resolve();
    return new Promise((res) => window.addEventListener('load', () => res(), { once: true }));
}

const Preloader = ({ finishLoading, waitFor }) => {
    const root = useRef(null);
    const stage = useRef(null);
    const nameBox = useRef(null);
    const outline = useRef(null);
    const fill = useRef(null);
    const pen = useRef(null);
    const handles = useRef(null);
    const select = useRef(null);
    const guides = useRef(null);
    const role = useRef(null);
    const roleText = useRef(null);
    const count = useRef(null);
    const dot = useRef(null);
    const finishRef = useRef(finishLoading);
    finishRef.current = finishLoading;

    useLayoutEffect(() => {
        const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        let alive = true;
        const state = { p: 0 };

        const ctx = gsap.context(() => {
            const render = () => {
                const pct = Math.floor(state.p);
                // Outline is revealed up to the pen; the pen sits on the leading edge
                outline.current.style.clipPath = `inset(-20% ${100 - state.p}% -20% 0)`;
                pen.current.style.left = `${state.p}%`;
                count.current.textContent = `[ ${pct >= 100 ? 'READY' : `${String(pct).padStart(3, '0')}%`} ]`;
                root.current.setAttribute('aria-label', `Loading ${pct}%`);
            };

            // Guides draw in first, like a fresh artboard
            gsap.fromTo(guides.current.children, { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: 'power3.out', stagger: 0.08 });
            gsap.fromTo(pen.current, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.3, delay: 0.15 });

            const loops = [];
            if (!reduce) {
                // The pen bobs over the letter shapes and keeps tweaking its bezier handles
                // The pen glides up and down over the letter shapes at an uneven, hand-drawn rhythm,
                // tilting a little with each stroke, and keeps easing its bezier handles around
                const glide = () => {
                    if (!alive) return;
                    loops.push(gsap.to(pen.current, {
                        y: gsap.utils.random(-12, 12),
                        rotation: gsap.utils.random(-7, 7),
                        duration: gsap.utils.random(0.28, 0.5),
                        ease: 'sine.inOut',
                        onComplete: glide,
                    }));
                };
                glide();
                loops.push(gsap.fromTo(handles.current, { rotation: -24 }, { rotation: 26, duration: 1.1, ease: 'sine.inOut', yoyo: true, repeat: -1 }));
            }

            // Counter creeps toward 90% while the page loads...
            const creep = gsap.to(state, { p: 90, duration: 7, ease: 'power2.out', onUpdate: render });
            render();

            const done = () => {
                loops.forEach((t) => t.kill());
                const tl = gsap.timeline({ onComplete: () => finishRef.current() });
                // Selection box snaps around the name, outline fills white, role appears
                tl.to(pen.current, { y: 0, rotation: 0, duration: 0.25, ease: 'power2.out' })
                    .fromTo(select.current, { opacity: 0, scale: 1.06 }, { opacity: 1, scale: 1, duration: 0.25, ease: 'back.out(2)' }, 0)
                    .to(fill.current, { opacity: 1, duration: 0.35, ease: 'power2.out' }, 0.15)
                    .fromTo(role.current, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 0.2)
                    // Cursor "clicks"
                    .to(pen.current, { scale: 0.8, duration: 0.08, yoyo: true, repeat: 1 }, 0.5);
                // Role flips once to the second title
                tl.call(() => { roleText.current.textContent = ROLES[1]; }, null, 0.85);
                if (reduce) return;
                tl.to({}, { duration: 0.15 })
                    // Everything shrinks into the centre and leaves a lime dot for the home intro
                    .to(stage.current, { scale: 0, opacity: 0, duration: 0.45, ease: 'power3.in' })
                    .to('.glitch-corners', { opacity: 0, duration: 0.3 }, '<')
                    .fromTo(dot.current, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1.4, duration: 0.18, ease: 'power2.out' }, '-=0.1')
                    .to(dot.current, { scale: 1, duration: 0.18, ease: 'power2.inOut' });
            };

            // ...and runs to 100% once everything is actually in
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
                        duration: reduce ? 0 : 0.5,
                        ease: 'power2.out',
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
        <div ref={root} className="glitch-loader" role="status" aria-label="Loading 0%">
            <div className="glitch-corners" aria-hidden="true"><i /><i /><i /><i /></div>

            <div ref={stage} className="pen-stage">
                <div ref={nameBox} className="pen-name">
                    {/* Artboard guides: cap height and baseline */}
                    <div ref={guides} className="pen-guides" aria-hidden="true"><i /><i /></div>
                    <h2 ref={outline} className="pen-word pen-word--outline">SAI KIRAN</h2>
                    <h2 ref={fill} className="pen-word pen-word--fill" aria-hidden="true">SAI KIRAN</h2>
                    {/* Figma-style selection box */}
                    <div ref={select} className="pen-select" aria-hidden="true"><b /><b /><b /><b /></div>
                    {/* Pen cursor riding the leading edge */}
                    <div ref={pen} className="pen-cursor" aria-hidden="true">
                        <svg width="64" height="64" viewBox="-32 -32 64 64" overflow="visible">
                            <g ref={handles}>
                                <line x1="-22" y1="0" x2="22" y2="0" stroke="#7cc4ff" strokeWidth="1" />
                                <circle cx="-22" cy="0" r="3" fill="#000" stroke="#7cc4ff" strokeWidth="1.2" />
                                <circle cx="22" cy="0" r="3" fill="#000" stroke="#7cc4ff" strokeWidth="1.2" />
                            </g>
                            <rect x="-3.5" y="-3.5" width="7" height="7" fill="#fff" stroke="#7cc4ff" strokeWidth="1.2" />
                            {/* Pen nib */}
                            <path d="M 8 -26 L 8 -8 L 12 -12 L 15.5 -5 L 18.5 -6.5 L 15 -13.5 L 21 -13.5 Z" fill="#fff" stroke="#000" strokeWidth="1" strokeLinejoin="round" />
                        </svg>
                    </div>
                </div>

                <p ref={role} className="glitch-role pen-role">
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
