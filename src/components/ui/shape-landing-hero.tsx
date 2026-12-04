import React from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useLenis } from "lenis/react";
import { ArrowDown } from "lucide-react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Palette                                                            */
/* ------------------------------------------------------------------ */
const LIME = "#c8ff3d";
const LINE = "rgba(255,255,255,0.6)";

/* ------------------------------------------------------------------ */
/*  Wireframe card contents (drawn as SVG so they stay crisp)          */
/* ------------------------------------------------------------------ */
type CardKind = "browser" | "phone" | "chart" | "profile" | "video" | "grid" | "tiles" | "grid4" | "bars" | "browser2";

const CARD_SIZE: Record<CardKind, [number, number]> = {
    browser: [300, 190],
    chart: [270, 180],
    phone: [118, 232],
    profile: [190, 58],
    video: [130, 88],
    grid: [205, 112],
    tiles: [200, 62],
    grid4: [140, 124],
    bars: [160, 92],
    browser2: [300, 180],
};

const Bar = (p: { x: number; y: number; w: number; h?: number; o?: number }) => (
    <rect x={p.x} y={p.y} width={p.w} height={p.h ?? 4} rx={2} fill={`rgba(255,255,255,${p.o ?? 0.42})`} />
);
const Box = (p: { x: number; y: number; w: number; h: number; r?: number }) => (
    <rect x={p.x} y={p.y} width={p.w} height={p.h} rx={p.r ?? 4} fill="none" stroke={LINE} strokeWidth={1} />
);
const Dots = ({ x = 12, y = 12 }: { x?: number; y?: number }) => (
    <g fill="rgba(255,255,255,0.9)">
        <circle cx={x} cy={y} r={3.2} />
        <circle cx={x + 11} cy={y} r={3.2} />
        <circle cx={x + 22} cy={y} r={3.2} />
    </g>
);

function CardArt({ kind }: { kind: CardKind }) {
    const [w, h] = CARD_SIZE[kind];
    let body: React.ReactNode = null;
    switch (kind) {
        case "browser":
            body = (
                <>
                    <Dots />
                    <Bar x={w - 40} y={10} w={26} o={0.15} />
                    {[0, 1, 2, 3].map((i) => <Bar key={i} x={14} y={38 + i * 18} w={42} h={5} o={0.5} />)}
                    <Box x={70} y={32} w={w - 86} h={86} />
                    <line x1={70} y1={32} x2={w - 16} y2={118} stroke={LINE} />
                    <line x1={w - 16} y1={32} x2={70} y2={118} stroke={LINE} />
                    {[0, 1, 2].map((i) => <Box key={i} x={70 + i * ((w - 86) / 3)} y={128} w={(w - 86) / 3 - 8} h={36} />)}
                    <Bar x={14} y={h - 18} w={60} o={0.14} />
                </>
            );
            break;
        case "chart":
            body = (
                <>
                    <Dots />
                    <Bar x={w - 40} y={10} w={26} o={0.15} />
                    <Bar x={14} y={34} w={90} />
                    <Bar x={14} y={46} w={60} o={0.14} />
                    {[22, 30, 26, 44, 38, 58, 50, 72, 64, 92].map((v, i) => (
                        <rect key={i} x={16 + i * 16} y={h - 16 - v} width={10} height={v} rx={1.5} fill="none" stroke={LINE} />
                    ))}
                    <circle cx={w - 46} cy={62} r={24} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth={6} />
                    <circle cx={w - 46} cy={62} r={24} fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth={6} strokeDasharray="100 151" transform={`rotate(-90 ${w - 46} 62)`} />
                </>
            );
            break;
        case "browser2":
            body = (
                <>
                    <Dots />
                    <Bar x={w - 52} y={9} w={36} h={6} o={0.2} />
                    <Box x={14} y={30} w={140} h={92} />
                    <line x1={14} y1={30} x2={154} y2={122} stroke={LINE} />
                    <line x1={154} y1={30} x2={14} y2={122} stroke={LINE} />
                    {[0, 1, 2, 3].map((i) => <Bar key={i} x={170} y={42 + i * 16} w={i % 2 ? 90 : 112} />)}
                    <rect x={w - 76} y={h - 40} width={58} height={20} rx={10} fill="rgba(255,255,255,0.22)" stroke="rgba(255,255,255,0.5)" />
                </>
            );
            break;
        case "phone":
            body = (
                <>
                    <rect x={w / 2 - 14} y={9} width={28} height={4} rx={2} fill="rgba(255,255,255,0.4)" />
                    <Bar x={14} y={30} w={70} />
                    <Bar x={14} y={42} w={50} o={0.14} />
                    <Box x={14} y={56} w={w - 28} h={60} />
                    <line x1={14} y1={56} x2={w - 14} y2={116} stroke={LINE} />
                    <line x1={w - 14} y1={56} x2={14} y2={116} stroke={LINE} />
                    {[0, 1, 2].map((i) => (
                        <g key={i}>
                            <circle cx={22} cy={136 + i * 24} r={6} fill="rgba(255,255,255,0.35)" />
                            <Bar x={34} y={132 + i * 24} w={56} />
                            <Bar x={34} y={140 + i * 24} w={36} o={0.12} />
                        </g>
                    ))}
                    <rect x={w / 2 - 22} y={h - 20} width={44} height={8} rx={4} fill="rgba(255,255,255,0.18)" />
                </>
            );
            break;
        case "profile":
            body = (
                <>
                    <circle cx={28} cy={h / 2} r={14} fill="none" stroke={LINE} />
                    <circle cx={28} cy={h / 2 - 4} r={4.5} fill="none" stroke={LINE} />
                    <path d={`M19 ${h / 2 + 10} q9 -10 18 0`} fill="none" stroke={LINE} />
                    <Bar x={52} y={h / 2 - 9} w={110} />
                    <Bar x={52} y={h / 2 + 3} w={70} o={0.14} />
                </>
            );
            break;
        case "video":
            body = (
                <>
                    <Box x={12} y={12} w={w - 24} h={h - 24} />
                    <path d={`M${w / 2 - 7} ${h / 2 - 10} L${w / 2 + 11} ${h / 2} L${w / 2 - 7} ${h / 2 + 10} Z`} fill="none" stroke="rgba(255,255,255,0.55)" />
                </>
            );
            break;
        case "grid":
            body = (
                <>
                    {[0, 1, 2].map((c) => [0, 1].map((r) => (
                        <Box key={`${c}${r}`} x={12 + c * 62} y={12 + r * 46} w={56} h={40} />
                    )))}
                </>
            );
            break;
        case "grid4":
            body = (
                <>
                    {[0, 1].map((c) => [0, 1].map((r) => (
                        <Box key={`${c}${r}`} x={12 + c * 60} y={12 + r * 52} w={54} h={46} />
                    )))}
                </>
            );
            break;
        case "tiles":
            body = (
                <>
                    {[0, 1, 2].map((c) => <Box key={c} x={12 + c * 60} y={12} w={54} h={h - 24} />)}
                </>
            );
            break;
        case "bars":
            body = (
                <>
                    <Bar x={14} y={14} w={50} />
                    <Bar x={14} y={24} w={30} o={0.14} />
                    {[14, 22, 18, 32, 46].map((v, i) => (
                        <rect key={i} x={20 + i * 26} y={h - 12 - v} width={14} height={v} rx={1.5} fill="none" stroke={LINE} />
                    ))}
                </>
            );
            break;
    }
    const header = kind === "browser" || kind === "chart" || kind === "browser2";
    return (
        <svg viewBox={`0 0 ${w} ${h}`} width="100%" height="100%" aria-hidden="true">
            {header && <line x1={0} y1={24} x2={w} y2={24} stroke="rgba(255,255,255,0.45)" />}
            {body}
        </svg>
    );
}

/* ------------------------------------------------------------------ */
/*  Card placement (matches the reference composition)                 */
/* ------------------------------------------------------------------ */
type Glow = "lime" | "sky" | null;
type Place = {
    kind: CardKind;
    /** centre, in % of the hero */
    x: number;
    y: number;
    s: number;
    rz: number;
    ry: number;
    glow?: Glow;
    /** where the glow fades to, e.g. "to top right" = bright at bottom-left */
    fade?: string;
    dim?: boolean;
};

const WIDE: Place[] = [
    { kind: "browser", x: 11.8, y: 29.5, s: 1.0, rz: 12, ry: 32, glow: "sky", fade: "to top right" },
    { kind: "grid4", x: 8.6, y: 65, s: 1.1, rz: -14, ry: 18, dim: true },
    { kind: "phone", x: 19.6, y: 67.5, s: 1.12, rz: -21, ry: 18, glow: "lime", fade: "to top right" },
    { kind: "video", x: 25, y: 20.5, s: 0.95, rz: -14, ry: 8, dim: true },
    { kind: "profile", x: 37.2, y: 16.5, s: 0.98, rz: -7, ry: 0, dim: true },
    { kind: "grid", x: 61, y: 14.8, s: 0.98, rz: 6, ry: 0, dim: true },
    { kind: "phone", x: 76, y: 22, s: 0.98, rz: 21, ry: -14, glow: "lime", fade: "to left" },
    { kind: "chart", x: 89.3, y: 37.5, s: 0.98, rz: -8, ry: -26, glow: "sky", fade: "to top left" },
    { kind: "browser2", x: 83.6, y: 74, s: 1.0, rz: 16, ry: -24, glow: "sky", fade: "to top left" },
    { kind: "bars", x: 34.5, y: 78.5, s: 1.02, rz: 10, ry: 10, dim: true },
    { kind: "tiles", x: 49.2, y: 79.8, s: 1, rz: 0, ry: 0, dim: true },
    { kind: "profile", x: 64.3, y: 76.5, s: 1.04, rz: -10, ry: -6, dim: true },
];

// Phones and portrait tablets: cards sit in a band above and below the text
const TALL: Place[] = [
    { kind: "browser", x: 24, y: 13, s: 0.9, rz: 11, ry: 20, glow: "sky", fade: "to top right" },
    { kind: "grid", x: 56, y: 6.5, s: 0.75, rz: 6, ry: 0, dim: true },
    { kind: "phone", x: 85, y: 15, s: 0.95, rz: 18, ry: -14, glow: "lime", fade: "to left" },
    { kind: "profile", x: 52, y: 21.5, s: 0.75, rz: -6, ry: 0, dim: true },
    { kind: "phone", x: 13, y: 84, s: 0.95, rz: -18, ry: 18, glow: "lime", fade: "to top right" },
    { kind: "bars", x: 33, y: 76.5, s: 0.75, rz: 9, ry: 8, dim: true },
    { kind: "browser2", x: 77, y: 85, s: 0.9, rz: 13, ry: -18, glow: "sky", fade: "to top left" },
    { kind: "profile", x: 66, y: 74.5, s: 0.72, rz: -9, ry: -6, dim: true },
];

const GLOW_RGB: Record<"lime" | "sky", string> = { lime: "200,255,61", sky: "124,196,255" };

function HeroCard({ p, unit, index, w, h, intro }: { p: Place; unit: number; index: number; w: number; h: number; intro: boolean }) {
    const [cw, ch] = CARD_SIZE[p.kind];
    const radius = p.kind === "phone" ? 22 : 12;
    const rgb = p.glow ? GLOW_RGB[p.glow] : null;
    return (
        // Anchor at the card's spot. During the intro it starts packed at the centre and flies out.
        <motion.div
            className="absolute h-0 w-0"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
            initial={intro ? { x: ((50 - p.x) / 100) * w, y: ((50 - p.y) / 100) * h, scale: 0.28, opacity: 0 } : false}
            animate={{ x: 0, y: 0, scale: 1, opacity: 1 }}
            transition={{
                x: { duration: 1.05, delay: 0.4 + index * 0.03, ease: [0.16, 1, 0.3, 1] },
                y: { duration: 1.05, delay: 0.4 + index * 0.03, ease: [0.16, 1, 0.3, 1] },
                scale: { duration: 1.05, delay: 0.4 + index * 0.03, ease: [0.16, 1, 0.3, 1] },
                opacity: { duration: 0.35, delay: 0.1 },
            }}
        >
        <div
            className="absolute"
            style={{
                left: 0,
                top: 0,
                width: cw,
                height: ch,
                transform: `translate(-50%, -50%) perspective(650px) rotateY(${p.ry}deg) rotate(${p.rz}deg) scale(${p.s * unit})`,
            }}
        >
            <div
                className="hero-card relative h-full w-full"
                style={{ ["--dur" as string]: `${8 + (index % 4) * 1.5}s`, ["--delay" as string]: `${-index * 1.3}s` }}
            >
                {rgb && (
                    // Outer box is larger than the card so the mask doesn't clip the glow
                    <div
                        className="pointer-events-none absolute -inset-[30px]"
                        style={{
                            WebkitMaskImage: `linear-gradient(${p.fade}, #000 0%, #000 30%, transparent 54%)`,
                            maskImage: `linear-gradient(${p.fade}, #000 0%, #000 30%, transparent 54%)`,
                        }}
                    >
                        <div
                            className="absolute inset-[27px]"
                            style={{
                                borderRadius: radius + 3,
                                border: `3px solid rgb(${rgb})`,
                                filter: `drop-shadow(0 0 2px rgb(${rgb})) drop-shadow(0 0 6px rgb(${rgb})) drop-shadow(0 0 12px rgba(${rgb},0.45))`,
                            }}
                        />
                    </div>
                )}
                <div
                    className="absolute inset-0 overflow-hidden"
                    style={{
                        borderRadius: radius,
                        border: `${p.dim ? 1.2 : 1.6}px solid rgba(255,255,255,${p.dim ? 0.5 : 0.9})`,
                        background: p.dim ? "rgba(0,0,0,0.35)" : "linear-gradient(160deg, #0d0d10, #030304)",
                        boxShadow: "none",
                    }}
                >
                    <CardArt kind={p.kind} />
                </div>
                {rgb && (
                    <>
                        {/* Neon rim: a coloured glow with a near-white core, fading out along one side */}
                        <div
                            className="pointer-events-none absolute -inset-[0.5px]"
                            style={{
                                borderRadius: radius,
                                border: `2.6px solid rgba(${p.glow === "lime" ? "238,255,190" : "225,242,255"},1)`,
                                WebkitMaskImage: `linear-gradient(${p.fade}, #000 0%, #000 32%, transparent 60%)`,
                                maskImage: `linear-gradient(${p.fade}, #000 0%, #000 32%, transparent 60%)`,
                            }}
                        />
                    </>
                )}
            </div>
        </div>
        </motion.div>
    );
}

/* ------------------------------------------------------------------ */
/*  Background: rings, neon arcs, guide lines, corner brackets         */
/* ------------------------------------------------------------------ */
function arcPath(cx: number, cy: number, rx: number, ry: number, from: number, to: number) {
    const pt = (deg: number) => {
        const r = (deg * Math.PI) / 180;
        return `${(cx + rx * Math.cos(r)).toFixed(1)} ${(cy + ry * Math.sin(r)).toFixed(1)}`;
    };
    return `M ${pt(from)} A ${rx} ${ry} 0 ${Math.abs(to - from) > 180 ? 1 : 0} 1 ${pt(to)}`;
}

function Backdrop({ w, h, tall }: { w: number; h: number; tall: boolean }) {
    if (!w) return null;
    const cx = w / 2;
    const cy = h / 2;
    const rx = tall ? w * 0.62 : w * 0.47;
    const ry = tall ? h * 0.43 : h * 0.43;
    const far = Math.hypot(w, h);
    const rays = Array.from({ length: 20 }, (_, i) => (i / 20) * Math.PI * 2);
    // Each arc fades in from one end and out at the other, like the reference
    const neon = (arx: number, ary: number, from: number, to: number, rgb: string, width: number, key: string) => {
        const pt = (deg: number) => [cx + arx * Math.cos((deg * Math.PI) / 180), cy + ary * Math.sin((deg * Math.PI) / 180)];
        const [x1, y1] = pt(from);
        const [x2, y2] = pt(to);
        const d = arcPath(cx, cy, arx, ary, from, to);
        const g = `arc-${key}`;
        return (
            <g key={key}>
                <defs>
                    <linearGradient id={g} gradientUnits="userSpaceOnUse" x1={x1} y1={y1} x2={x2} y2={y2}>
                        <stop offset="0" stopColor={`rgb(${rgb})`} stopOpacity="0" />
                        <stop offset="0.55" stopColor={`rgb(${rgb})`} stopOpacity="1" />
                        <stop offset="1" stopColor={`rgb(${rgb})`} stopOpacity="0.05" />
                    </linearGradient>
                </defs>
                <path className="hero-arc" pathLength={1} d={d} stroke={`url(#${g})`} strokeWidth={width * 5} opacity={0.45} filter="url(#hero-glow-lg)" />
                <path className="hero-arc" pathLength={1} d={d} stroke={`url(#${g})`} strokeWidth={width * 2.2} opacity={0.8} filter="url(#hero-glow-sm)" />
                <path className="hero-arc" pathLength={1} d={d} stroke={`url(#${g})`} strokeWidth={width} />
            </g>
        );
    };
    return (
        <svg className="absolute inset-0 h-full w-full pointer-events-none" width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
            <defs>
                <filter id="hero-glow-lg" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="10" />
                </filter>
                <filter id="hero-glow-sm" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="3" />
                </filter>
                <linearGradient id="arc-fade-a" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#fff" stopOpacity="0" />
                    <stop offset="0.5" stopColor="#fff" stopOpacity="1" />
                    <stop offset="1" stopColor="#fff" stopOpacity="0" />
                </linearGradient>
                <radialGradient id="hero-vignette" cx="50%" cy="50%" r="70%">
                    <stop offset="55%" stopColor="#000" stopOpacity="0" />
                    <stop offset="100%" stopColor="#000" stopOpacity="0.75" />
                </radialGradient>
            </defs>

            {/* Perspective guide lines and the centre cross */}
            <g stroke="rgba(255,255,255,0.06)" strokeWidth={1}>
                {rays.map((a, i) => (
                    <line key={i} x1={cx + Math.cos(a) * rx * 0.55} y1={cy + Math.sin(a) * ry * 0.55} x2={cx + Math.cos(a) * far} y2={cy + Math.sin(a) * far} />
                ))}
            </g>
            <line x1={cx} y1={0} x2={cx} y2={h} stroke="rgba(255,255,255,0.12)" />
            <line x1={0} y1={cy} x2={w} y2={cy} stroke="rgba(255,255,255,0.05)" />

            {/* Rings */}
            <g fill="none">
                <ellipse cx={cx} cy={cy} rx={rx * 0.96} ry={ry * 0.94} stroke="rgba(255,255,255,0.09)" />
                <ellipse cx={cx} cy={cy} rx={rx * 0.86} ry={ry * 0.82} stroke="rgba(255,255,255,0.16)" strokeDasharray="5 7" className="hero-dash" />
                <ellipse cx={cx} cy={cy} rx={rx * 0.72} ry={ry * 0.66} stroke="rgba(124,196,255,0.22)" strokeDasharray="4 8" />
                <ellipse cx={cx} cy={cy} rx={rx * 0.58} ry={ry * 0.52} stroke="rgba(255,255,255,0.06)" />
            </g>

            {/* Neon arcs: bright lime outside, thin blue inside */}
            <g fill="none" strokeLinecap="round">
                {neon(rx * 1.0, ry * 1.12, 205, 252, "200,255,61", 2.2, "l1")}
                {neon(rx * 1.02, ry * 1.0, 38, 78, "200,255,61", 2.2, "l2")}
                {neon(rx * 0.9, ry * 0.88, 262, 300, "124,196,255", 1, "b1")}
                {neon(rx * 0.9, ry * 0.88, 330, 375, "124,196,255", 1, "b2")}
                {neon(rx * 0.9, ry * 0.88, 100, 150, "124,196,255", 1, "b3")}
                <path d={arcPath(cx, cy, rx * 0.8, ry * 0.76, 160, 200)} stroke="rgba(200,255,61,0.55)" strokeDasharray="3 6" />
                <path d={arcPath(cx, cy, rx * 0.8, ry * 0.76, 340, 380)} stroke="rgba(124,196,255,0.55)" strokeDasharray="3 6" />
            </g>

            {/* Small cross at the top */}
            <g stroke="rgba(255,255,255,0.7)" strokeWidth={1.2}>
                <line x1={cx - 12} y1={h * 0.063} x2={cx + 12} y2={h * 0.063} />
                <line x1={cx} y1={h * 0.063 - 12} x2={cx} y2={h * 0.063 + 12} />
            </g>

            <rect x={0} y={0} width={w} height={h} fill="url(#hero-vignette)" />
        </svg>
    );
}

function CornerBrackets() {
    const base = "absolute w-5 h-5 md:w-8 md:h-8 border-white/70";
    return (
        <div className="absolute inset-4 md:inset-10 pointer-events-none z-[3]" aria-hidden="true">
            <span className={cn(base, "left-0 top-0 border-l-[1.5px] border-t-[1.5px]")} />
            <span className={cn(base, "right-0 top-0 border-r-[1.5px] border-t-[1.5px]")} />
            <span className={cn(base, "left-0 bottom-0 border-l-[1.5px] border-b-[1.5px]")} />
            <span className={cn(base, "right-0 bottom-0 border-r-[1.5px] border-b-[1.5px]")} />
        </div>
    );
}

function useSize(ref: React.RefObject<HTMLElement | null>) {
    const [size, setSize] = React.useState({ w: 0, h: 0 });
    React.useLayoutEffect(() => {
        const el = ref.current;
        if (!el) return;
        const update = () => setSize({ w: el.clientWidth, h: el.clientHeight });
        update();
        const ro = new ResizeObserver(update);
        ro.observe(el);
        return () => ro.disconnect();
    }, [ref]);
    return size;
}

/* ------------------------------------------------------------------ */
/*  Hero                                                               */
/* ------------------------------------------------------------------ */
function HeroGeometric({
    title1 = "Sai Kiran",
    title2 = ["UI/UX Designer", "Full Stack Designer"],
}: {
    title1?: string;
    /** The role; when a list is given, the first entry is shown */
    title2?: string | string[];
}) {
    const roles = Array.isArray(title2) ? title2 : [title2];
    // Shared last word ("Designer") stays put in blue; the first part ("UI/UX" / "Full Stack") swaps in lime
    const tails = roles.map((r) => r.slice(r.lastIndexOf(" ") + 1));
    const roleTail = tails.every((t) => t === tails[0]) && roles[0].includes(" ") ? tails[0] : "";
    const leads = roles.map((r) => (roleTail ? r.slice(0, r.length - roleTail.length).trim() : r));
    const [roleIndex, setRoleIndex] = React.useState(0);
    const leadRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
    const [leadWidths, setLeadWidths] = React.useState<number[]>([]);
    React.useLayoutEffect(() => {
        const measure = () => setLeadWidths(leadRefs.current.map((el) => (el ? el.scrollWidth : 0)));
        measure();
        document.fonts?.ready.then(measure);
        window.addEventListener("resize", measure);
        return () => window.removeEventListener("resize", measure);
    }, [leads.length]);
    React.useEffect(() => {
        if (roles.length < 2) return;
        const id = window.setInterval(() => setRoleIndex((i) => (i + 1) % roles.length), 2800);
        return () => window.clearInterval(id);
    }, [roles.length]);

    const reduceMotion = !!useReducedMotion();
    const heroRef = React.useRef<HTMLElement>(null);
    const { w, h } = useSize(heroRef);
    const tall = w > 0 && w / h < 1.15;
    const unit = tall ? Math.min(w / 640, 1) : Math.min(w / 1672, h / 900) * 1.02;
    const places = tall ? TALL : WIDE;
    const lenis = useLenis();

    const scrollDown = () => {
        const target = heroRef.current ? heroRef.current.offsetTop + heroRef.current.offsetHeight : window.innerHeight;
        if (lenis) lenis.scrollTo(target, { duration: 1.2 });
        else window.scrollTo({ top: target, behavior: "smooth" });
    };

    const fadeUp: Variants = {
        hidden: { opacity: 0, y: 22 },
        show: (i: number) => ({
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, delay: (reduceMotion ? 0.1 : 1.2) + i * 0.12, ease: [0.25, 0.4, 0.25, 1] },
        }),
    };

    return (
        <section
            ref={heroRef}
            id="home"
            className="relative w-full min-h-[100svh] flex items-center justify-center overflow-hidden bg-black text-white"
        >
            {/* Intro: rings start as a tight circle, spin a quarter turn and open out */}
            <motion.div
                className="absolute inset-0 z-[1]"
                initial={reduceMotion ? false : { scale: 0.08, rotate: -70, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ duration: 1.5, ease: [0.65, 0, 0.2, 1], opacity: { duration: 0.3 } }}
            >
                <Backdrop w={w} h={h} tall={tall} />
            </motion.div>

            {w > 0 && (
                <motion.div
                    className="absolute inset-0 z-[2] pointer-events-none"
                    initial={reduceMotion ? false : { rotate: -95 }}
                    animate={{ rotate: 0 }}
                    transition={{ duration: 1.6, ease: [0.65, 0, 0.2, 1] }}
                >
                    {places.map((p, i) => (
                        <HeroCard key={`${tall}-${i}`} p={p} unit={unit} index={i} w={w} h={h} intro={!reduceMotion} />
                    ))}
                </motion.div>
            )}

            {/* The lime dot the preloader left behind; it flares and fades as the scene opens */}
            {!reduceMotion && (
                <motion.span
                    className="absolute left-1/2 top-1/2 z-[3] -ml-1 -mt-1 h-2 w-2 rounded-full pointer-events-none"
                    style={{ background: LIME, boxShadow: `0 0 12px ${LIME}, 0 0 26px rgba(200,255,61,0.6)` }}
                    initial={{ opacity: 1, scale: 1 }}
                    animate={{ opacity: 0, scale: 4 }}
                    transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}
                    aria-hidden="true"
                />
            )}
            <CornerBrackets />

            {/* Soft dark pool behind the text */}
            <div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[4] pointer-events-none w-[120vw] h-[52svh] md:w-[64vw] md:h-[56svh]"
                style={{ background: "radial-gradient(closest-side, rgba(0,0,0,0.9), rgba(0,0,0,0.6) 60%, rgba(0,0,0,0) 100%)" }}
                aria-hidden="true"
            />

            <motion.div className="relative z-10 flex flex-col items-center text-center px-4 sm:px-8 md:-translate-y-[4.8vh]" initial="hidden" animate="show">
                <motion.p
                    custom={0}
                    variants={fadeUp}
                    className="hero-wide font-bold uppercase tracking-[0.2em] pl-[0.2em] text-base sm:text-xl md:text-[1.65rem] text-white"
                >
                    {title1}
                </motion.p>

                <motion.p
                    custom={1}
                    variants={fadeUp}
                    className="hero-wide mt-3 md:mt-[0.55rem] flex items-center gap-5 sm:gap-10 uppercase tracking-[0.12em] text-sm sm:text-lg md:text-[1.45rem] font-normal"
                >
                    <span className="text-white/60 font-light">[</span>
                    <span className="sr-only">{roles.join(" and ")}</span>
                    <span aria-hidden="true" className="inline-flex items-baseline gap-[0.45em]">
                        {/* All lead words share one grid cell, so the bracket and "Designer" never move */}
                        <motion.span
                            className="inline-grid justify-items-start overflow-hidden py-[0.12em] -my-[0.12em]"
                            initial={false}
                            animate={{ width: leadWidths[roleIndex] || "auto" }}
                            transition={{ duration: reduceMotion ? 0 : 0.55, ease: [0.65, 0, 0.35, 1] }}
                        >
                            {leads.map((lead, i) => (
                                <span key={lead} ref={(el) => { leadRefs.current[i] = el; }} className="[grid-area:1/1] inline-flex whitespace-pre" style={{ color: LIME }}>
                                    {Array.from(lead).map((ch, k) => (
                                        <motion.span
                                            key={k}
                                            className="inline-block"
                                            initial={false}
                                            animate={i === roleIndex ? { y: "0%", opacity: 1 } : { y: i === (roleIndex + roles.length - 1) % roles.length ? "-115%" : "115%", opacity: 0 }}
                                            transition={reduceMotion ? { duration: 0 } : { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: (i === roleIndex ? 0.18 : 0) + k * 0.025 }}
                                        >
                                            {ch}
                                        </motion.span>
                                    ))}
                                </span>
                            ))}
                        </motion.span>
                        {roleTail && <span style={{ color: "#c7e3ff" }}>{roleTail}</span>}
                    </span>
                    <span className="text-white/60 font-light">]</span>
                </motion.p>

                <motion.h1 custom={2} variants={fadeUp} className="hero-headline mt-5 md:mt-[1.1rem]">
                    <span className="block whitespace-nowrap">
                        <span className="hl font-extrabold">Design</span>{" "}
                        <span className="hl font-medium italic">with</span>{" "}
                        <span className="hl font-extrabold">clarity.</span>
                    </span>
                    <span className="block whitespace-nowrap">
                        <span className="hl font-medium">Build with</span>{" "}
                        <span className="hl font-extrabold">impact.</span>
                    </span>
                </motion.h1>

                <motion.p
                    custom={3}
                    variants={fadeUp}
                    className="mt-5 md:mt-6 max-w-[22rem] sm:max-w-[34rem] md:max-w-[46rem] text-[0.8rem] sm:text-sm md:text-[1.15rem] text-white/85 font-normal tracking-[0.09em] leading-relaxed"
                >
                    Turning complex ideas into intuitive, meaningful digital experiences — from concept to execution.
                </motion.p>

                <motion.span
                    custom={4}
                    variants={fadeUp}
                    className="mt-6 md:mt-8 block h-[3px] w-12 md:w-14"
                    style={{ background: LIME, boxShadow: `0 0 10px ${LIME}` }}
                    aria-hidden="true"
                />
            </motion.div>

            <motion.button
                type="button"
                onClick={scrollDown}
                aria-label="Scroll to the next section"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduceMotion ? 0.5 : 2.0, duration: 0.8 }}
                className="absolute bottom-24 sm:bottom-8 md:bottom-[6.5vh] left-1/2 -translate-x-1/2 z-20 grid place-items-center w-12 h-12 md:w-[60px] md:h-[60px] rounded-full border-[1.5px] border-white/85 text-white hover:border-[#c8ff3d] hover:text-[#c8ff3d] hover:shadow-[0_0_18px_rgba(200,255,61,0.45)] transition-colors"
            >
                <motion.span
                    animate={reduceMotion ? undefined : { y: [0, 4, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                    className="grid place-items-center"
                >
                    <ArrowDown className="w-5 h-5 md:w-6 md:h-6" strokeWidth={1.5} />
                </motion.span>
            </motion.button>
        </section>
    );
}

export { HeroGeometric };
