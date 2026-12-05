import { useRef, useEffect, useState } from "react";
import { motion, useInView, useMotionValue, useTransform, animate, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import DecryptedText from "./ui/DecryptedText";

const stats = [
    {
        number: 13,
        label: "Websites",
        theme: "orange",
        primary: "Designed and developed responsive websites across fintech, marketing, and dashboard platforms.",
        secondary: "Handled UX, UI, and front-end implementation using HTML and CSS, delivering scalable and conversion-focused web experiences."
    },
    {
        number: 3,
        label: "Applications",
        theme: "silver",
        primary: "Designed complete mobile application experiences from concept to high-fidelity UI.",
        secondary: "Created user flows, wireframes, and polished interfaces, working closely with developers to ensure usability and smooth implementation."
    },
    {
        number: 3,
        label: "Freelance",
        theme: "dark",
        primary: "Designed and developed digital products independently for freelance clients.",
        secondary: "Delivered one mobile application design and two fully developed responsive websites, managing UX, UI, and front-end execution end to end."
    },
];

export default function ProjectsSection() {
    return (
        <section className="bg-[#050506] text-white py-24 sm:py-32 relative overflow-hidden" id="projects">
            {/* Background Ambience */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[10%] left-[10%] w-[500px] h-[500px] scale-[1.6] bg-[radial-gradient(closest-side,rgba(200,255,61,0.06)_45%,transparent)]" />
                <div className="absolute bottom-[10%] right-[10%] w-[500px] h-[500px] scale-[1.6] bg-[radial-gradient(closest-side,rgba(124,196,255,0.07)_45%,transparent)]" />
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">

                {/* Header & Impact Statement (Centered Top) */}
                <div className="mb-20">
                    <div className="flex items-center space-x-4 mb-8">
                        <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent flex-grow" />
                        <h3 className="text-xl font-medium text-white/80 uppercase tracking-widest">Professional Projects</h3>
                        <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent flex-grow" />
                    </div>

                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight text-white mb-6">
                            <span className="block">Delivering</span>
                            <div className="inline-flex flex-wrap justify-center gap-x-4">
                                <DecryptedText
                                    text="Measurable"
                                    speed={40}
                                    maxIterations={15}
                                    className="text-transparent bg-clip-text bg-gradient-to-r from-neon to-neon-blue"
                                    parentClassName="inline-block"
                                    animateOn="view"
                                />
                                <DecryptedText
                                    text="Impact"
                                    speed={40}
                                    maxIterations={15}
                                    className="text-neon"
                                    parentClassName="inline-block"
                                    animateOn="view"
                                />
                            </div>
                            <span className="block mt-1">Across Digital Experiences.</span>
                        </h2>

                        {/* Company work can't be shown here (office policy): one editorial line and a round CTA */}
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                            className="mx-auto mt-14 max-w-4xl rounded-[28px] border border-white/10 bg-white/[0.03] p-6 text-left sm:p-10 md:p-12"
                        >
                            <span className="text-[11px] font-medium uppercase tracking-[0.3em] text-white/45">Under NDA</span>
                            {/* Heading with the round "Let's talk" button beside it, on every screen size */}
                            <div className="mt-3 flex items-center justify-between gap-5 sm:gap-8">
                                <p className="text-[1.65rem] font-bold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl">
                                    Some of my best
                                    <br />
                                    work is <em className="font-bold text-neon">private.</em>
                                </p>
                                <a
                                    href="mailto:saikiran123.madasu@gmail.com"
                                    aria-label="Let's talk about my company work"
                                    className="group flex shrink-0 flex-col items-center gap-2 sm:gap-3"
                                >
                                    <span className="grid size-14 place-items-center rounded-full bg-neon text-black shadow-[0_0_30px_rgba(200,255,61,0.25)] transition-transform duration-300 group-hover:scale-105 sm:size-20 md:size-24">
                                        <ArrowUpRight className="size-6 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:size-8 md:size-9" strokeWidth={2.2} />
                                    </span>
                                    <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-neon sm:text-[11px]">Let&apos;s talk</span>
                                </a>
                            </div>
                            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/60 md:text-base">
                                My company projects are live products, kept under NDA. Ask me for the story behind them in an interview.
                            </p>
                        </motion.div>
                    </div>
                </div>

                {/* Cards Grid - Full Width */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full px-4 md:px-0">
                    {stats.map((stat, index) => (
                        <StatsCard key={index} stat={stat} index={index} />
                    ))}
                </div>

            </div>
        </section>
    );
}

function Counter({ value }: { value: number }) {
    const count = useMotionValue(0);
    const rounded = useTransform(count, (latest) => Math.round(latest));
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (isInView) {
            animate(count, value, { duration: 2, ease: "easeOut" });
        }
    }, [isInView, value]);

    return <motion.span ref={ref}>{rounded}</motion.span>;
}

function StatsCard({ stat, index }: { stat: typeof stats[0], index: number }) {
    const cardRef = useRef(null);
    const isInView = useInView(cardRef, { once: true, margin: "-50px" });
    const [isHovered, setIsHovered] = useState(false);

    // Refined Gradients to match the "Double Glass" look
    const getThemeStyles = (theme: string) => {
        switch (theme) {
            case 'orange':
                return {
                    // Outer rim gradient
                    outer: 'from-white/10 to-white/5',
                    metal: 'metal--rose',
                    // Inner content gradient (Sunset: Peach/Orange bottom-left -> Blue/Grey top-right)
                    inner: 'bg-gradient-to-tr from-[#FFB4A2] via-[#E5989B]/20 to-[#6D6875]/80',
                    text: 'text-[#FFD7BA]',
                    accent: 'text-white'
                };
            case 'silver':
                return {
                    outer: 'from-white/20 to-white/5',
                    metal: 'metal--silver',
                    inner: 'bg-gradient-to-tr from-white/90 via-[#A0A0A0]/20 to-[#2b2b2b]/90',
                    text: 'text-white',
                    accent: 'text-black'
                };
            case 'dark':
                return {
                    outer: 'from-white/10 to-white/5',
                    metal: 'metal--gunmetal',
                    inner: 'bg-gradient-to-tr from-[#2b2b2b] via-[#1a1a1a] to-black',
                    text: 'text-neutral-400',
                    accent: 'text-white'
                };
            default:
                return { outer: '', metal: '', inner: '', text: '', accent: '' };
        }
    };

    const themeStyle = getThemeStyles(stat.theme);

    return (
        <motion.div
            ref={cardRef}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
            whileHover={{ y: -5 }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            onClick={() => setIsHovered(!isHovered)}
            className={`metal-card ${themeStyle.metal} relative p-1.5 rounded-[48px] bg-gradient-to-b ${themeStyle.outer} shadow-2xl overflow-hidden min-h-[400px] md:min-h-[500px] flex flex-col group cursor-pointer`}
        >
            {/* Inner Content Container */}
            <div className={`metal-face relative w-full h-full flex-grow rounded-[42px] p-6 md:p-8 flex flex-col justify-center overflow-hidden border border-white/10 ${themeStyle.inner} transition-all duration-500`}>
                {/* Brushed grain, polished sheen and a light sweep on hover */}
                <div className="metal-brush" aria-hidden="true" />
                <div className="metal-sheen" aria-hidden="true" />

                {/* Background Glow */}
                {stat.theme !== 'dark' && (
                    <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-b from-transparent to-black/10 pointer-events-none" />
                )}

                {/* Bottom Content Area */}
                <div className="relative z-10 flex flex-col gap-6">

                    {/* Number & Plus */}
                    <div className="flex items-start leading-none">
                        <h4 className={`text-7xl md:text-9xl font-light tracking-tighter ${themeStyle.accent}`}>
                            <Counter value={stat.number} />
                        </h4>
                        <span className={`text-4xl md:text-6xl font-light mt-2 md:mt-4 ml-1 ${themeStyle.accent}`}>+</span>
                    </div>

                    {/* Label & Description (Swap Animation) */}
                    <div className="flex flex-col gap-4 relative min-h-[140px] md:min-h-[120px]">
                        <p className={`text-2xl md:text-3xl font-medium tracking-wide ${themeStyle.accent}`}>{stat.label}</p>

                        <div className="relative">
                            <AnimatePresence mode="wait">
                                {!isHovered && (
                                    <motion.p
                                        key="primary"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.3 }}
                                        className={`absolute top-0 left-0 text-sm md:text-base font-normal leading-relaxed opacity-80 max-w-[95%] ${stat.theme === 'silver' ? 'text-black/80' : 'text-white/80'}`}
                                    >
                                        {stat.primary}
                                    </motion.p>
                                )}
                                {isHovered && (
                                    <motion.p
                                        key="secondary"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.3 }}
                                        className={`absolute top-0 left-0 text-sm md:text-base font-normal leading-relaxed opacity-90 max-w-[95%] ${stat.theme === 'silver' ? 'text-black' : 'text-white'}`}
                                    >
                                        {stat.secondary}
                                    </motion.p>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                </div>

            </div>
        </motion.div>
    );
}
