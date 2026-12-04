"use client";

import { cn } from "@/lib/utils";
import { Sparkles } from "lucide-react";
import { useState, useEffect, useRef } from "react";

export interface DisplayCardProps {
    className?: string;
    icon?: React.ReactNode;
    title?: string;
    description?: string;
    date?: string;
    iconClassName?: string;
    titleClassName?: string;
}

// A deck of certificate cards. The front card is in colour and fully readable; the cards behind
// it sit straight above, so only their title row shows. Every few seconds the front card moves to
// the back and the next one slides forward, like flipping through a deck. Hovering or tapping a card
// brings it to the front and pauses the deck until the pointer leaves.
const SLOT_Y = [0, 44, 88]; // back, middle, front (px); the front card sits lowest
const SLOT_Y_SM = [0, 34, 68];

function DisplayCard({
    icon = <Sparkles className="size-4 text-blue-300" />,
    title = "Featured",
    description = "Discover amazing content",
    date = "Just now",
    titleClassName = "text-blue-500",
    slot,
    count,
    small,
    onPick,
}: DisplayCardProps & { slot: number; count: number; small: boolean; onPick: () => void }) {
    const front = slot === count - 1;
    const slots = small ? SLOT_Y_SM : SLOT_Y;
    // When the front card goes to the back it fades out where it is, jumps to the back while
    // hidden and fades in there, so it never slides across the other cards.
    const [shown, setShown] = useState({ slot, hidden: false, jump: false });
    const prev = useRef(slot);
    useEffect(() => {
        const was = prev.current;
        prev.current = slot;
        if (was === slot) return;
        if (was === count - 1 && slot === 0) {
            setShown({ slot: was, hidden: true, jump: false });
            const t1 = window.setTimeout(() => setShown({ slot, hidden: true, jump: true }), 260);
            const t2 = window.setTimeout(() => setShown({ slot, hidden: false, jump: false }), 300);
            return () => { window.clearTimeout(t1); window.clearTimeout(t2); };
        }
        setShown({ slot, hidden: false, jump: false });
    }, [slot, count]);
    const y = slots[shown.slot] ?? 0;
    return (
        <div
            onPointerMove={front ? undefined : onPick}
            onClick={onPick}
            style={{
                transform: `translateY(${y}px) skewY(-8deg)`,
                zIndex: 10 + shown.slot,
                opacity: shown.hidden ? 0 : 1,
                transition: shown.jump ? "none" : undefined,
            }}
            className={cn(
                "[grid-area:stack] relative flex h-36 w-[18rem] md:w-[22rem] select-none flex-col justify-between rounded-xl border-2 px-4 py-3 cursor-pointer",
                "transition-[transform,filter,background-color,border-color,opacity] duration-500 ease-out [&>*]:flex [&>*]:items-center [&>*]:gap-2",
                front ? "border-white/25 bg-[#151518]" : "border-white/10 bg-[#0f0f11] grayscale brightness-75"
            )}
        >
            <div>
                <span className="relative inline-block rounded-full bg-blue-800 p-1">{icon}</span>
                <p className={cn("text-lg font-medium leading-snug", titleClassName)}>{title}</p>
            </div>
            <p className="whitespace-nowrap text-lg">{description}</p>
            <p className="text-muted-foreground">{date}</p>
        </div>
    );
}

interface DisplayCardsProps {
    cards?: DisplayCardProps[];
}

export default function DisplayCards({ cards = [] }: DisplayCardsProps) {
    const n = cards.length;
    // `front` is the index of the card currently at the front of the deck
    const [front, setFront] = useState(n - 1);
    const [paused, setPaused] = useState(false);
    const [small, setSmall] = useState(false);
    const reduce = useRef(false);

    useEffect(() => {
        reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const mq = window.matchMedia("(max-width: 767px)");
        const on = () => setSmall(mq.matches);
        on();
        mq.addEventListener("change", on);
        return () => mq.removeEventListener("change", on);
    }, []);

    useEffect(() => {
        if (paused || n < 2 || reduce.current) return;
        const id = window.setInterval(() => setFront((f) => (f - 1 + n) % n), 2800);
        return () => window.clearInterval(id);
    }, [paused, n]);

    return (
        <div
            className="grid [grid-template-areas:'stack'] place-items-center pb-[88px]"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
        >
            {cards.map((card, index) => {
                // Slot n-1 is the front; the card after the front one is at the back, and so on
                const slot = (n - 1 + index - front + n * 2) % n;
                const { className: _ignored, ...rest } = card;
                void _ignored;
                return <DisplayCard key={index} {...rest} slot={slot} count={n} small={small} onPick={() => setFront(index)} />;
            })}
        </div>
    );
}
