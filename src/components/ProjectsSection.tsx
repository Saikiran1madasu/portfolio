import { useRef, useEffect, useState } from "react";
import { motion, useInView, useMotionValue, useTransform, animate, AnimatePresence } from "framer-motion";
import { Lock } from "lucide-react";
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
                <div className="absolute top-[10%] left-[10%] w-[500px] h-[500px] bg-neon/[0.06] rounded-full blur-[100px]" />
                <div className="absolute bottom-[10%] right-[10%] w-[500px] h-[500px] bg-neon-blue/[0.07] rounded-full blur-[100px]" />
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

                        {/* Company work can't be shown here (office policy), so say so up front */}
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                            className="group mx-auto mt-10 max-w-3xl rounded-[32px] bg-gradient-to-b from-white/15 to-white/5 p-1.5 text-left shadow-2xl backdrop-blur-xl"
                        >
                            {/* Same double-glass look as the stat cards */}
                            <div className="relative flex flex-col gap-5 overflow-hidden rounded-[26px] border border-white/10 bg-gradient-to-tr from-[#2b1a10] via-[#151210] to-[#0d0d0d] p-6 sm:flex-row sm:items-center md:p-7">
                                <div className="pointer-events-none absolute -left-10 -top-16 h-48 w-48 rounded-full bg-neon/20 blur-[60px] transition-opacity duration-500 group-hover:opacity-80" />
                                <div className="relative flex size-14 shrink-0 items-center justify-center rounded-2xl border border-neon/30 bg-gradient-to-br from-neon/20 to-neon/5">
                                    <Lock className="size-6 text-neon" aria-hidden />
                                </div>
                                <div className="relative flex-1">
                                    <span className="mb-2 inline-block rounded-full border border-neon/30 bg-neon/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-neon">
                                        Under NDA
                                    </span>
                                    <p className="text-sm leading-relaxed text-white/70 md:text-base">
                                        My company projects are <span className="text-white">live products</span>, but under my
                                        company&apos;s policy I can&apos;t showcase them here. I&apos;m happy to walk you through
                                        my role and process in an interview.
                                    </p>
                                </div>
                                <a
                                    href="mailto:saikiran123.madasu@gmail.com"
                                    className="relative shrink-0 self-start rounded-full bg-gradient-to-r from-neon to-neon-blue px-5 py-3 text-sm font-semibold text-black transition-transform duration-200 hover:-translate-y-0.5 sm:self-center"
                                >
                                    Let&apos;s talk →
                                </a>
                            </div>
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
            className={`metal-card ${themeStyle.metal} relative p-1.5 rounded-[48px] bg-gradient-to-b ${themeStyle.outer} backdrop-blur-xl shadow-2xl overflow-hidden min-h-[400px] md:min-h-[500px] flex flex-col group cursor-pointer`}
        >
            {/* Inner Content Container */}
            <div className={`metal-face relative w-full h-full flex-grow rounded-[42px] p-6 md:p-8 flex flex-col justify-center overflow-hidden border border-white/10 ${themeStyle.inner} backdrop-blur-2xl transition-all duration-500`}>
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
