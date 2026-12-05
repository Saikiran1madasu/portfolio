import { Reveal, Presence, gsap, toEase } from '@/lib/motion';
import { useNavigate } from 'react-router-dom';
import { useLenis } from 'lenis/react';
import { ArrowRight, AlertCircle, Target, Lightbulb, Maximize2, X, Check, Copy } from 'lucide-react';
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import caseStudies, { isTodo, TODO_PREFIX, type CaseStudy as CaseStudyData, type Persona, type Point, type Visual } from '../data/caseStudies';
import projectsData, { type ProjectData } from '../data/projectsData';

const easeOutExpo = [0.16, 1, 0.3, 1];
// Placeholders ("TODO: …") are visible while developing and hidden in the deployed site.
const SHOW_TODOS = import.meta.env.DEV;

const reveal = {
    from: { opacity: 0, y: 30 },
    to: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.8, ease: easeOutExpo },
};

/* ---------- placeholder handling ---------- */

const keep = (s?: string) => !!s && (!isTodo(s) || SHOW_TODOS);

function Text({ value }: { value: string }) {
    if (!isTodo(value)) return <>{value}</>;
    if (!SHOW_TODOS) return null;
    return (
        <span className="inline-block rounded-md border border-dashed border-amber-400/50 bg-amber-400/[0.06] px-2 py-0.5 text-amber-200/80 text-[0.9em] font-normal">
            {value.slice(TODO_PREFIX.length).trim()}
        </span>
    );
}

function countTodos(cs: CaseStudyData) {
    let n = 0;
    const walk = (v: unknown) => {
        if (typeof v === 'string') n += isTodo(v) ? 1 : 0;
        else if (Array.isArray(v)) v.forEach(walk);
        else if (v && typeof v === 'object') Object.values(v).forEach(walk);
    };
    walk(cs);
    return n;
}

/* ---------- full-screen image viewer ---------- */

type Open = { image: string; title: string } | null;

function LightboxImage(props: React.ImgHTMLAttributes<HTMLImageElement>) {
    const ref = useRef<HTMLImageElement>(null);
    useLayoutEffect(() => {
        const t = gsap.fromTo(ref.current, { scale: 0.96, y: 20 }, { scale: 1, y: 0, duration: 0.5, ease: toEase(easeOutExpo) });
        return () => {
            t.kill();
        };
    }, []);
    return <img ref={ref} {...props} />;
}

function Lightbox({ open, onClose }: { open: Open; onClose: () => void }) {
    const lenis = useLenis();
    // Keep the last picture while the viewer fades out
    const [shown, setShown] = useState<Open>(open);
    if (open && open !== shown) setShown(open);
    useEffect(() => {
        if (!open) return;
        lenis?.stop();
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
        window.addEventListener('keydown', onKey);
        return () => {
            window.removeEventListener('keydown', onKey);
            lenis?.start();
        };
    }, [open, onClose, lenis]);

    return createPortal(
        <Presence
                    show={!!open}
                    data-lenis-prevent
                    role="dialog"
                    aria-modal="true"
                    aria-label={shown?.title}
                    from={{ opacity: 0 }}
                    to={{ opacity: 1 }}
                    duration={0.3}
                    onClick={onClose}
                    className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-md overflow-y-auto overscroll-contain"
                >
                    <div className="sticky top-0 flex items-center justify-between px-4 md:px-8 py-4 bg-gradient-to-b from-black/80 to-transparent">
                        <p className="text-xs uppercase tracking-[0.3em] text-white/60">{shown?.title}</p>
                        <button onClick={onClose} aria-label="Close" className="rounded-full bg-white/10 hover:bg-white/20 p-2 text-white cursor-pointer">
                            <X className="size-5" />
                        </button>
                    </div>
                    <LightboxImage
                        src={shown?.image}
                        alt={shown?.title}
                        onClick={(e) => e.stopPropagation()}
                        className="mx-auto mb-10 w-auto max-w-[min(95vw,1600px)] h-auto rounded-xl"
                    />
        </Presence>,
        document.body
    );
}

/** Load a Google Font on demand so the typeface sample shows the real font. */
function useGoogleFont(family: string) {
    useEffect(() => {
        const id = `gf-${family.replace(/\s+/g, '-')}`;
        if (document.getElementById(id)) return;
        const link = document.createElement('link');
        link.id = id;
        link.rel = 'stylesheet';
        // No weight range: some typefaces (e.g. Itim) only ship 400, and asking for 700 makes the request fail.
        link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}&display=swap`;
        document.head.appendChild(link);
    }, [family]);
}

function FontSample({ family }: { family: string }) {
    useGoogleFont(family);
    return (
        <div style={{ fontFamily: `'${family}', sans-serif` }}>
            <p className="text-7xl md:text-8xl text-white leading-none">Aa</p>
            <p className="mt-3 text-2xl text-white/80">{family}</p>
        </div>
    );
}

/* ---------- building blocks ---------- */

function Section({ id, index, label, title, color, children }: { id: string; index: string; label: string; title: string; color: string; children: ReactNode }) {
    return (
        <section id={id} data-phase={id} className="relative scroll-mt-28">
            {/* soft accent glow */}
            <div
                className="pointer-events-none absolute left-1/2 top-24 -translate-x-1/2 w-[900px] max-w-full h-[500px] rounded-full opacity-[0.07] blur-3xl"
                style={{ background: `radial-gradient(circle, ${color}, transparent 70%)` }}
            />
            <Reveal {...reveal} className="relative max-w-6xl mx-auto px-4 md:px-8 py-20 md:py-28">
                <div className="relative mb-12 md:mb-16">
                    {/* oversized outline number */}
                    <span
                        aria-hidden
                        className="absolute -top-10 md:-top-16 -left-1 text-[7rem] md:text-[11rem] font-black leading-none select-none text-transparent"
                        style={{ WebkitTextStroke: `1px ${color}26` }}
                    >
                        {index}
                    </span>
                    <div className="relative flex items-center gap-3 mb-4">
                        <span className="h-px w-8" style={{ backgroundColor: color }} />
                        <span className="text-xs font-semibold uppercase tracking-[0.35em]" style={{ color }}>{label}</span>
                    </div>
                    <h2 className="relative text-4xl md:text-6xl font-bold text-white tracking-tight leading-[1.05]">{title}</h2>
                </div>
                {children}
            </Reveal>
        </section>
    );
}

function Body({ value, large }: { value: string; large?: boolean }) {
    if (!keep(value)) return null;
    return (
        <p className={large ? 'text-white/85 text-xl md:text-3xl leading-snug font-light max-w-4xl' : 'text-white/60 text-base md:text-lg leading-relaxed max-w-3xl'}>
            <Text value={value} />
        </p>
    );
}

function Label({ children, icon, color }: { children: ReactNode; icon?: ReactNode; color?: string }) {
    return (
        <p className="mt-14 mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-white/50">
            {icon && <span className="grid place-items-center size-7 rounded-full" style={{ background: `${color}1a`, color }}>{icon}</span>}
            {children}
        </p>
    );
}

function IconCards({ items, color, icon }: { items: Point[]; color: string; icon: ReactNode }) {
    if (!items.length) return null;
    return (
        <div className="grid gap-4">
            {items.map((p, i) => (
                <Reveal
                    key={i}
                    {...reveal}
                    transition={{ ...reveal.transition, delay: i * 0.06 }}
                    hoverY={-4}
                    className="group relative rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-6 overflow-hidden"
                >
                    <div className="absolute inset-x-0 top-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }} />
                    <div className="flex items-start gap-4">
                        <span className="grid place-items-center size-9 shrink-0 rounded-xl" style={{ background: `${color}14`, color }}>{icon}</span>
                        <div>
                            {p.title && <h3 className="text-white font-semibold mb-1.5">{p.title}</h3>}
                            <p className="text-white/55 text-sm leading-relaxed">{p.detail}</p>
                        </div>
                    </div>
                </Reveal>
            ))}
        </div>
    );
}

function StickyNotes({ items, color }: { items: string[]; color: string }) {
    const tilts = [-2.5, 1.8, -1.2, 2.4];
    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {items.map((p, i) => (
                <Reveal
                    key={i}
                    from={{ opacity: 0, y: 30, rotate: 0 }}
                    to={{ opacity: 1, y: 0, rotate: tilts[i % tilts.length] }}
                    hover={{ rotate: 0, scale: 1.04 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.6, delay: i * 0.08, ease: easeOutExpo }}
                    className="relative aspect-square rounded-lg p-4 md:p-5 flex flex-col justify-between shadow-[0_20px_40px_-15px_rgba(0,0,0,0.7)]"
                    style={{ background: `linear-gradient(160deg, ${color}38, ${color}14)`, border: `1px solid ${color}40` }}
                >
                    {/* folded corner */}
                    <span className="absolute top-0 right-0 size-6 rounded-bl-lg" style={{ background: `linear-gradient(225deg, #050506 50%, ${color}55 50%)` }} />
                    <span className="font-mono text-xs" style={{ color }}>{String(i + 1).padStart(2, '0')}</span>
                    <p className="text-white font-semibold text-sm md:text-lg leading-tight">{p}</p>
                </Reveal>
            ))}
        </div>
    );
}

function IdeaCards({ items, color }: { items: Point[]; color: string }) {
    if (!items.length) return null;
    return (
        <div className="grid md:grid-cols-2 gap-5">
            {items.map((item, i) => (
                <Reveal
                    key={i}
                    {...reveal}
                    transition={{ ...reveal.transition, delay: i * 0.08 }}
                    className="relative rounded-3xl p-px"
                    style={{ background: `linear-gradient(140deg, ${color}66, transparent 45%, ${color}22)` }}
                >
                    <div className="h-full rounded-[calc(1.5rem-1px)] bg-[#0c0c0c] p-7">
                        <div className="flex items-center justify-between mb-6">
                            <Lightbulb className="size-6" style={{ color }} />
                            <span className="font-mono text-xs text-white/30">IDEA {String(i + 1).padStart(2, '0')}</span>
                        </div>
                        {item.title && <h3 className="text-white font-bold text-xl md:text-2xl mb-3 leading-tight">{item.title}</h3>}
                        <p className="text-white/55 leading-relaxed">{item.detail}</p>
                    </div>
                </Reveal>
            ))}
        </div>
    );
}

function PersonaCard({ persona, color, color2 }: { persona: Persona; color: string; color2: string }) {
    return (
        <Reveal as="article" {...reveal} className="relative rounded-3xl border border-white/[0.08] bg-gradient-to-br from-white/[0.04] to-transparent overflow-hidden grid md:grid-cols-[minmax(0,300px)_1fr]">
            {persona.image && (
                <div className="relative bg-white/[0.04]">
                    <img src={persona.image} alt={`Illustration of persona ${persona.name}`} loading="lazy" className="w-full h-72 md:h-full object-cover object-top" />
                    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent md:hidden" />
                </div>
            )}
            <div className="p-6 md:p-10">
                <span className="inline-block rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em]" style={{ background: `${color}1a`, color }}>
                    {persona.role}
                </span>
                <h3 className="text-3xl md:text-4xl font-bold text-white mt-3">{persona.name}</h3>
                {persona.bio && <p className="mt-3 text-white/60 text-sm md:text-base leading-relaxed max-w-2xl">{persona.bio}</p>}
                {persona.facts.length > 0 && (
                    <dl className="mt-4 flex flex-wrap gap-2">
                        {persona.facts.map((f) => (
                            <div key={f.label} className="rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1 text-xs">
                                <dt className="inline text-white/40">{f.label}: </dt>
                                <dd className="inline text-white/85">{f.value}</dd>
                            </div>
                        ))}
                    </dl>
                )}
                {persona.quote && (
                    <blockquote className="relative mt-6 text-white/80 text-lg leading-relaxed pl-8">
                        <span className="absolute left-0 -top-2 text-5xl font-serif leading-none" style={{ color }}>“</span>
                        {persona.quote}
                    </blockquote>
                )}
                {persona.motivation && (
                    <>
                        <p className="mt-6 mb-2 text-xs uppercase tracking-[0.25em] text-white/40">Motivation</p>
                        <p className="text-white/60 text-sm leading-relaxed">{persona.motivation}</p>
                    </>
                )}
                {(persona.techComfort || persona.devices?.length || persona.apps?.length) && (
                    <div className="mt-6 grid sm:grid-cols-3 gap-4">
                        {persona.techComfort && (
                            <div>
                                <p className="mb-2 text-xs uppercase tracking-[0.25em] text-white/40">Tech comfort</p>
                                <div className="flex gap-1.5" aria-label={`${persona.techComfort} out of 5`}>
                                    {[1, 2, 3, 4, 5].map((n) => (
                                        <span key={n} className="h-1.5 w-7 rounded-full" style={{ background: n <= (persona.techComfort || 0) ? color : 'rgba(255,255,255,0.1)' }} />
                                    ))}
                                </div>
                            </div>
                        )}
                        {[['Devices', persona.devices], ['Apps they use', persona.apps]].map(([label, list]) =>
                            list && (list as string[]).length ? (
                                <div key={label as string}>
                                    <p className="mb-2 text-xs uppercase tracking-[0.25em] text-white/40">{label as string}</p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {(list as string[]).map((d) => (
                                            <span key={d} className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 text-xs text-white/70">{d}</span>
                                        ))}
                                    </div>
                                </div>
                            ) : null
                        )}
                    </div>
                )}
                <div className="mt-8 grid sm:grid-cols-2 gap-4">
                    <div className="rounded-2xl bg-white/[0.03] p-5">
                        <p className="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.25em]" style={{ color }}><Target className="size-3.5" /> Goals</p>
                        <ul className="space-y-2.5 text-white/65 text-sm leading-relaxed">
                            {persona.goals.map((g, i) => <li key={i} className="flex gap-2"><Check className="size-4 shrink-0 mt-0.5 text-white/30" />{g}</li>)}
                        </ul>
                    </div>
                    <div className="rounded-2xl bg-white/[0.03] p-5">
                        <p className="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.25em]" style={{ color: color2 }}><AlertCircle className="size-3.5" /> Frustrations</p>
                        <ul className="space-y-2.5 text-white/65 text-sm leading-relaxed">
                            {persona.painPoints.map((p, i) => <li key={i} className="flex gap-2"><span className="mt-2 size-1 shrink-0 rounded-full" style={{ background: color2 }} />{p}</li>)}
                        </ul>
                    </div>
                </div>
                {persona.behaviours && persona.behaviours.length > 0 && (
                    <div className="mt-4 rounded-2xl bg-white/[0.03] p-5">
                        <p className="mb-3 text-xs uppercase tracking-[0.25em] text-white/40">Behaviours</p>
                        <ul className="grid sm:grid-cols-3 gap-3 text-white/65 text-sm leading-relaxed">
                            {persona.behaviours.map((b, i) => <li key={i} className="border-l pl-3" style={{ borderColor: `${color}55` }}>{b}</li>)}
                        </ul>
                    </div>
                )}
                {persona.day && persona.day.length > 0 && (
                    <div className="mt-6">
                        <p className="mb-4 text-xs uppercase tracking-[0.25em] text-white/40">A day in their life</p>
                        <ol className="relative grid sm:grid-cols-4 gap-4 sm:gap-3">
                            <span className="hidden sm:block absolute left-0 right-0 top-[5px] h-px bg-white/10" aria-hidden="true" />
                            {persona.day.map((d) => (
                                <li key={d.time} className="relative pl-5 sm:pl-0 sm:pt-6">
                                    <span className="absolute left-0 top-1 sm:top-0 size-2.5 rounded-full" style={{ background: color, boxShadow: `0 0 10px ${color}88` }} />
                                    <span className="block font-mono text-xs" style={{ color }}>{d.time}</span>
                                    <span className="block mt-1 text-white/65 text-sm leading-snug">{d.moment}</span>
                                </li>
                            ))}
                        </ol>
                    </div>
                )}
            </div>
        </Reveal>
    );
}

function Figure({ visual, alt, color, onOpen }: { visual: Visual; alt: string; color: string; onOpen: (o: Open) => void }) {
    const width = visual.size === 'narrow' ? 'max-w-md' : visual.size === 'wide' ? 'max-w-none' : 'max-w-3xl';
    return (
        <Reveal as="figure" {...reveal} className="mt-16 first:mt-0">
            <figcaption className="mb-5 flex items-center justify-between gap-4">
                <span className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-white/50">
                    <span className="size-1.5 rounded-full" style={{ backgroundColor: color }} />
                    {visual.title}
                </span>
                <span className="hidden sm:inline text-[11px] text-white/30">Click to enlarge</span>
            </figcaption>
            <button
                type="button"
                onClick={() => onOpen({ image: visual.image, title: visual.title })}
                className="group relative block w-full rounded-3xl border border-white/[0.08] p-3 md:p-6 overflow-hidden cursor-zoom-in"
                style={{ background: `radial-gradient(ellipse at top, ${color}14, transparent 60%), rgba(255,255,255,0.015)` }}
            >
                <img
                    src={visual.image}
                    alt={alt}
                    loading="lazy"
                    className={`w-full ${width} mx-auto h-auto rounded-xl shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)] transition-transform duration-700 ease-out group-hover:scale-[1.015]`}
                />
                <span className="absolute top-5 right-5 grid place-items-center size-9 rounded-full bg-black/60 backdrop-blur text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="size-4" />
                </span>
            </button>
        </Reveal>
    );
}

function Swatch({ hex }: { hex: string }) {
    const [copied, setCopied] = useState(false);
    return (
        <button
            type="button"
            onClick={() => {
                navigator.clipboard?.writeText(hex).then(() => {
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1200);
                }).catch(() => {});
            }}
            className="group text-left cursor-pointer"
            title={`Copy ${hex}`}
        >
            <div className="h-32 w-24 md:h-40 md:w-28 rounded-2xl border border-white/10 transition-transform duration-500 group-hover:-translate-y-1.5" style={{ background: hex }} />
            <p className="mt-3 flex items-center gap-1.5 font-mono text-xs text-white/60">
                {copied ? <Check className="size-3 text-neon" /> : <Copy className="size-3 opacity-0 group-hover:opacity-60 transition-opacity" />}
                {copied ? 'Copied' : hex}
            </p>
        </button>
    );
}

/* ---------- sticky progress through the four phases ---------- */

const PHASES = [
    { id: 'discover', label: 'Discover' },
    { id: 'define', label: 'Define' },
    { id: 'ideate', label: 'Ideate' },
    { id: 'design', label: 'Design' },
];

function PhaseNav({ color }: { color: string }) {
    const lenis = useLenis();
    const [active, setActive] = useState<string | null>(null);

    useEffect(() => {
        const els = PHASES.map((p) => document.getElementById(p.id)).filter(Boolean) as HTMLElement[];
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
            },
            { rootMargin: '-45% 0px -50% 0px' }
        );
        els.forEach((el) => io.observe(el));
        // hide the bar above Discover and once the reader is past the Design section
        const onScroll = () => {
            const first = els[0];
            const last = els[els.length - 1];
            const mid = window.innerHeight * 0.5;
            if ((first && first.getBoundingClientRect().top > mid) || (last && last.getBoundingClientRect().bottom < mid)) setActive(null);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => {
            io.disconnect();
            window.removeEventListener('scroll', onScroll);
        };
    }, []);

    const idx = PHASES.findIndex((p) => p.id === active);
    const barRef = useRef<HTMLDivElement>(null);
    const pillRef = useRef<HTMLSpanElement>(null);
    const pillShown = useRef(false);
    useLayoutEffect(() => {
        const bar = barRef.current;
        const pill = pillRef.current;
        if (!bar || !pill) {
            pillShown.current = false;
            return;
        }
        const btn = bar.querySelector<HTMLElement>(`[data-phase-btn="${idx}"]`);
        if (!btn) {
            pill.style.visibility = 'hidden';
            pillShown.current = false;
            return;
        }
        const vars = { x: btn.offsetLeft, width: btn.offsetWidth };
        if (!pillShown.current) {
            gsap.set(pill, { ...vars, visibility: 'visible' });
            pillShown.current = true;
        } else gsap.to(pill, { ...vars, duration: 0.35, ease: 'power3.out', overwrite: 'auto' });
    }, [idx, active]);

    return (
        <Presence
            show={!!active}
            from={{ opacity: 0, y: -20 }}
            to={{ opacity: 1, y: 0 }}
            duration={0.4}
            ease={easeOutExpo}
            className="fixed top-5 md:top-10 left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-2rem)]"
        >
            <nav aria-label="Case study sections">
                <div ref={barRef} className="relative flex items-center gap-1 rounded-full border border-white/10 bg-black/60 backdrop-blur-xl p-1 max-sm:ml-16">
                    {/* One pill that slides to the active phase (a quick, well-damped spring feel) */}
                    <span ref={pillRef} className="absolute left-0 top-1 bottom-1 rounded-full" style={{ backgroundColor: color, visibility: 'hidden' }} />
                    {PHASES.map((p, i) => (
                        <button
                            key={p.id}
                            data-phase-btn={i}
                            onClick={() => (lenis ? lenis.scrollTo(`#${p.id}`, { offset: -40 }) : document.getElementById(p.id)?.scrollIntoView({ behavior: 'smooth' }))}
                            className={`relative rounded-full px-2.5 sm:px-4 py-1.5 text-[11px] sm:text-xs font-medium transition-colors cursor-pointer ${i === idx ? 'text-black' : i < idx ? 'text-white/70' : 'text-white/40 hover:text-white/70'}`}
                        >
                            <span className="relative">{p.label}</span>
                        </button>
                    ))}
                </div>
            </nav>
        </Presence>
    );
}

/* ---------- main ---------- */

export default function CaseStudy({ project }: { project: ProjectData }) {
    const navigate = useNavigate();
    const [open, setOpen] = useState<Open>(null);
    const closeLightbox = useCallback(() => setOpen(null), []);
    const cs = caseStudies[project.slug];
    if (!cs) return null;

    const c = project.color;
    const c2 = project.color2;
    const meta = [
        { label: 'Type', value: cs.type },
        { label: 'Platform', value: cs.platform },
        { label: 'Tools', value: cs.tools },
    ].filter((m) => keep(m.value));
    const learnings = cs.learnings.filter(keep);

    const sections = [
        { key: 'overview', show: keep(cs.overview) },
        { key: 'discover', show: true },
        { key: 'define', show: true },
        { key: 'ideate', show: true },
        { key: 'design', show: true },
        { key: 'outcome', show: cs.outcome.solutions.length > 0 || cs.outcome.next.length > 0 },
        { key: 'learnings', show: learnings.length > 0 },
    ].filter((s) => s.show);
    const num = (key: string) => String(sections.findIndex((s) => s.key === key) + 1).padStart(2, '0');
    const has = (key: string) => sections.some((s) => s.key === key);

    const todos = SHOW_TODOS ? countTodos(cs) : 0;
    const idx = projectsData.findIndex((p) => p.slug === project.slug);
    const next = projectsData[(idx + 1) % projectsData.length];

    return (
        <div className="relative z-10">
            <PhaseNav color={c} />
            <Lightbox open={open} onClose={closeLightbox} />

            {todos > 0 && (
                <div className="max-w-6xl mx-auto px-4 md:px-8 mb-6">
                    <div className="rounded-xl border border-dashed border-amber-400/40 bg-amber-400/[0.05] px-5 py-3 text-sm text-amber-200/80">
                        Draft: {todos} placeholder{todos === 1 ? '' : 's'} left to fill in{' '}
                        <code className="font-mono text-amber-100">src/data/caseStudies.ts</code>. The yellow boxes only show in
                        dev. On the live site, unfilled items are hidden.
                    </div>
                </div>
            )}

            {meta.length > 0 && (
                <Reveal {...reveal} className="max-w-6xl mx-auto px-4 md:px-8">
                    <dl className="grid grid-cols-1 sm:grid-cols-3 gap-px rounded-2xl overflow-hidden border border-white/[0.08] bg-white/[0.08]">
                        {meta.map((m) => (
                            <div key={m.label} className="bg-[#0c0c0c] p-5 md:p-6">
                                <dt className="text-[11px] uppercase tracking-[0.25em] mb-2" style={{ color: `${c}b3` }}>{m.label}</dt>
                                <dd className="text-white text-base md:text-lg font-medium"><Text value={m.value} /></dd>
                            </div>
                        ))}
                    </dl>
                </Reveal>
            )}

            {has('overview') && (
                <Section id="overview" index={num('overview')} label="Overview" title="About the project" color={c}>
                    <Body value={cs.overview} large />
                    <div className="mt-12 flex flex-wrap items-center gap-3">
                        {PHASES.map((p, i) => (
                            <div key={p.id} className="flex items-center gap-3">
                                <span className="rounded-full border px-4 py-2 text-sm text-white/80" style={{ borderColor: `${c}40`, background: `${c}0d` }}>{p.label}</span>
                                {i < PHASES.length - 1 && <ArrowRight className="size-4 text-white/25" />}
                            </div>
                        ))}
                    </div>
                </Section>
            )}

            <Section id="discover" index={num('discover')} label="Discover" title="Understanding the problem" color={c}>
                <Body value={cs.discover.summary} />
                <div className="grid lg:grid-cols-2 gap-x-8">
                    {cs.discover.problems.length > 0 && (
                        <div>
                            <Label icon={<AlertCircle className="size-3.5" />} color={c}>What users struggled with</Label>
                            <IconCards items={cs.discover.problems} color={c} icon={<AlertCircle className="size-4" />} />
                        </div>
                    )}
                    {cs.discover.purpose.length > 0 && (
                        <div>
                            <Label icon={<Target className="size-3.5" />} color={c}>What they need it for</Label>
                            <IconCards items={cs.discover.purpose} color={c} icon={<Target className="size-4" />} />
                        </div>
                    )}
                </div>
            </Section>

            <Section id="define" index={num('define')} label="Define" title="Who I designed for" color={c}>
                <Body value={cs.define.summary} />
                {cs.define.painPoints.length > 0 && (
                    <>
                        <Label>Key pain points</Label>
                        <StickyNotes items={cs.define.painPoints} color={c} />
                    </>
                )}
                {cs.define.personas.length > 0 && (
                    <>
                        <Label>{cs.define.personas.length > 1 ? 'Personas' : 'Persona'}</Label>
                        <div className="mb-8"><Body value={cs.define.personaIntro} /></div>
                        <div className="space-y-8">
                            {cs.define.personas.map((p) => <PersonaCard key={p.name} persona={p} color={c} color2={c2} />)}
                        </div>
                    </>
                )}
            </Section>

            <Section id="ideate" index={num('ideate')} label="Ideate" title="From insight to idea" color={c}>
                <div className="mb-12"><Body value={cs.ideate.summary} /></div>
                <IdeaCards items={cs.ideate.ideas} color={c} />
                {cs.ideate.userFlow && (
                    <div className="mt-16">
                        <Figure visual={{ title: 'User flow', image: cs.ideate.userFlow }} alt={`${project.title} user flow diagram`} color={c} onOpen={setOpen} />
                    </div>
                )}
            </Section>

            <Section id="design" index={num('design')} label="Design" title="Sketch to screen" color={c}>
                <div className="mb-14"><Body value={cs.design.summary} /></div>
                {cs.design.visuals.map((v) => (
                    <Figure key={v.title} visual={v} alt={`${project.title}: ${v.title.toLowerCase()}`} color={c} onOpen={setOpen} />
                ))}

                {(cs.design.colors.length > 0 || cs.design.fonts.length > 0) && (
                    <Reveal {...reveal} className="mt-20 rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6 md:p-10">
                        <p className="mb-8 text-xs uppercase tracking-[0.3em] text-white/50">Colours & typography</p>
                        <div className="grid lg:grid-cols-[1fr_auto] gap-10 items-end">
                            <div className="flex flex-wrap gap-4">
                                {cs.design.colors.map((hex) => <Swatch key={hex} hex={hex} />)}
                            </div>
                            <div className="lg:text-right">
                                {cs.design.fonts.map((f) => <FontSample key={f} family={f} />)}
                                <p className="mt-1 text-xs uppercase tracking-[0.25em] text-white/40">Typeface</p>
                            </div>
                        </div>
                    </Reveal>
                )}
            </Section>

            {has('outcome') && (
                <Section id="outcome" index={num('outcome')} label="Outcome" title="How the design solves it" color={c}>
                    {cs.outcome.solutions.length > 0 && (
                        <div className="rounded-3xl border border-white/[0.08] overflow-hidden divide-y divide-white/[0.06]">
                            <div className="hidden md:grid grid-cols-[minmax(0,2fr)_auto_minmax(0,3fr)] gap-6 px-6 md:px-8 py-4 bg-white/[0.02] text-[11px] uppercase tracking-[0.3em] text-white/40">
                                <span>Pain point</span>
                                <span className="w-5" />
                                <span>What the design does</span>
                            </div>
                            {cs.outcome.solutions.map((s, i) => (
                                <Reveal
                                    key={i}
                                    {...reveal}
                                    transition={{ ...reveal.transition, delay: i * 0.06 }}
                                    className="grid md:grid-cols-[minmax(0,2fr)_auto_minmax(0,3fr)] gap-2 md:gap-6 items-start px-6 md:px-8 py-6"
                                >
                                    <p className="flex items-start gap-3 font-medium" style={{ color: c2 }}>
                                        <AlertCircle className="size-4 shrink-0 mt-1" />
                                        {s.problem}
                                    </p>
                                    <ArrowRight className="hidden md:block size-5 mt-0.5" style={{ color: c }} />
                                    <p className="flex items-start gap-3 text-white/75 leading-relaxed md:pl-0 pl-7">
                                        <Check className="hidden md:block size-4 shrink-0 mt-1" style={{ color: c }} />
                                        {s.solution}
                                    </p>
                                </Reveal>
                            ))}
                        </div>
                    )}
                    {cs.outcome.next.length > 0 && (
                        <>
                            <Label icon={<Target className="size-3.5" />} color={c}>What I'd test next</Label>
                            <ul className="grid md:grid-cols-2 gap-4">
                                {cs.outcome.next.map((n, i) => (
                                    <li key={i} className="rounded-2xl border border-dashed p-5 text-white/65 leading-relaxed" style={{ borderColor: `${c}40` }}>
                                        {n}
                                    </li>
                                ))}
                            </ul>
                        </>
                    )}
                </Section>
            )}

            {has('learnings') && (
                <Section id="learnings" index={num('learnings')} label="Reflection" title="What I'd take forward" color={c}>
                    <ul className="grid md:grid-cols-2 gap-4">
                        {learnings.map((l, i) => (
                            <li key={i} className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 text-white/70 leading-relaxed">
                                <span className="block font-mono text-xs mb-3" style={{ color: c }}>{String(i + 1).padStart(2, '0')}</span>
                                <Text value={l} />
                            </li>
                        ))}
                    </ul>
                </Section>
            )}

            {next && next.slug !== project.slug && (
                <section className="relative max-w-6xl mx-auto px-4 md:px-8 py-16 md:py-24">
                    <button onClick={() => navigate(`/project/${next.slug}`)} className="group relative w-full text-left cursor-pointer rounded-3xl border border-white/[0.08] overflow-hidden">
                        <img src={next.detailImage} alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-35 group-hover:scale-105 transition-all duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#050506] via-[#050506]/80 to-transparent" />
                        <div className="relative flex items-center justify-between gap-6 p-8 md:p-14">
                            <div>
                                <p className="text-xs uppercase tracking-[0.3em] text-white/50 mb-4">Next project</p>
                                <h3 className="text-4xl md:text-7xl font-bold text-white tracking-tight">{next.title}</h3>
                                <p className="mt-2" style={{ color: next.color }}>{next.subtitle}</p>
                            </div>
                            <span className="grid place-items-center size-14 md:size-20 shrink-0 rounded-full border border-white/20 text-white transition-all duration-500 group-hover:translate-x-2" style={{ background: `${next.color}22` }}>
                                <ArrowRight className="size-6 md:size-8" />
                            </span>
                        </div>
                    </button>
                </section>
            )}
        </div>
    );
}
