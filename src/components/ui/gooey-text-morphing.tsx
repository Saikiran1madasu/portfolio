"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface GooeyTextProps {
    texts: string[];
    morphTime?: number;
    cooldownTime?: number;
    className?: string;
    textClassName?: string;
}

export function GooeyText({
    texts,
    morphTime = 1,
    cooldownTime = 0.25,
    className,
    textClassName
}: GooeyTextProps) {
    const text1Ref = React.useRef<HTMLSpanElement>(null);
    const text2Ref = React.useRef<HTMLSpanElement>(null);
    const containerRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        let textIndex = texts.length - 1;
        let time = new Date();
        let morph = 0;
        let cooldown = cooldownTime;

        // Past about 24px of blur the threshold filter already makes the text invisible, so a
        // larger blur only costs paint time. Hide the span instead: it looks exactly the same.
        const MAX_VISIBLE_BLUR = 24;
        const applyBlur = (el: HTMLSpanElement, fraction: number) => {
            const blur = 8 / fraction - 8;
            if (!(blur < MAX_VISIBLE_BLUR)) {
                el.style.filter = "";
                el.style.opacity = "0%";
                return;
            }
            el.style.filter = blur > 0.05 ? `blur(${blur}px)` : "";
            el.style.opacity = `${Math.pow(fraction, 0.4) * 100}%`;
        };

        const setMorph = (fraction: number) => {
            if (text1Ref.current && text2Ref.current) {
                applyBlur(text2Ref.current, fraction);
                applyBlur(text1Ref.current, 1 - fraction);
            }
        };

        const doCooldown = () => {
            morph = 0;
            if (text1Ref.current && text2Ref.current) {
                text2Ref.current.style.filter = "";
                text2Ref.current.style.opacity = "100%";
                text1Ref.current.style.filter = "";
                text1Ref.current.style.opacity = "0%";
            }
        };

        const doMorph = () => {
            morph -= cooldown;
            cooldown = 0;
            let fraction = morph / morphTime;

            if (fraction > 1) {
                cooldown = cooldownTime;
                fraction = 1;
            }

            setMorph(fraction);
        };

        let animationFrameId = 0;
        let running = false;

        function animate() {
            animationFrameId = requestAnimationFrame(animate);
            const newTime = new Date();
            const shouldIncrementIndex = cooldown > 0;
            const dt = (newTime.getTime() - time.getTime()) / 1000;
            time = newTime;

            cooldown -= dt;

            if (cooldown <= 0) {
                if (shouldIncrementIndex) {
                    textIndex = (textIndex + 1) % texts.length;
                    if (text1Ref.current && text2Ref.current) {
                        text1Ref.current.textContent = texts[textIndex % texts.length];
                        text2Ref.current.textContent = texts[(textIndex + 1) % texts.length];
                    }
                }
                doMorph();
            } else {
                doCooldown();
            }
        }

        // The per-frame blur is expensive, so only run the loop while the text is on screen.
        // On resume the clock is reset, so it carries on from where it paused instead of jumping.
        const start = () => {
            if (running) return;
            running = true;
            time = new Date();
            animate();
        };
        const stop = () => {
            running = false;
            cancelAnimationFrame(animationFrameId);
        };

        // The wrapper can be 0px tall (its text is absolutely positioned), so watch its parent's box.
        const el = containerRef.current?.parentElement ?? containerRef.current;
        let observer: IntersectionObserver | undefined;
        if (el && typeof IntersectionObserver !== "undefined") {
            observer = new IntersectionObserver((entries) => (entries[entries.length - 1].isIntersecting ? start() : stop()));
            observer.observe(el);
        } else {
            start();
        }

        return () => {
            observer?.disconnect();
            stop();
        };
    }, [texts, morphTime, cooldownTime]);

    return (
        <div ref={containerRef} className={cn("relative", className)}>
            <svg className="absolute h-0 w-0" aria-hidden="true" focusable="false">
                <defs>
                    <filter id="threshold">
                        <feColorMatrix
                            in="SourceGraphic"
                            type="matrix"
                            values="1 0 0 0 0
                      0 1 0 0 0
                      0 0 1 0 0
                      0 0 0 255 -140"
                        />
                    </filter>
                </defs>
            </svg>

            <div
                className="flex items-center justify-center"
                style={{ filter: "url(#threshold)" }}
            >
                <span
                    ref={text1Ref}
                    className={cn(
                        "absolute inline-block select-none text-center text-6xl md:text-[60pt]",
                        "text-foreground",
                        textClassName
                    )}
                />
                <span
                    ref={text2Ref}
                    className={cn(
                        "absolute inline-block select-none text-center text-6xl md:text-[60pt]",
                        "text-foreground",
                        textClassName
                    )}
                />
            </div>
        </div>
    );
}
