import { useLayoutEffect, useRef, useState } from "react";
import { Reveal, useInView, gsap, ScrollTrigger } from "@/lib/motion";

const skills = [
    {
        title: "UX / UI Skills",
        description: "User Research, Wireframing, Prototyping, Interaction Design, Visual Design, Typography, Design Systems and Micro-interactions.",
    },
    {
        title: "Technical Skills",
        description: "HTML & CSS (Design Implementation), React, Responsive Design, Tailwind CSS, Design–Developer Handoff and AI-assisted Development Workflows.",
    },
    {
        title: "Research & Analysis",
        description: "User Behavior Analysis, Competitor Analysis, Problem Framing and Insight Synthesis.",
    },
    {
        title: "Soft Skills",
        description: "Critical Thinking, Clear Communication, Collaboration, Adaptability and Attention to Detail.",
    },
];


/**
 * Track the real rendered size of the section, so the SVG line always fits the content.
 * `top` is where the line starts: the bottom edge of the orange underline under "Skills".
 * `h` is where it stops: the top edge of the last card, so it ends tucked under it.
 * (offsetTop is used, not getBoundingClientRect, so the entrance animations don't skew it.)
 */
function useSize<T extends HTMLElement>() {
    const ref = useRef<T>(null);
    const [size, setSize] = useState({ w: 0, h: 0, top: 0 });
    useLayoutEffect(() => {
        const el = ref.current;
        if (!el) return;
        const update = () => {
            const list = el.querySelector<HTMLElement>("[data-skill-list]");
            const last = list?.lastElementChild as HTMLElement | null;
            const end = list && last ? list.offsetTop + last.offsetTop + 1 : el.offsetHeight;
            const bar = el.querySelector<HTMLElement>("[data-skill-start]");
            const barParent = bar?.offsetParent as HTMLElement | null;
            const top = bar && barParent ? barParent.offsetTop + bar.offsetTop + bar.offsetHeight : 0;
            setSize({ w: el.offsetWidth, h: end, top });
        };
        update();
        const ro = new ResizeObserver(update);
        ro.observe(el);
        return () => ro.disconnect();
    }, []);
    return [ref, size] as const;
}

/** A gentle S-curve down the centre, one bend per gap, ending exactly at `h`. */
function curvyPath(w: number, h: number, bends: number) {
    const x = w / 2;
    const amp = Math.min(60, w * 0.1);
    const step = h / bends;
    let d = `M ${x} 0`;
    for (let i = 0; i < bends; i++) {
        const y0 = i * step;
        const dir = i % 2 === 0 ? -1 : 1;
        d += ` Q ${x + dir * amp} ${y0 + step / 2} ${x} ${y0 + step}`;
    }
    return d;
}

export default function SkillsSection() {
    const [containerRef, { w, h, top }] = useSize<HTMLDivElement>();
    const lineH = Math.max(0, h - top);

    // Draw the line as the section scrolls through the middle of the screen,
    // so it's fully drawn by the time the last card is in view.
    // Same curvy centre line on every screen size; it's re-measured whenever the layout changes.
    const d = w && lineH ? curvyPath(w, lineH, skills.length) : "";

    const lineRef = useRef<SVGPathElement>(null);
    useLayoutEffect(() => {
        const path = lineRef.current;
        const box = containerRef.current;
        if (!path || !box) return;
        // pathLength=1 on the path, so drawing it is just the dash offset going from 1 to 0
        gsap.set(path, { strokeDasharray: "1 1", strokeDashoffset: 1 });
        const st = ScrollTrigger.create({
            trigger: box,
            start: "top 75%",
            end: "bottom 65%",
            onUpdate: (self) => {
                const p = self.progress;
                path.style.strokeDashoffset = String(1 - p);
                path.style.visibility = p > 0.001 ? "visible" : "hidden";
            },
        });
        return () => st.kill();
    }, [containerRef, d]);


    return (
        <section className="bg-[#050506] relative overflow-hidden text-white py-16 md:py-24" id="skills">
            <div ref={containerRef} className="w-full max-w-[600px] mx-auto relative px-4 sm:px-0">
                {d && (
                    <svg
                        className="absolute left-0 pointer-events-none z-0"
                        style={{ top }}
                        width={w}
                        height={lineH}
                        viewBox={`0 0 ${w} ${lineH}`}
                        aria-hidden
                    >
                        {/* faint full track, with the bright line drawing over it on scroll */}
                        <path d={d} stroke="rgba(255,255,255,0.08)" strokeWidth="2" fill="none" />
                        <path
                            ref={lineRef}
                            d={d}
                            pathLength={1}
                            stroke="url(#skills-line)"
                            strokeWidth="2.5"
                            fill="none"
                            strokeLinecap="round"
                            style={{ visibility: "hidden" }}
                        />
                        <defs>
                            <linearGradient id="skills-line" x1="0" y1="0" x2="0" y2={lineH} gradientUnits="userSpaceOnUse">
                                <stop offset="0%" stopColor="#c8ff3d" />
                                <stop offset="100%" stopColor="#7cc4ff" />
                            </linearGradient>
                        </defs>
                    </svg>
                )}

                <Reveal
                    from={{ opacity: 0, y: 20 }}
                    to={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="relative z-10 mb-16 md:mb-20 text-center"
                >
                    <h2 className="inline-block bg-[#050506] px-3 text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">Skills</h2>
                    <div data-skill-start className="w-20 h-1 bg-gradient-to-r from-neon to-neon-blue rounded-full mx-auto" />
                </Reveal>

                {/* gap leaves room for the curve to show between cards, on phones too */}
                <div data-skill-list className="flex flex-col gap-24 sm:gap-[120px] md:gap-[200px] relative z-10 pb-4">
                    {skills.map((skill, index) => (
                        <SkillCard key={index} skill={skill} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function SkillCard({ skill, index }: { skill: typeof skills[0]; index: number }) {
    const cardRef = useRef(null);
    const isInView = useInView(cardRef, { once: true, margin: "-15% 0px" });

    return (
        <Reveal
            ref={cardRef}
            from={{ opacity: 0, y: 30 }}
            to={{ opacity: 1, y: 0 }}
            play={isInView}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="group relative p-5 sm:p-6 md:p-10 rounded-2xl bg-[#111112] border border-neon/30 shadow-[0_0_15px_rgba(200,255,61,0.12)] overflow-hidden"
        >
            <span className="block font-mono text-xs text-neon/60 mb-2">{String(index + 1).padStart(2, "0")}</span>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">{skill.title}</h3>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">{skill.description}</p>
        </Reveal>
    );
}
