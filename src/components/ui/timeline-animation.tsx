"use client";

import { useEffect, useLayoutEffect, useRef, type ElementType, type HTMLAttributes, type RefObject } from "react";
import { cn } from "@/lib/utils";
import { gsap, toEase, useInView } from "@/lib/motion";

type Vars = Record<string, unknown> & { transition?: { delay?: number; duration?: number; ease?: string | number[] } };
type Variants = { hidden?: Vars | ((i: number) => Vars); visible?: Vars | ((i: number) => Vars) };

interface TimelineContentProps extends HTMLAttributes<HTMLElement> {
    as?: ElementType;
    animationNum?: number;
    timelineRef?: RefObject<HTMLElement | null>;
    customVariants?: Variants;
    threshold?: number;
}

const resolve = (v: Variants[keyof Variants], i: number): Vars => (typeof v === "function" ? v(i) : v ?? {});

/** Plays the "hidden" → "visible" variants with GSAP once the element is on screen */
export function TimelineContent({
    as: Component = "div",
    animationNum = 0,
    timelineRef: _timelineRef,
    customVariants,
    threshold = 0.1,
    className,
    children,
    ...props
}: TimelineContentProps) {
    void _timelineRef;
    const localRef = useRef<HTMLElement>(null);
    const isInView = useInView(localRef, { once: true, amount: threshold, margin: "-50px" });

    useLayoutEffect(() => {
        if (!localRef.current || !customVariants) return;
        const { transition: _t, ...hidden } = resolve(customVariants.hidden, animationNum);
        void _t;
        gsap.set(localRef.current, hidden);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        const el = localRef.current;
        if (!el || !isInView || !customVariants) return;
        const { transition = {}, ...visible } = resolve(customVariants.visible, animationNum);
        const t = gsap.to(el, {
            ...visible,
            duration: transition.duration ?? 0.6,
            delay: transition.delay ?? 0,
            ease: toEase(transition.ease),
            // a finished blur(0px) still costs a filter layer: drop it, it looks the same
            onComplete: () => {
                if (visible.filter === "blur(0px)") el.style.filter = "";
            },
        });
        return () => {
            t.kill();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isInView, animationNum]);

    return (
        <Component ref={localRef} className={cn(className)} {...props}>
            {children}
        </Component>
    );
}
