import { TimelineContent } from "@/components/ui/timeline-animation";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

const ROLES = ["UI/UX Designer", "Full Stack Designer"];

// The dashed role box: takes turns between the roles, sliding the words and easing the box to fit
function RoleSwap() {
    const box = useRef<HTMLSpanElement>(null);
    const items = useRef<(HTMLSpanElement | null)[]>([]);
    useLayoutEffect(() => {
        const width = (i: number) => items.current[i]?.offsetWidth ?? 0;
        let index = 0;
        items.current.forEach((el, i) => el && gsap.set(el, { yPercent: i === 0 ? 0 : 110, opacity: i === 0 ? 1 : 0 }));
        const fit = () => box.current && gsap.set(box.current, { width: width(index) });
        fit();
        document.fonts?.ready.then(fit);
        window.addEventListener("resize", fit);
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const id = window.setInterval(() => {
            const prev = items.current[index];
            index = (index + 1) % ROLES.length;
            const next = items.current[index];
            if (!prev || !next || !box.current) return;
            if (reduce) {
                gsap.set(prev, { opacity: 0 });
                gsap.set(next, { yPercent: 0, opacity: 1 });
                fit();
                return;
            }
            gsap.to(prev, { yPercent: -110, opacity: 0, duration: 0.5, ease: "power3.out" });
            gsap.fromTo(next, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, ease: "power3.out", delay: 0.12 });
            gsap.to(box.current, { width: width(index), duration: 0.55, ease: "power2.inOut" });
        }, 2800);
        return () => {
            window.clearInterval(id);
            window.removeEventListener("resize", fit);
        };
    }, []);
    return (
        <span className="inline-block px-3 py-1 mx-2 align-middle border-2 border-dashed border-neon-blue text-neon-blue rounded-lg text-2xl sm:text-4xl md:text-5xl lg:text-6xl transform translate-y-[-2px]">
            <span className="sr-only">{ROLES.join(" and ")}</span>
            <span ref={box} aria-hidden="true" className="relative inline-grid overflow-hidden whitespace-nowrap align-bottom py-[0.08em] -my-[0.08em]">
                {ROLES.map((r, i) => (
                    <span key={r} ref={(el) => { items.current[i] = el; }} className="[grid-area:1/1] justify-self-start">
                        {r}
                    </span>
                ))}
            </span>
        </span>
    );
}

export default function AboutSection2() {
    const heroRef = useRef<HTMLDivElement>(null);

    const revealVariants = {
        visible: (i: number) => ({
            y: 0,
            opacity: 1,
            filter: "blur(0px)",
            transition: {
                delay: i * 0.2,
                duration: 0.8,
                ease: "easeOut",
            },
        }),
        hidden: {
            filter: "blur(10px)",
            y: 20,
            opacity: 0,
        },
    };

    return (
        <section className="pt-[40px] pb-24 sm:pb-32 px-4 md:px-8 bg-[#050506] relative overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#050506] to-[#050506] pointer-events-none" />

            <div className="max-w-6xl mx-auto relative z-10 w-full" ref={heroRef}>

                {/* Main Manifesto Text */}
                <div className="mb-16 md:mb-24">
                    <div className="mb-16 md:mb-24">
                        <h3 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-medium text-white leading-[1.2] tracking-tight">
                            <ScrollReveal as="span">I am a</ScrollReveal>
                            <RoleSwap />
                            <ScrollReveal as="span">focused on creating</ScrollReveal>
                            <span className="inline-block px-3 py-1 mx-2 align-middle border-2 border-dotted border-neon text-neon rounded-lg text-2xl sm:text-4xl md:text-5xl lg:text-6xl transform translate-y-[-2px]">easy-to-use</span>
                            <ScrollReveal as="span">digital experiences. My goal is to balance visual appeal with</ScrollReveal>
                            <span className="inline-block px-3 py-1 mx-2 align-middle border-2 border-dotted border-neon text-neon rounded-lg text-2xl sm:text-4xl md:text-5xl lg:text-6xl transform translate-y-[-2px]">functionality</span>
                            <ScrollReveal as="span">and make complex problems simple for users.</ScrollReveal>
                        </h3>
                    </div>
                </div>

                {/* Bottom Row: Label & Button */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 border-t border-white/10 pt-8">

                    {/* Label */}
                    <TimelineContent
                        as="div"
                        animationNum={1}
                        timelineRef={heroRef}
                        customVariants={revealVariants}
                        className="w-full"
                    >
                        <h4 className="text-white font-semibold text-lg mb-4">About Me</h4>
                        <div className="flex flex-col gap-6">
                            <p className="text-white/60 text-base leading-relaxed">
                                Every project starts with people, not pixels. I talk to real users to understand what
                                frustrates them, turn those insights into personas and clear pain points, and sketch ideas
                                on paper. From there, I build wireframes in Balsamiq and craft the final UI in Figma.
                            </p>
                            <p className="text-white/60 text-base leading-relaxed">
                                You can see the skills and tools behind that process just below.
                            </p>
                        </div>
                    </TimelineContent>


                </div>

            </div>
        </section>
    );
}
