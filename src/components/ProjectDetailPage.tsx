import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Pen, Layers, Palette, Grid3x3, Sparkles, Monitor, Smartphone, MousePointer2, Figma, Code } from 'lucide-react';
import { useEffect, useRef, useLayoutEffect, useState } from 'react';
import { useLenis } from 'lenis/react';
import { gsap, ScrollTrigger, toEase } from '@/lib/motion';
import projectsData from '../data/projectsData';
import DecryptedText from './ui/DecryptedText';
import Footer from './Footer';
import FloatingDock from './FloatingDock';
import CaseStudy from './CaseStudy';


const easeOutExpo = [0.16, 1, 0.3, 1];
const heroEase = [0.23, 0.86, 0.39, 0.96];

interface FloatingIconProps {
    icon: React.ReactNode;
    x: string;
    y: string;
    size: number;
    delay: number;
    rotate: number;
    floatRange?: number;
    floatDuration?: number;
    depth: number;
    color: string;
    heroRef: React.RefObject<HTMLElement | null>;
}

function FloatingIcon({ icon, x, y, size, delay, rotate, floatRange = 15, floatDuration = 12, depth, color, heroRef }: FloatingIconProps) {
    const parallaxRef = useRef<HTMLDivElement>(null);
    const enterRef = useRef<HTMLDivElement>(null);
    const floatRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            // Drop in: falls from above, untwists and grows
            gsap.fromTo(enterRef.current, { y: -120, rotation: rotate - 15, scale: 0.5 }, { y: 0, rotation: rotate, scale: 1, duration: 2.4, delay, ease: toEase(heroEase) });
            gsap.fromTo(enterRef.current, { opacity: 0 }, { opacity: 0.55, duration: 1.2, delay, ease: toEase(heroEase) });
            // Slow bob and sway, forever
            gsap.set(floatRef.current, { y: 0, rotation: rotate });
            gsap.to(floatRef.current, { y: floatRange, rotation: rotate + 5, duration: floatDuration / 2, ease: toEase('easeInOut'), yoyo: true, repeat: -1 });
        });
        // Follows the mouse a little, deeper icons more, with a soft spring-like catch-up
        const k = depth * 30;
        const toX = gsap.quickTo(parallaxRef.current, 'x', { duration: 1.1, ease: 'power3.out' });
        const toY = gsap.quickTo(parallaxRef.current, 'y', { duration: 1.1, ease: 'power3.out' });
        const onMove = (e: MouseEvent) => {
            const hero = heroRef.current;
            if (!hero) return;
            const rect = hero.getBoundingClientRect();
            const mx = (e.clientX - rect.left) / rect.width - 0.5;
            const my = (e.clientY - rect.top) / rect.height - 0.5;
            const clamp = (v: number) => Math.max(-0.5, Math.min(0.5, v));
            toX(-clamp(mx) * 2 * k);
            toY(-clamp(my) * 2 * k);
        };
        window.addEventListener('mousemove', onMove);
        return () => {
            window.removeEventListener('mousemove', onMove);
            ctx.revert();
        };
    }, [rotate, delay, floatRange, floatDuration, depth, heroRef]);

    return (
        <div ref={parallaxRef} className="absolute will-change-transform pointer-events-none" style={{ left: x, top: y }}>
            <div ref={enterRef} className="max-md:!opacity-25" style={{ opacity: 0 }}>
                <div ref={floatRef} className="relative" style={{ width: size, height: size }}>
                    <div
                        className="w-full h-full rounded-2xl flex items-center justify-center backdrop-blur-[2px] border-2 border-white/[0.15]"
                        style={{
                            background: `linear-gradient(135deg, ${color}20, transparent)`,
                            boxShadow: `0 8px 32px 0 rgba(255,255,255,0.1), inset 0 0 20px ${color}12`,
                        }}
                    >
                        <div style={{ opacity: 0.6, color: 'rgba(255,255,255,0.8)' }}>
                            {icon}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function GrainOverlay() {
    return (
        <div
            className="fixed inset-0 pointer-events-none z-[100] opacity-[0.06]"
            style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                backgroundRepeat: 'repeat',
                backgroundSize: '128px 128px',
            }}
        />
    );
}

function DotPattern() {
    return (
        <div className="fixed inset-0 pointer-events-none z-[1]" style={{ contain: 'strict' }}>
            <div
                className="absolute inset-0"
                style={{
                    backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)`,
                    backgroundSize: '32px 32px',
                    opacity: 0.2,
                }}
            />
        </div>
    );
}

function HorizontalLine({ delay = 0 }: { delay?: number }) {
    const ref = useRef<HTMLDivElement>(null);
    useLayoutEffect(() => {
        const t = gsap.fromTo(ref.current, { scaleX: 0 }, { scaleX: 1, duration: 1.2, delay, ease: toEase(easeOutExpo) });
        return () => {
            t.kill();
        };
    }, [delay]);
    return (
        <div
            ref={ref}
            className="w-full max-w-6xl mx-auto h-px"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)', transform: 'scaleX(0)' }}
        />
    );
}

export default function ProjectDetailPage() {
    const { slug } = useParams<{ slug: string }>();
    const navigate = useNavigate();
    const project = projectsData.find((p) => p.slug === slug);
    const pageRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);
    const heroContentRef = useRef<HTMLDivElement>(null);
    const heroRef = useRef<HTMLElement>(null);
    const [isReady, setIsReady] = useState(false);

    const backRef = useRef<HTMLButtonElement>(null);
    const glowRef = useRef<HTMLDivElement>(null);

    const lenis = useLenis();

    useLayoutEffect(() => {
        window.scrollTo(0, 0);
        if (lenis) {
            lenis.scrollTo(0, { immediate: true });
        }
        if ('scrollRestoration' in window.history) {
            window.history.scrollRestoration = 'manual';
        }
    }, [slug, lenis]);

    useEffect(() => {
        const timer = requestAnimationFrame(() => setIsReady(true));
        return () => cancelAnimationFrame(timer);
    }, []);

    useEffect(() => {
        if (!imageRef.current || !project) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                imageRef.current,
                { y: 15, opacity: 0, scale: 0.98 },
                { y: 0, opacity: 1, scale: 1, duration: 1.2, delay: 0.8, ease: 'power4.out' }
            );

            gsap.fromTo(
                '.project-image-inner',
                { scale: 1.08 },
                { scale: 1, duration: 1.6, delay: 0.9, ease: 'power3.out' }
            );


            gsap.fromTo(
                '.image-glow',
                { opacity: 0, scale: 0.8 },
                { opacity: 1, scale: 1, duration: 2, delay: 1.2, ease: 'power2.out' }
            );
        }, pageRef);

        return () => ctx.revert();
    }, [project, slug]);

    // Page intro: back button, glow, then the hero lines one after another; the hero drifts up and fades as you scroll
    useLayoutEffect(() => {
        if (!project) return;
        const clearBlur = (el: Element) => { (el as HTMLElement).style.filter = ''; };
        const ctx = gsap.context(() => {
            gsap.fromTo(backRef.current, { opacity: 0, x: -40, filter: 'blur(10px)' }, { opacity: 1, x: 0, filter: 'blur(0px)', duration: 0.7, delay: 0.5, ease: toEase(easeOutExpo), onComplete: () => { if (backRef.current) clearBlur(backRef.current); } });
            gsap.fromTo(glowRef.current, { opacity: 0, scale: 0.5 }, { opacity: 0.07, scale: 1, duration: 2.5, ease: toEase('easeOut') });
            const items = gsap.utils.toArray<HTMLElement>('[data-fade-up]', heroContentRef.current);
            items.forEach((el, i) => {
                gsap.fromTo(el, { opacity: 0, y: 30, filter: 'blur(10px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.8, delay: 0.2 + i * 0.12, ease: toEase(easeOutExpo), onComplete: () => { clearBlur(el); } });
                const tags = el.querySelectorAll('[data-scale-in]');
                if (tags.length) gsap.fromTo(tags, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.5, delay: 0.2 + i * 0.12, ease: toEase([0.34, 1.56, 0.64, 1]) });
            });
            gsap.to('[data-scroll-dot]', { y: 12, duration: 0.75, ease: toEase('easeInOut'), yoyo: true, repeat: -1 });
            const hero = heroRef.current;
            const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
            ScrollTrigger.create({
                start: 0,
                end: 'max',
                onUpdate: (self) => {
                    if (!hero) return;
                    const p = self.progress;
                    gsap.set(hero, { y: -80 * clamp01(p / 0.3), opacity: 1 - clamp01(p / 0.25) });
                },
            });
        }, pageRef);
        return () => ctx.revert();
    }, [project, slug]);

    if (!project) {
        return (
            <div className="min-h-screen bg-[#050506] flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-white mb-4">
                        Project Not Found
                    </h1>
                    <button onClick={() => navigate('/')} className="text-white/60 hover:text-white transition-colors cursor-pointer">
                        Go back home
                    </button>
                </div>
            </div>
        );
    }

    const iconSize = { sm: 48, md: 60, lg: 72 };

    return (
        <div ref={pageRef} className="min-h-screen bg-[#050506] overflow-x-hidden">
            <GrainOverlay />
            <DotPattern />

            {/* Fixed Back Button */}
            <button
                ref={backRef}
                style={{ opacity: 0 }}
                onClick={() => navigate('/')}
                className="fixed top-6 left-6 md:top-10 md:left-10 z-50 flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-gradient-to-b from-white to-white/80 border border-white/40 backdrop-blur-xl text-black shadow-[0_2px_12px_rgba(255,255,255,0.2),inset_0_1px_0_rgba(255,255,255,1),inset_0_-1px_0_rgba(0,0,0,0.05)] hover:from-white hover:to-white/90 hover:shadow-[0_4px_20px_rgba(255,255,255,0.3),inset_0_1px_0_rgba(255,255,255,1),inset_0_-1px_0_rgba(0,0,0,0.05)] transition-all duration-500 cursor-pointer group"
            >
                <ArrowLeft className="size-4 group-hover:-translate-x-1.5 transition-transform duration-500 ease-out" />
                <span className="text-sm font-medium tracking-wide">Back</span>
            </button>

            {/* ========== HERO SECTION ========== */}
            <section
                ref={heroRef}
                className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-20 overflow-hidden"
            >
                {/* Gradient background overlays */}
                <div className="absolute inset-0 bg-gradient-to-br from-neon/[0.03] via-transparent to-neon-blue/[0.03] blur-3xl pointer-events-none" />

                {/* Subtle ambient glow */}
                <div
                    ref={glowRef}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
                    style={{ background: `radial-gradient(circle, ${project.color}20 0%, transparent 70%)` }}
                />

                {/* Floating glassmorphic icons with mouse interaction */}
                <div className="absolute inset-0 overflow-hidden">
                    {isReady && (
                        <>
                            <FloatingIcon icon={<Pen size={22} />} x="8%" y="15%" size={iconSize.md} delay={0.3} rotate={12} depth={0.8} color={project.color} heroRef={heroRef} floatDuration={10} />
                            <FloatingIcon icon={<Layers size={28} />} x="85%" y="20%" size={iconSize.lg} delay={0.5} rotate={-8} depth={1} color={project.color} heroRef={heroRef} floatDuration={14} />
                            <FloatingIcon icon={<Palette size={20} />} x="12%" y="70%" size={iconSize.sm} delay={0.7} rotate={20} depth={0.5} color={project.color} heroRef={heroRef} floatDuration={11} />
                            <FloatingIcon icon={<Grid3x3 size={24} />} x="78%" y="65%" size={iconSize.md} delay={0.4} rotate={-15} depth={0.7} color={project.color} heroRef={heroRef} floatDuration={13} />
                            <FloatingIcon icon={<Sparkles size={18} />} x="25%" y="80%" size={iconSize.sm} delay={0.9} rotate={8} depth={0.4} color={project.color} heroRef={heroRef} floatDuration={9} />
                            <FloatingIcon icon={<Monitor size={26} />} x="70%" y="10%" size={iconSize.md} delay={0.6} rotate={-12} depth={0.9} color={project.color} heroRef={heroRef} floatDuration={12} />
                            <FloatingIcon icon={<Smartphone size={20} />} x="5%" y="45%" size={iconSize.sm} delay={0.8} rotate={15} depth={0.6} color={project.color} heroRef={heroRef} floatDuration={10} />
                            <FloatingIcon icon={<MousePointer2 size={22} />} x="90%" y="45%" size={iconSize.sm} delay={1.0} rotate={-20} depth={0.5} color={project.color} heroRef={heroRef} floatDuration={11} />
                            <FloatingIcon icon={<Figma size={24} />} x="40%" y="5%" size={iconSize.md} delay={0.35} rotate={6} depth={0.8} color={project.color} heroRef={heroRef} floatDuration={13} />
                            <FloatingIcon icon={<Code size={18} />} x="60%" y="85%" size={iconSize.sm} delay={1.1} rotate={-10} depth={0.4} color={project.color} heroRef={heroRef} floatDuration={9} />
                        </>
                    )}
                </div>

                {/* Top/bottom depth gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050506] via-transparent to-[#050506]/80 pointer-events-none z-[2]" />

                {/* Content */}
                <div
                    ref={heroContentRef}
                    className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto"
                >
                    {/* Decorative top line */}
                    <div
                        data-fade-up
                        className="w-px h-16 mb-8 opacity-0"
                        style={{ background: `linear-gradient(to bottom, transparent, ${project.color}60)` }}
                    />

                    {/* Subtitle badge */}
                    <div data-fade-up className="flex items-center gap-3 mb-8 opacity-0">
                        <div className="h-px w-8" style={{ backgroundColor: `${project.color}50` }} />
                        <span className="text-xs md:text-sm font-semibold uppercase tracking-[0.4em]" style={{ color: project.color }}>
                            {project.subtitle}
                        </span>
                        <div className="h-px w-8" style={{ backgroundColor: `${project.color}50` }} />
                    </div>

                    {/* Title with DecryptedText */}
                    <div data-fade-up className="opacity-0">
                        <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold text-white leading-[0.9] tracking-tight">
                            <DecryptedText
                                text={project.title}
                                speed={35}
                                maxIterations={15}
                                className="text-white"
                                parentClassName="inline-block"
                                animateOn="view"
                            />
                        </h1>
                    </div>

                    {/* Decorative line under title */}
                    <div
                        data-fade-up
                        className="mt-6 h-1 rounded-full opacity-0"
                        style={{ width: '80px', background: `linear-gradient(90deg, transparent, ${project.color}, transparent)` }}
                    />

                    {/* Description */}
                    <p data-fade-up className="opacity-0 text-white/40 text-base md:text-lg lg:text-xl mt-8 max-w-2xl mx-auto leading-relaxed font-light">
                        {project.description}
                    </p>

                    {/* Tags */}
                    <div data-fade-up className="flex flex-wrap gap-3 mt-10 justify-center opacity-0">
                        {project.tags.map((tag) => (
                            <span
                                key={tag}
                                data-scale-in
                                className="px-5 py-2 rounded-full text-xs md:text-sm font-medium backdrop-blur-xl border transition-all duration-300 hover:scale-105"
                                style={{
                                    borderColor: `${project.color}20`,
                                    color: `${project.color}cc`,
                                    background: `linear-gradient(135deg, ${project.color}08, ${project.color}03)`,
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.borderColor = `${project.color}40`;
                                    e.currentTarget.style.background = `linear-gradient(135deg, ${project.color}15, ${project.color}08)`;
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.borderColor = `${project.color}20`;
                                    e.currentTarget.style.background = `linear-gradient(135deg, ${project.color}08, ${project.color}03)`;
                                }}
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                    {/* Scroll Indicator */}
                    <div
                        data-fade-up
                        className="opacity-0 mt-14 flex flex-col items-center gap-2 pointer-events-none"
                    >
                        <span className="text-white/30 text-xs font-light tracking-widest uppercase">Scroll</span>
                        <div className="w-[30px] h-[50px] rounded-full border-2 border-white/20 flex justify-center p-2">
                            <div
                                data-scroll-dot
                                className="w-1.5 h-1.5 rounded-full bg-white/50"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* ========== PROJECT IMAGE SECTION ========== */}
            <section className="relative px-4 md:px-8 lg:px-12 pb-24 -mt-8">
                <HorizontalLine delay={1} />

                <div ref={imageRef} className="project-image-wrapper relative max-w-6xl mx-auto" style={{ opacity: 0 }}>
                    <div
                        className="image-glow absolute -inset-8 rounded-3xl pointer-events-none"
                        style={{ background: `radial-gradient(ellipse at center, ${project.color}10 0%, transparent 60%)`, opacity: 0 }}
                    />

                    <div
                        className="relative rounded-2xl overflow-hidden border border-white/[0.06]"
                        style={{ boxShadow: `0 0 100px ${project.color}08, 0 25px 80px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.03)` }}
                    >
                        <div className="overflow-hidden">
                            <div className="project-image-inner">
                                <img src={project.detailImage} alt={`${project.title} — final design mockup`} className="w-full max-h-[80vh] object-contain bg-[#080808]" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ========== CASE STUDY ========== */}
            <CaseStudy key={project.slug} project={project} />

            {/* ========== FOOTER ========== */}
            <Footer />
            <FloatingDock />
        </div>
    );
}
