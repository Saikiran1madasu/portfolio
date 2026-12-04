import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

// Waits for the real page (window load, fonts, and whatever `waitFor` resolves), never less than MIN_MS
const MIN_MS = 1600;

function onWindowLoad() {
    if (document.readyState === 'complete') return Promise.resolve();
    return new Promise((res) => window.addEventListener('load', () => res(), { once: true }));
}

const ROLES = ['UI/UX', 'FULL STACK'];

const Preloader = ({ finishLoading, waitFor }) => {
    const [progress, setProgress] = useState(0);
    const [phase, setPhase] = useState('loading'); // loading -> settled -> off
    const [roleIdx, setRoleIdx] = useState(0);
    const loaded = useRef(false);
    const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    // Real loading
    useEffect(() => {
        let alive = true;
        const start = performance.now();
        Promise.all([
            onWindowLoad(),
            document.fonts ? document.fonts.ready : Promise.resolve(),
            waitFor ? waitFor().catch(() => {}) : Promise.resolve(),
        ]).then(() => {
            const wait = Math.max(0, MIN_MS - (performance.now() - start));
            setTimeout(() => { if (alive) loaded.current = true; }, wait);
        });
        return () => { alive = false; };
    }, [waitFor]);

    // Counter: creeps toward 90% while loading, runs to 100% once everything is in
    useEffect(() => {
        let raf;
        let p = 0;
        const tick = () => {
            const target = loaded.current ? 100 : 90;
            p += (target - p) * (loaded.current ? 0.14 : 0.025);
            if (loaded.current && p > 99.4) p = 100;
            setProgress(p);
            if (p >= 100) {
                setPhase('settled');
                return;
            }
            raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, []);

    // Roles swap while it loads
    useEffect(() => {
        const id = setInterval(() => setRoleIdx((i) => (i + 1) % ROLES.length), 700);
        return () => clearInterval(id);
    }, []);

    // 100% -> short hold -> monitor switch-off -> hand over to the home page
    useEffect(() => {
        if (phase === 'settled') {
            const t = setTimeout(() => setPhase('off'), reduce ? 0 : 380);
            return () => clearTimeout(t);
        }
        if (phase === 'off') {
            const t = setTimeout(finishLoading, reduce ? 0 : 720);
            return () => clearTimeout(t);
        }
    }, [phase, finishLoading, reduce]);

    const pct = Math.floor(progress);
    const glitching = phase !== 'settled' || pct < 100;

    return (
        <motion.div
            className="glitch-loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            role="status"
            aria-label={`Loading ${pct}%`}
        >
            <motion.div
                className="glitch-screen"
                animate={
                    phase === 'off'
                        ? { scaleY: [1, 0.006, 0.006], scaleX: [1, 1, 0], filter: ['brightness(1)', 'brightness(3)', 'brightness(3)'] }
                        : { scaleY: 1, scaleX: 1 }
                }
                transition={{ duration: 0.55, times: [0, 0.55, 1], ease: 'easeIn' }}
            >
                <div className="glitch-scan" aria-hidden="true" />
                <div className="glitch-corners" aria-hidden="true"><i /><i /><i /><i /></div>

                <div className="glitch-center">
                    <h2 className={`glitch-name ${glitching ? 'is-glitching' : ''}`} data-text="SAI KIRAN">SAI KIRAN</h2>

                    <p className={`glitch-role ${pct > 35 ? 'is-on' : ''}`}>
                        <span className="glitch-bracket">[</span>
                        <span className="glitch-lime" data-text={ROLES[roleIdx]}>{ROLES[roleIdx]}</span>
                        <span className="glitch-sky">DESIGNER</span>
                        <span className="glitch-bracket">]</span>
                    </p>

                    <div className="glitch-bar" aria-hidden="true">
                        <span style={{ transform: `scaleX(${progress / 100})` }} />
                    </div>
                    <p className="glitch-count">[ {pct >= 100 ? 'READY' : `LOADING ${String(pct).padStart(3, '0')}%`} ]</p>
                </div>
            </motion.div>

            {/* What's left after the screen switches off: a lime dot, which the home intro grows from */}
            {phase === 'off' && (
                <motion.span
                    className="glitch-dot"
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={{ opacity: [0, 1, 1], scale: [0.4, 1.4, 1] }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    aria-hidden="true"
                />
            )}
        </motion.div>
    );
};

export default Preloader;
