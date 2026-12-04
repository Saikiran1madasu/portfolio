import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

// Waits for the real page (window load, fonts, and whatever `waitFor` resolves), never less than MIN_MS
const MIN_MS = 1600;
const ROLES = ['UI/UX', 'FULL STACK'];

function onWindowLoad() {
    if (document.readyState === 'complete') return Promise.resolve();
    return new Promise((res) => window.addEventListener('load', () => res(), { once: true }));
}

const rand = gsap.utils.random;

const Preloader = ({ finishLoading, waitFor }) => {
    const root = useRef(null);
    const screen = useRef(null);
    const name = useRef(null);
    const lime = useRef(null);
    const blue = useRef(null);
    const role = useRef(null);
    const roleText = useRef(null);
    const bar = useRef(null);
    const count = useRef(null);
    const dot = useRef(null);
    const finishRef = useRef(finishLoading);
    finishRef.current = finishLoading;

    useLayoutEffect(() => {
        const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        let alive = true;
        let glitchCall;
        let roleCall;
        const state = { p: 0 };

        const ctx = gsap.context(() => {
            const render = () => {
                const pct = Math.floor(state.p);
                bar.current.style.transform = `scaleX(${state.p / 100})`;
                count.current.textContent = `[ ${pct >= 100 ? 'READY' : `LOADING ${String(pct).padStart(3, '0')}%`} ]`;
                root.current.setAttribute('aria-label', `Loading ${pct}%`);
                if (pct > 35 && !role.current.dataset.on) {
                    role.current.dataset.on = '1';
                    gsap.to(role.current, { opacity: 1, duration: 0.3, ease: 'steps(3)' });
                }
            };

            // ---- Glitch: RGB-split slices jump to random bands every few frames ----
            const burst = () => {
                if (!alive) return;
                const slice = () => {
                    const top = rand(0, 85, 1);
                    return `inset(${top}% 0 ${Math.max(0, 100 - top - rand(6, 30, 1))}% 0)`;
                };
                gsap.set(lime.current, { clipPath: slice(), x: rand(-7, 7, 1), y: rand(-1, 1, 1) });
                gsap.set(blue.current, { clipPath: slice(), x: rand(-7, 7, 1), y: rand(-1, 1, 1) });
                // Now and then the whole word shears sideways
                if (Math.random() < 0.12) {
                    gsap.timeline()
                        .set(name.current, { skewX: rand(-9, 9, 1), x: rand(-4, 4, 1) })
                        .set(name.current, { skewX: 0, x: 0 }, 0.06);
                }
                glitchCall = gsap.delayedCall(rand(0.05, 0.14), burst);
            };

            // ---- Roles swap while it loads, each swap with a little RGB kick ----
            let roleIdx = 0;
            const swapRole = () => {
                if (!alive) return;
                roleIdx = (roleIdx + 1) % ROLES.length;
                roleText.current.textContent = ROLES[roleIdx];
                gsap.timeline()
                    .set(roleText.current, { x: -2, textShadow: '2px 0 #7cc4ff' })
                    .set(roleText.current, { x: 2, textShadow: '-2px 0 #c8ff3d' }, 0.04)
                    .set(roleText.current, { x: 0, textShadow: 'none' }, 0.08);
                roleCall = gsap.delayedCall(0.7, swapRole);
            };

            // ---- 100% -> short hold -> monitor switch-off -> lime dot -> hand over ----
            const switchOff = () => {
                glitchCall?.kill();
                roleCall?.kill();
                gsap.set([lime.current, blue.current], { opacity: 0 });
                if (reduce) {
                    finishRef.current();
                    return;
                }
                gsap.timeline({ delay: 0.38, onComplete: () => finishRef.current() })
                    .to(screen.current, { scaleY: 0.006, filter: 'brightness(3)', duration: 0.3, ease: 'power2.in' })
                    .to(screen.current, { scaleX: 0, duration: 0.25, ease: 'power3.in' })
                    .fromTo(dot.current, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1.4, duration: 0.18, ease: 'power2.out' }, 0.45)
                    .to(dot.current, { scale: 1, duration: 0.2, ease: 'power2.inOut' })
                    .to({}, { duration: 0.05 });
            };

            render();
            if (!reduce) {
                burst();
                roleCall = gsap.delayedCall(0.7, swapRole);
            } else {
                gsap.set([lime.current, blue.current], { opacity: 0 });
            }

            // Counter creeps toward 90% while the page loads...
            const creep = gsap.to(state, { p: 90, duration: 8, ease: 'power2.out', onUpdate: render });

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
                    gsap.to(state, { p: 100, duration: reduce ? 0 : 0.45, ease: 'power2.out', onUpdate: render, onComplete: () => { render(); switchOff(); } });
                });
            });
        }, root);

        return () => {
            alive = false;
            glitchCall?.kill();
            roleCall?.kill();
            ctx.revert();
        };
    }, [waitFor]);

    return (
        <div ref={root} className="glitch-loader" role="status" aria-label="Loading 0%">
            <div ref={screen} className="glitch-screen">
                <div className="glitch-scan" aria-hidden="true" />
                <div className="glitch-corners" aria-hidden="true"><i /><i /><i /><i /></div>

                <div className="glitch-center">
                    <h2 ref={name} className="glitch-name">
                        SAI KIRAN
                        <span ref={lime} className="glitch-layer glitch-layer--lime" aria-hidden="true">SAI KIRAN</span>
                        <span ref={blue} className="glitch-layer glitch-layer--blue" aria-hidden="true">SAI KIRAN</span>
                    </h2>

                    <p ref={role} className="glitch-role">
                        <span className="glitch-bracket">[</span>
                        <span ref={roleText} className="glitch-lime">{ROLES[0]}</span>
                        <span className="glitch-sky">DESIGNER</span>
                        <span className="glitch-bracket">]</span>
                    </p>

                    <div className="glitch-bar" aria-hidden="true">
                        <span ref={bar} style={{ transform: 'scaleX(0)' }} />
                    </div>
                    <p ref={count} className="glitch-count">[ LOADING 000% ]</p>
                </div>
            </div>

            {/* What's left after the screen switches off: a lime dot, which the home intro grows from */}
            <span ref={dot} className="glitch-dot" style={{ opacity: 0 }} aria-hidden="true" />
        </div>
    );
};

export default Preloader;
