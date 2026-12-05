import { useLayoutEffect, useRef } from "react";
import { ScrollTrigger } from "@/lib/motion";

interface ScrollRevealProps {
    children: string;
    className?: string;
    as?: "p" | "h1" | "h2" | "h3" | "h4" | "div" | "span";
}

/**
 * Words light up one after another as the text scrolls from 90% to 25% of the screen height.
 * Each word goes from 10% to full opacity over its own slice of that scroll (GSAP ScrollTrigger).
 */
export function ScrollReveal({ children, className, as: Component = "p" }: ScrollRevealProps) {
    const containerRef = useRef<HTMLElement>(null);
    const words = children.split(" ");

    useLayoutEffect(() => {
        const box = containerRef.current;
        if (!box) return;
        const spans = Array.from(box.querySelectorAll<HTMLElement>("[data-word]"));
        const n = spans.length;
        const last: number[] = [];
        const paint = (p: number) => {
            spans.forEach((el, i) => {
                const t = Math.min(1, Math.max(0, (p - i / n) * n));
                const o = Math.round((0.1 + 0.9 * t) * 1000) / 1000;
                if (last[i] !== o) {
                    last[i] = o;
                    el.style.opacity = String(o);
                }
            });
        };
        const st = ScrollTrigger.create({
            trigger: box,
            start: "top 90%",
            end: "top 25%",
            onUpdate: (self) => paint(self.progress),
            onRefresh: (self) => paint(self.progress),
        });
        paint(st.progress);
        return () => st.kill();
    }, [children]);

    return (
        <Component ref={containerRef as never} className={className}>
            {words.map((word, i) => (
                <span key={i} className="relative mx-1 lg:mx-2.5 inline-block">
                    <span className="absolute opacity-[0.1]">{word}</span>
                    <span data-word style={{ opacity: 0.1 }}>
                        {word}
                    </span>
                </span>
            ))}
        </Component>
    );
}
