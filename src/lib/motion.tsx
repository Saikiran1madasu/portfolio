/* eslint-disable react-refresh/only-export-components */
/**
 * One motion engine for the whole site: GSAP.
 * These helpers replace the Framer Motion pieces we used, with the same timings and curves,
 * so every animation looks the same as before while only one animation loop runs.
 */
import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(ScrollTrigger, CustomEase);

export { gsap, ScrollTrigger };

type EaseInput = string | number[] | undefined;

// The same cubic-bezier curves Framer Motion uses by name
const NAMED: Record<string, string> = {
    linear: "none",
    easeIn: "0.42,0,1,1",
    easeOut: "0,0,0.58,1",
    easeInOut: "0.42,0,0.58,1",
};
const cache = new Map<string, gsap.EaseFunction | string>();

/** A Framer-style ease ("easeOut", [0.22, 1, 0.36, 1]) as a GSAP ease */
export function toEase(e: EaseInput = "easeOut"): gsap.EaseFunction | string {
    const key = Array.isArray(e) ? e.join(",") : NAMED[e] ?? e;
    if (key === "none") return "none";
    if (!/^[\d.,\s-]+$/.test(key)) return key; // already a GSAP ease name
    let fn = cache.get(key);
    if (!fn) {
        const [x1, y1, x2, y2] = key.split(",").map(Number);
        fn = CustomEase.create(`bz-${key}`, `M0,0 C${x1},${y1} ${x2},${y2} 1,1`) as unknown as gsap.EaseFunction;
        cache.set(key, fn);
    }
    return fn;
}

export type InViewOptions = { once?: boolean; margin?: string; amount?: number };

/** True while the element is on screen (or once it has been, with once). Same options as Framer's useInView. */
export function useInView(ref: React.RefObject<Element | null>, { once = false, margin = "0px", amount = 0 }: InViewOptions = {}) {
    const [inView, setInView] = React.useState(false);
    React.useEffect(() => {
        const el = ref.current;
        if (!el || typeof IntersectionObserver === "undefined") {
            setInView(true);
            return;
        }
        const io = new IntersectionObserver(
            (entries) => {
                // A fast scroll can deliver several entries at once: the last is the current state
                const on = entries[entries.length - 1].isIntersecting;
                if (on) {
                    setInView(true);
                    if (once) io.disconnect();
                } else if (!once) setInView(false);
            },
            { rootMargin: margin, threshold: amount }
        );
        io.observe(el);
        return () => io.disconnect();
    }, [ref, once, margin, amount]);
    return inView;
}

type Vars = { opacity?: number; x?: number; y?: number; scale?: number; rotate?: number };
type Transition = { duration?: number; delay?: number; ease?: EaseInput };

type RevealProps = React.HTMLAttributes<HTMLElement> & {
    as?: keyof React.JSX.IntrinsicElements;
    /** Starting look, like Framer's `initial` */
    from: Vars;
    /** End look, like `whileInView` / `animate` */
    to: Vars;
    transition?: Transition;
    viewport?: InViewOptions;
    /** Drive it from outside instead of the viewport (like `animate={cond ? a : b}`); false plays it back to `from` */
    play?: boolean;
    /** Lift on hover, like `whileHover={{ y: -5 }}` */
    hoverY?: number;
    /** Any hover look, like `whileHover={{ rotate: 0, scale: 1.04 }}` */
    hover?: Vars;
    onHoverStart?: () => void;
    onHoverEnd?: () => void;
};

/** Fades/slides an element in when it scrolls into view, the way `motion.div` with `whileInView` did */
export const Reveal = React.forwardRef<HTMLElement, RevealProps>(function Reveal(
    { as = "div", from, to, transition = {}, viewport, play, hoverY, hover: hoverVars, onHoverStart, onHoverEnd, onMouseEnter, onMouseLeave, children, ...rest },
    fwd
) {
    const ref = React.useRef<HTMLElement>(null);
    React.useImperativeHandle(fwd, () => ref.current as HTMLElement);
    const seen = useInView(ref, { once: true, ...viewport });
    const active = play ?? seen;

    React.useLayoutEffect(() => {
        if (ref.current) gsap.set(ref.current, from);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    React.useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const { duration = 0.6, delay = 0, ease } = transition;
        const t = gsap.to(el, { ...(active ? to : from), duration, delay: active ? delay : 0, ease: toEase(ease), overwrite: "auto" });
        return () => {
            t.kill();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [active]);

    const Tag = as as React.ElementType;
    const hoverTo: Vars | null = hoverVars ?? (hoverY !== undefined ? { y: (to.y ?? 0) + hoverY } : null);
    const DEFAULTS: Required<Vars> = { opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 };
    const hover = hoverTo
        ? {
              onMouseEnter: (e: React.MouseEvent<HTMLElement>) => {
                  if (ref.current) gsap.to(ref.current, { ...hoverTo, duration: 0.3, ease: toEase("easeOut"), overwrite: "auto" });
                  onHoverStart?.();
                  onMouseEnter?.(e);
              },
              onMouseLeave: (e: React.MouseEvent<HTMLElement>) => {
                  const rest: Vars = active ? to : from;
                  const back = Object.fromEntries(
                      (Object.keys(hoverTo) as (keyof Vars)[]).map((k) => [k, rest[k] ?? DEFAULTS[k]])
                  );
                  if (ref.current) gsap.to(ref.current, { ...back, duration: 0.3, ease: toEase("easeOut"), overwrite: "auto" });
                  onHoverEnd?.();
                  onMouseLeave?.(e);
              },
          }
        : { onMouseEnter, onMouseLeave };
    return (
        <Tag ref={ref} {...rest} {...hover}>
            {children}
        </Tag>
    );
});

/**
 * Two (or more) children that swap: the old one leaves, then the new one comes in,
 * like Framer's AnimatePresence mode="wait". `index` picks the child that is showing.
 */
export function Swap({
    index,
    children,
    duration = 0.3,
    offset = 10,
}: {
    index: number;
    children: React.ReactElement<{ className?: string; style?: React.CSSProperties }>[];
    duration?: number;
    offset?: number;
}) {
    const refs = React.useRef<(HTMLElement | null)[]>([]);
    const shown = React.useRef(index);
    React.useLayoutEffect(() => {
        refs.current.forEach((el, i) => el && gsap.set(el, i === index ? { opacity: 1, y: 0, visibility: "visible" } : { opacity: 0, y: offset, visibility: "hidden" }));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    React.useEffect(() => {
        const prev = refs.current[shown.current];
        const next = refs.current[index];
        if (shown.current === index || !next) return;
        shown.current = index;
        const ease = toEase("easeOut");
        const tl = gsap.timeline();
        if (prev) tl.to(prev, { opacity: 0, y: -offset, duration, ease }).set(prev, { visibility: "hidden" });
        tl.fromTo(next, { opacity: 0, y: offset, visibility: "visible" }, { opacity: 1, y: 0, duration, ease });
        return () => {
            tl.progress(1).kill();
        };
    }, [index, duration, offset]);
    return (
        <>
            {children.map((child, i) =>
                React.cloneElement(child as React.ReactElement<Record<string, unknown>>, {
                    key: i,
                    ref: (el: HTMLElement | null) => {
                        refs.current[i] = el;
                    },
                    "aria-hidden": i === index ? undefined : true,
                })
            )}
        </>
    );
}

/** Counts up from 0 to `value` when it scrolls into view (2 s, ease-out), like the Framer counter */
export function CountUp({ value, duration = 2 }: { value: number; duration?: number }) {
    const ref = React.useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true });
    React.useEffect(() => {
        if (!inView || !ref.current) return;
        const o = { v: 0 };
        const el = ref.current;
        const t = gsap.to(o, { v: value, duration, ease: toEase("easeOut"), onUpdate: () => { el.textContent = String(Math.round(o.v)); } });
        return () => {
            t.kill();
        };
    }, [inView, value, duration]);
    return <span ref={ref}>0</span>;
}

/**
 * Mounts its child with an enter animation and keeps it mounted until the exit animation ends,
 * like Framer's AnimatePresence around one conditional element.
 */
export function Presence({
    show,
    from,
    to,
    exit,
    duration = 0.2,
    ease = "easeOut",
    className,
    children,
    ...rest
}: React.HTMLAttributes<HTMLDivElement> & {
    show: boolean;
    from: Vars;
    to: Vars;
    exit?: Vars;
    duration?: number;
    ease?: EaseInput;
}) {
    const [mounted, setMounted] = React.useState(show);
    const ref = React.useRef<HTMLDivElement>(null);
    if (show && !mounted) setMounted(true);
    React.useLayoutEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (show) {
            const t = gsap.fromTo(el, from, { ...to, duration, ease: toEase(ease), overwrite: "auto" });
            return () => {
                t.kill();
            };
        }
        const t = gsap.to(el, { ...(exit ?? from), duration, ease: toEase(ease), overwrite: "auto", onComplete: () => setMounted(false) });
        return () => {
            t.kill();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [show, mounted]);
    if (!mounted) return null;
    return (
        <div ref={ref} className={className} {...rest}>
            {children}
        </div>
    );
}
