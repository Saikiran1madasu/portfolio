import React from "react";
import gsap from "gsap";
import { useLenis } from "lenis/react";
import { ArrowDown } from "lucide-react";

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
    s: number;
    rz: number;
    ry: number;
    glow?: Glow;
    /** where the glow fades to, e.g. "to top right" = bright at bottom-left */
    fade?: string;
    dim?: boolean;
};

// Frames ride one oval (the dashed ring), equally spaced, in this order clockwise from the top left
const WIDE: Place[] = [
    { kind: "browser", s: 0.92, rz: 12, ry: 32, glow: "sky", fade: "to top right" },
    { kind: "video", s: 0.95, rz: -14, ry: 8, dim: true },
    { kind: "profile", s: 0.98, rz: -7, ry: 0, dim: true },
    { kind: "grid", s: 0.95, rz: 6, ry: 0, dim: true },
    { kind: "phone", s: 0.95, rz: 21, ry: -14, glow: "lime", fade: "to left" },
    { kind: "chart", s: 0.92, rz: -8, ry: -26, glow: "sky", fade: "to top left" },
    { kind: "grid4", s: 1.0, rz: 14, ry: -18, dim: true },
    { kind: "browser2", s: 0.92, rz: 16, ry: -24, glow: "sky", fade: "to top left" },
    { kind: "phone", s: 1.02, rz: -21, ry: 18, glow: "lime", fade: "to top right" },
    { kind: "bars", s: 1.0, rz: 10, ry: 10, dim: true },
];

// Phones and portrait tablets: fewer, smaller frames on the same idea
const TALL: Place[] = [
    { kind: "browser", s: 0.66, rz: 11, ry: 20, glow: "sky", fade: "to top right" },
    { kind: "grid", s: 0.6, rz: 6, ry: 0, dim: true },
    { kind: "phone", s: 0.7, rz: 18, ry: -14, glow: "lime", fade: "to left" },
    { kind: "profile", s: 0.6, rz: -9, ry: -6, dim: true },
    { kind: "browser2", s: 0.66, rz: 13, ry: -18, glow: "sky", fade: "to top left" },
    { kind: "bars", s: 0.6, rz: 9, ry: 8, dim: true },
    { kind: "phone", s: 0.7, rz: -18, ry: 18, glow: "lime", fade: "to top right" },
    { kind: "profile", s: 0.6, rz: -6, ry: 0, dim: true },
];

/** The orbit the frames ride: the white dashed ring on wide screens, the inner blue one on phones */
function orbitOf(w: number, h: number, tall: boolean) {
    return tall
        ? { cx: w / 2, cy: h / 2, rx: w * 0.44, ry: h * 0.38 }
        : { cx: w / 2, cy: h / 2, rx: w * 0.47 * 0.86, ry: h * 0.43 * 0.82 };
}

/** Arc-length table for an oval, so frames can sit at equal gaps along it */
function arcTable(rx: number, ry: number, n = 720) {
    const len = [0];
    let px = rx;
    let py = 0;
    for (let i = 1; i <= n; i++) {
        const a = (i / n) * Math.PI * 2;
        const x = rx * Math.cos(a);
        const y = ry * Math.sin(a);
        len.push(len[i - 1] + Math.hypot(x - px, y - py));
        px = x;
        py = y;
    }
    const total = len[n];
    // Point at fraction f (0..1) of the way round, starting at the top left (225deg) and going clockwise
    const at = (f: number) => {
        const target = (((f % 1) + 1) % 1) * total;
        let lo = 0;
        let hi = n;
        while (hi - lo > 1) {
            const mid = (lo + hi) >> 1;
            if (len[mid] < target) lo = mid;
            else hi = mid;
        }
        const t = (target - len[lo]) / (len[hi] - len[lo] || 1);
        const a = ((lo + t) / n) * Math.PI * 2 + (Math.PI * 5) / 4;
        return [rx * Math.cos(a), ry * Math.sin(a)] as const;
    };
    return Object.assign(at, { total });
}

const GLOW_RGB: Record<"lime" | "sky", string> = { lime: "200,255,61", sky: "124,196,255" };

function HeroCard({ p, unit, index }: { p: Place; unit: number; index: number }) {
    const [cw, ch] = CARD_SIZE[p.kind];
    const radius = p.kind === "phone" ? 22 : 12;
    const rgb = p.glow ? GLOW_RGB[p.glow] : null;
    return (
        // Anchor at the centre of the hero; script moves it along the orbit
        <div className="hero-anchor absolute left-1/2 top-1/2 h-0 w-0">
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
                data-index={index}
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
        </div>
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
    const cx = w / 2;
    const cy = h / 2;
    const rx = tall ? w * 0.44 / 0.86 : w * 0.47;
    const ry = tall ? h * 0.38 / 0.82 : h * 0.43;
    const far = Math.hypot(w, h);
    // Offset half a step so no ray runs straight up or down through the centre
    const rays = Array.from({ length: 20 }, (_, i) => ((i + 0.5) / 20) * Math.PI * 2);
    // A lighter, hotter tint of the arc colour for the travelling spark
    const mix = (rgb: string) => rgb.split(",").map((v) => Math.round(+v + (255 - +v) * 0.55)).join(",");
    // The neon arcs. Each one keeps travelling round its oval (lime one way, blue the other),
    // its length breathes and its glow pulses, so the lines are always visibly alive.
    const ARCS = [
        { arx: rx * 1.0, ary: ry * 1.12, from: 205, to: 252, rgb: "200,255,61", width: 2.2, key: "l1", speed: 9 },
        { arx: rx * 1.02, ary: ry * 1.0, from: 38, to: 78, rgb: "200,255,61", width: 2.2, key: "l2", speed: 9 },
        { arx: rx * 0.9, ary: ry * 0.88, from: 262, to: 300, rgb: "124,196,255", width: 1, key: "b1", speed: -6 },
        { arx: rx * 0.9, ary: ry * 0.88, from: 330, to: 375, rgb: "124,196,255", width: 1, key: "b2", speed: -6 },
        { arx: rx * 0.9, ary: ry * 0.88, from: 100, to: 150, rgb: "124,196,255", width: 1, key: "b3", speed: -6 },
    ];
    const ends = (a: (typeof ARCS)[number], from: number, to: number) => {
        const pt = (deg: number) => [cx + a.arx * Math.cos((deg * Math.PI) / 180), cy + a.ary * Math.sin((deg * Math.PI) / 180)];
        return [...pt(from), ...pt(to)];
    };
    // Each arc fades in from one end and out at the other, like the reference
    const neon = (a: (typeof ARCS)[number]) => {
        const { arx, ary, from, to, rgb, width, key } = a;
        const [x1, y1, x2, y2] = ends(a, from, to);
        const d = arcPath(cx, cy, arx, ary, from, to);
        const g = `arc-${key}`;
        return (
            <g key={key} data-arc={key}>
                <defs>
                    <linearGradient id={g} gradientUnits="userSpaceOnUse" x1={x1} y1={y1} x2={x2} y2={y2}>
                        <stop offset="0" stopColor={`rgb(${rgb})`} stopOpacity="0" />
                        <stop offset="0.55" stopColor={`rgb(${rgb})`} stopOpacity="1" />
                        <stop offset="1" stopColor={`rgb(${rgb})`} stopOpacity="0.05" />
                    </linearGradient>
                </defs>
                <path className="hero-arc hero-arc-glow" pathLength={1} d={d} stroke={`url(#${g})`} strokeWidth={width * 5} opacity={0.45} filter="url(#hero-glow-lg)" />
                <path className="hero-arc" pathLength={1} d={d} stroke={`url(#${g})`} strokeWidth={width * 2.2} opacity={0.8} filter="url(#hero-glow-sm)" />
                <path className="hero-arc" pathLength={1} d={d} stroke={`url(#${g})`} strokeWidth={width} />
                {/* A bright light that sweeps along the arc, again and again */}
                <path className="hero-arc-pulse" pathLength={1} d={d} stroke={`rgb(${mix(rgb)})`} strokeWidth={width * 2} strokeDasharray="0.22 1.22" strokeDashoffset={0.22} opacity={0} />
            </g>
        );
    };
    const svgRef = React.useRef<SVGSVGElement>(null);
    React.useEffect(() => {
        const svg = svgRef.current;
        if (!svg || !w) return;
        const items = ARCS.map((a, i) => ({
            a,
            i,
            paths: Array.from(svg.querySelectorAll<SVGPathElement>(`[data-arc="${a.key}"] path`)),
            glow: svg.querySelector<SVGPathElement>(`[data-arc="${a.key}"] .hero-arc-glow`),
            grad: svg.querySelector<SVGLinearGradientElement>(`#arc-${a.key}`),
        }));
        // Draw only while the hero is on screen, so scrolling the rest of the page costs nothing
        let on = true;
        const io = new IntersectionObserver((e) => { on = e[e.length - 1].isIntersecting; });
        io.observe(svg);
        const t0 = performance.now();
        const tick = () => {
            if (!on) return;
            const t = (performance.now() - t0) / 1000;
            for (const { a, i, paths, glow, grad } of items) {
                const mid = (a.from + a.to) / 2 + a.speed * t;
                const half = ((a.to - a.from) / 2) * (1 + 0.22 * Math.sin(t * 0.9 + i * 1.3));
                const from = mid - half;
                const to = mid + half;
                const d = arcPath(cx, cy, a.arx, a.ary, from, to);
                for (const p of paths) p.setAttribute("d", d);
                if (grad) {
                    const [x1, y1, x2, y2] = ends(a, from, to);
                    grad.setAttribute("x1", x1.toFixed(1));
                    grad.setAttribute("y1", y1.toFixed(1));
                    grad.setAttribute("x2", x2.toFixed(1));
                    grad.setAttribute("y2", y2.toFixed(1));
                }
                if (glow) glow.setAttribute("opacity", (0.3 + 0.5 * (0.5 + 0.5 * Math.sin(t * 2.2 + i * 1.1))).toFixed(3));
            }
        };
        gsap.ticker.add(tick);
        return () => {
            gsap.ticker.remove(tick);
            io.disconnect();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [w, h, tall]);
    if (!w) return null;
    return (
        <svg ref={svgRef} className="absolute inset-0 h-full w-full pointer-events-none" width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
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
            <line x1={0} y1={cy} x2={w} y2={cy} stroke="rgba(255,255,255,0.05)" />

            {/* Rings */}
            <g fill="none">
                <ellipse cx={cx} cy={cy} rx={rx * 0.96} ry={ry * 0.94} stroke="rgba(255,255,255,0.09)" />
                <ellipse cx={cx} cy={cy} rx={rx * 0.86} ry={ry * 0.82} stroke="rgba(255,255,255,0.16)" strokeDasharray="5 7" />
                <ellipse cx={cx} cy={cy} rx={rx * 0.72} ry={ry * 0.66} stroke="rgba(124,196,255,0.22)" strokeDasharray="4 8" />
                <ellipse cx={cx} cy={cy} rx={rx * 0.58} ry={ry * 0.52} stroke="rgba(255,255,255,0.06)" />
            </g>

            {/* Neon arcs: bright lime outside, thin blue inside */}
            <g fill="none" strokeLinecap="round">
                {ARCS.map(neon)}
                <path d={arcPath(cx, cy, rx * 0.8, ry * 0.76, 160, 200)} stroke="rgba(200,255,61,0.55)" strokeDasharray="3 6" />
                <path d={arcPath(cx, cy, rx * 0.8, ry * 0.76, 340, 380)} stroke="rgba(124,196,255,0.55)" strokeDasharray="3 6" />
            </g>

            <rect x={0} y={0} width={w} height={h} fill="url(#hero-vignette)" />
        </svg>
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
function useReducedMotion() {
    const [reduce, setReduce] = React.useState(
        () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
    React.useEffect(() => {
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
        const on = () => setReduce(mq.matches);
        mq.addEventListener("change", on);
        return () => mq.removeEventListener("change", on);
    }, []);
    return reduce;
}

function HeroGeometric({
    title1 = "Sai Kiran",
    title2 = ["UI/UX Designer", "Full Stack Designer"],
}: {
    title1?: string;
    /** The role; when a list is given, the entries take turns */
    title2?: string | string[];
}) {
    const roles = Array.isArray(title2) ? title2 : [title2];
    // Shared last word ("Designer") stays put in blue; the first part ("UI/UX" / "Full Stack") swaps in lime
    const tails = roles.map((r) => r.slice(r.lastIndexOf(" ") + 1));
    const roleTail = tails.every((t) => t === tails[0]) && roles[0].includes(" ") ? tails[0] : "";
    const leads = roles.map((r) => (roleTail ? r.slice(0, r.length - roleTail.length).trim() : r));

    const reduceMotion = useReducedMotion();
    const heroRef = React.useRef<HTMLElement>(null);
    const backdropRef = React.useRef<HTMLDivElement>(null);
    const cardsRef = React.useRef<HTMLDivElement>(null);
    const contentRef = React.useRef<HTMLDivElement>(null);
    const dotRef = React.useRef<HTMLSpanElement>(null);
    const roleBoxRef = React.useRef<HTMLSpanElement>(null);
    const leadRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
    const introDone = React.useRef(false);
    const heroOnScreen = React.useRef(true);
    const sparkLoop = React.useRef<gsap.core.Timeline | null>(null);
    React.useEffect(() => {
        const el = heroRef.current;
        if (!el || typeof IntersectionObserver === "undefined") return;
        const io = new IntersectionObserver((entries) => {
            heroOnScreen.current = entries[entries.length - 1].isIntersecting;
            // The arc sparks only run while the hero is on screen
            if (sparkLoop.current) {
                if (heroOnScreen.current) sparkLoop.current.resume();
                else sparkLoop.current.pause();
            }
        });
        io.observe(el);
        return () => io.disconnect();
    }, []);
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

    /* ---------------- Orbit: frames sit at equal gaps on one oval ---------------- */
    // `phase` is how far round the oval the whole ring of frames has travelled (1 = one lap),
    // `spread` scales the oval (small = packed at the centre), `tilt` adds a little extra turn to each frame.
    const orbit = React.useRef({
        phase: 0, drift: 0, spread: 1, tilt: 0, fit: 1, total: 1,
        table: [] as number[][],
        dims: [] as { w: number; h: number; rz: number }[],
        rel: [] as number[],
        // Phones: the box the text sits in (half width / half height from the centre). Frames fade while inside it.
        lane: null as null | { hw: number; hh: number },
        at: null as null | ((f: number) => readonly [number, number]),
    });

    /**
     * Equal gaps as seen on screen: the space between the edges of every pair of neighbouring frames is
     * measured on their actual (tilted) outlines and the frames are nudged along the ring until all the
     * gaps match. The answer is carried from one animation frame to the next, so it stays smooth while they glide.
     */
    const solveGaps = React.useCallback((start: number, iterations: number) => {
        const o = orbit.current;
        const at = o.at!;
        const n = o.dims.length;
        const L = o.total;
        if (o.rel.length !== n) o.rel = Array.from({ length: n }, (_, i) => i / n);
        const outline = (i: number, f: number) => {
            const [cx, cy] = at(f);
            const { w, h, rz } = o.dims[i];
            const c = Math.cos((rz * Math.PI) / 180);
            const sn = Math.sin((rz * Math.PI) / 180);
            const hw = (w * o.fit) / 2;
            const hh = (h * o.fit) / 2;
            return [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]].map(([x, y]) => [cx + x * c - y * sn, cy + x * sn + y * c]);
        };
        const pointSeg = (p: number[], a: number[], b: number[]) => {
            const dx = b[0] - a[0];
            const dy = b[1] - a[1];
            const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1)));
            return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy);
        };
        const gapOf = (A: number[][], B: number[][]) => {
            let m = Infinity;
            for (let i = 0; i < 4; i++) {
                const a1 = A[i];
                const a2 = A[(i + 1) % 4];
                for (let j = 0; j < 4; j++) {
                    const b1 = B[j];
                    const b2 = B[(j + 1) % 4];
                    m = Math.min(m, pointSeg(a1, b1, b2), pointSeg(a2, b1, b2), pointSeg(b1, a1, a2), pointSeg(b2, a1, a2));
                }
            }
            return m;
        };
        const rel = o.rel;
        for (let k = 0; k < iterations; k++) {
            const shapes = rel.map((r, i) => outline(i, start + r));
            const shape0 = outline(0, start + 1);
            const gaps = shapes.map((sh, i) => gapOf(sh, i === n - 1 ? shape0 : shapes[i + 1]));
            const mean = gaps.reduce((acc, g) => acc + g, 0) / n;
            let shift = 0;
            for (let i = 1; i < n; i++) {
                shift += mean - gaps[i - 1];
                rel[i] += (0.35 * shift) / L;
            }
            // keep the order and the lap intact
            for (let i = 1; i < n; i++) rel[i] = Math.min(Math.max(rel[i], rel[i - 1] + 0.01), 1 - (n - i) * 0.01);
        }
        return rel.map((r) => start + r);
    }, []);

    // Equal-gap spacing for every position round the lap, worked out once per screen size
    // and looked up while the frames move, so the motion is perfectly smooth.
    const TABLE_STEPS = 240;
    const buildTable = React.useCallback(() => {
        const o = orbit.current;
        o.rel = [];
        solveGaps(0, 200);
        const table: number[][] = [];
        for (let k = 0; k < TABLE_STEPS; k++) {
            const start = k / TABLE_STEPS;
            table.push(solveGaps(start, k === 0 ? 1 : 12).map((v) => v - start));
        }
        o.table = table;
    }, [solveGaps]);

    const placeFrames = React.useCallback(() => {
        const o = orbit.current;
        const at = o.at;
        if (!at || !cardsRef.current || !o.table.length) return;
        const anchors = cardsRef.current.querySelectorAll<HTMLElement>(".hero-anchor");
        const n = anchors.length;
        if (!n || o.dims.length !== n) return;
        const start = o.drift;
        const u = ((((start % 1) + 1) % 1) * TABLE_STEPS);
        const k0 = Math.floor(u) % TABLE_STEPS;
        const k1 = (k0 + 1) % TABLE_STEPS;
        const t = u - Math.floor(u);
        const r0 = o.table[k0];
        const r1 = o.table[k1];
        // Intro spin: the whole ring turns rigidly about the centre, so every frame moves at an even speed
        const c = Math.cos(o.phase);
        const sn = Math.sin(o.phase);
        const grow = 0.35 + 0.65 * Math.min(1, (o.spread - 0.12) / 0.88);
        anchors.forEach((el, i) => {
            const [x0, y0] = at(start + r0[i] + (r1[i] - r0[i]) * t);
            const x = x0 * o.spread;
            const y = y0 * o.spread;
            const fx = x * c - y * sn;
            const fy = x * sn + y * c;
            let alpha = 1;
            if (o.lane) {
                // Distance outside the text box; a soft 40px edge, down to 22% inside it
                const dx = Math.max(0, Math.abs(fx) - o.lane.hw);
                const dy = Math.max(0, Math.abs(fy) - o.lane.hh);
                const k = Math.min(1, Math.hypot(dx, dy) / 40);
                alpha = 0.22 + 0.78 * k * k * (3 - 2 * k);
                // During the intro the frames are packed in the middle before the text appears:
                // keep them fully visible and only start fading once the ring has opened out
                const open = Math.min(1, Math.max(0, (o.spread - 0.75) / 0.25));
                alpha = 1 - (1 - alpha) * open;
            }
            gsap.set(el, { x: fx, y: fy, rotation: o.tilt * (i % 2 ? 1 : -1), scale: o.fit * grow, opacity: alpha });
        });
    }, []);

    // Rebuild the arc-length table when the hero changes size, then put the frames back on it
    React.useLayoutEffect(() => {
        if (!w) return;
        const { rx, ry } = orbitOf(w, h, tall);
        const at = arcTable(rx, ry);
        // Frame size: if the frames would crowd the ring, they all shrink a little.
        // Width is foreshortened by each frame's sideways tilt, as it is drawn.
        const dims = places.map((p) => ({
            w: CARD_SIZE[p.kind][0] * p.s * unit * Math.cos((p.ry * Math.PI) / 180),
            h: CARD_SIZE[p.kind][1] * p.s * unit,
            rz: p.rz,
        }));
        const sum = dims.reduce((a, d) => a + Math.hypot(d.w, d.h), 0);
        const fit = Math.min(1.25, (at.total * 0.505) / sum);
        // Phones: measure the text block so frames passing behind it fade out and it stays readable
        let lane: null | { hw: number; hh: number } = null;
        if (tall && w < 640 && contentRef.current) {
            const el = contentRef.current;
            lane = { hw: el.offsetWidth / 2 - 6, hh: el.offsetHeight / 2 + 4 };
        }
        Object.assign(orbit.current, { at, fit, total: at.total, dims, rel: [], lane });
        buildTable();
        placeFrames();
    }, [w, h, tall, unit, places, placeFrames, buildTable]);

    /* ---------------- Intro timeline (runs once, after the cards exist) ---------------- */
    React.useLayoutEffect(() => {
        if (w === 0 || introDone.current || !heroRef.current) return;
        introDone.current = true;
        const o = orbit.current;
        let idle: (() => void) | null = null;
        const startIdle = () => {
            if (reduceMotion || idle) return;
            // Slow glide along the oval, about two minutes a lap. It starts with the intro and never stops,
            // so the intro spin eases straight into it. Rings and text stay still.
            const LAP = 120;
            idle = () => {
                o.drift += gsap.ticker.deltaRatio(60) / 60 / LAP;
                // Off screen the glide keeps counting but nothing is drawn, so scrolling the rest of the page
                // doesn't pay for it. Coming back, the frames are exactly where they would have been.
                if (heroOnScreen.current) placeFrames();
            };
            gsap.ticker.add(idle);
        };
        // A bright light keeps sweeping along each neon arc, one after another (light: no blur on it)
        const startSpark = () => {
            const sparks = gsap.utils.toArray<SVGPathElement>(".hero-arc-pulse");
            const loop = gsap.timeline({ repeat: -1, repeatDelay: 0.3 });
            sparks.forEach((el, i) => {
                loop.fromTo(el, { strokeDashoffset: 0.22, opacity: 0 }, { strokeDashoffset: -1, duration: 2.2, ease: "power1.inOut" }, i * 0.55);
                loop.to(el, { opacity: 1, duration: 0.35, ease: "power1.out" }, i * 0.55);
                loop.to(el, { opacity: 0, duration: 0.5, ease: "power1.in" }, i * 0.55 + 1.7);
            });
            sparkLoop.current = loop;
            if (!heroOnScreen.current) loop.pause();
        };
        const ctx = gsap.context(() => {
            const arcs = gsap.utils.toArray<SVGPathElement>(".hero-arc");
            const reveal = gsap.utils.toArray<HTMLElement>(".hero-reveal");
            if (reduceMotion) {
                o.phase = 0; o.spread = 1; o.tilt = 0;
                placeFrames();
                gsap.set(arcs, { strokeDashoffset: 0 });
                startSpark();
                gsap.fromTo(reveal, { opacity: 0 }, { opacity: 1, duration: 0.4, stagger: 0.05 });
                gsap.fromTo(".hero-scroll", { opacity: 0 }, { opacity: 1, duration: 0.4, delay: 0.3 });
                return;
            }
            const anchors = gsap.utils.toArray<HTMLElement>(".hero-anchor");
            const tl = gsap.timeline();
            o.phase = -Math.PI * 2 * 2.5; o.drift = 0; o.spread = 0.16; o.tilt = -50;
            placeFrames();
            startIdle();

            // 1. The preloader's lime dot flares and fades as the frames appear around it
            tl.fromTo(dotRef.current, { opacity: 1, scale: 1 }, { opacity: 0, scale: 4, duration: 0.8, ease: "power2.out" }, 0.1);
            tl.fromTo(anchors, { opacity: 0 }, { opacity: 1, duration: 0.35, stagger: 0.02 }, 0.05);
            // 2. Packed at the centre, the frames spin round together...
            //    ...and keep spinning while the oval opens out to full size, slowing as they land
            // (the extra spin slows down to nothing while the steady glide carries on underneath, so there is no stop)
            tl.to(o, { phase: 0, duration: 2.8, ease: "power3.out" }, 0);
            tl.to(o, { spread: 1, duration: 1.25, ease: "power3.inOut" }, 0.95);
            tl.to(o, { tilt: 0, duration: 1.4, ease: "power2.out" }, 0.95);
            // Rings open with them, without turning
            tl.fromTo(backdropRef.current, { scale: 0.12, opacity: 0, transformOrigin: "50% 50%" }, { scale: 1, opacity: 1, duration: 1.25, ease: "power3.inOut" }, 0.95);
            // 3. Only after the frames have landed: arcs draw, then the text and the scroll button
            tl.fromTo(arcs, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: "power3.out" }, 2.1);
            // 4. Once drawn, a spark keeps running along each neon arc, one after another (light: no blur on the spark)
            tl.add(startSpark, 3.0);
            // The dark pool behind the text comes in with the text, so it never hides the frames spinning in the middle
            tl.fromTo(".hero-pool", { opacity: 0 }, { opacity: 1, duration: 0.9, ease: "power2.out" }, 1.9);
            tl.fromTo(reveal, { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", stagger: 0.12 }, 2.35);
            tl.fromTo(".hero-scroll", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, 3.0);
        }, heroRef);
        return () => {
            if (idle) gsap.ticker.remove(idle);
            sparkLoop.current?.kill();
            sparkLoop.current = null;
            ctx.revert();
            introDone.current = false;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [w > 0]);

    // Gentle bob on the scroll arrow
    React.useEffect(() => {
        if (reduceMotion) return;
        const t = gsap.to(".hero-scroll-arrow", { y: 4, duration: 0.9, ease: "sine.inOut", yoyo: true, repeat: -1 });
        return () => { t.kill(); };
    }, [reduceMotion]);

    /* ---------------- Role swap: "UI/UX" <-> "Full Stack" ---------------- */
    React.useLayoutEffect(() => {
        const box = roleBoxRef.current;
        if (!box) return;
        const widths = () => leadRefs.current.map((el) => (el ? el.scrollWidth : 0));
        // Start state: first role visible, others parked below
        leadRefs.current.forEach((el, i) => {
            if (el) gsap.set(el.children, { yPercent: i === 0 ? 0 : 115, opacity: i === 0 ? 1 : 0 });
        });
        gsap.set(box, { width: widths()[0] || "auto" });
        let index = 0;
        const fit = () => gsap.set(box, { width: widths()[index] || "auto" });
        document.fonts?.ready.then(fit);
        window.addEventListener("resize", fit);
        if (roles.length < 2) return () => window.removeEventListener("resize", fit);

        const id = window.setInterval(() => {
            const prev = leadRefs.current[index];
            index = (index + 1) % roles.length;
            const next = leadRefs.current[index];
            if (!prev || !next) return;
            if (reduceMotion) {
                gsap.set(prev.children, { opacity: 0 });
                gsap.set(next.children, { yPercent: 0, opacity: 1 });
                fit();
                return;
            }
            gsap.to(prev.children, { yPercent: -115, opacity: 0, duration: 0.5, ease: "power3.out", stagger: 0.025 });
            gsap.fromTo(
                next.children,
                { yPercent: 115, opacity: 0 },
                { yPercent: 0, opacity: 1, duration: 0.5, ease: "power3.out", stagger: 0.025, delay: 0.18 }
            );
            gsap.to(box, { width: widths()[index], duration: 0.55, ease: "power2.inOut" });
        }, 2800);
        return () => {
            window.clearInterval(id);
            window.removeEventListener("resize", fit);
        };
    }, [roles.length, reduceMotion]);

    return (
        <section
            ref={heroRef}
            id="home"
            className="relative w-full min-h-[100svh] flex items-center justify-center overflow-hidden bg-black text-white"
        >
            {/* Intro: rings start as a tight circle, spin a quarter turn and open out */}
            <div ref={backdropRef} className="absolute inset-0 z-[1]" style={reduceMotion ? undefined : { opacity: 0 }}>
                <Backdrop w={w} h={h} tall={tall} />
            </div>

            {w > 0 && (
                <div ref={cardsRef} className="absolute inset-0 z-[2] pointer-events-none">
                    {places.map((p, i) => (
                        <HeroCard key={`${tall}-${i}`} p={p} unit={unit} index={i} />
                    ))}
                </div>
            )}

            {/* The lime dot the preloader left behind; it flares and fades as the scene opens */}
            {!reduceMotion && (
                <span
                    ref={dotRef}
                    className="absolute left-1/2 top-1/2 z-[3] -ml-1 -mt-1 h-2 w-2 rounded-full pointer-events-none"
                    style={{ background: LIME, boxShadow: `0 0 12px ${LIME}, 0 0 26px rgba(200,255,61,0.6)` }}
                    aria-hidden="true"
                />
            )}

            {/* Soft dark pool behind the text */}
            <div
                className="hero-pool absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[4] pointer-events-none w-[120vw] h-[52svh] md:w-[64vw] md:h-[56svh]"
                style={{ opacity: reduceMotion ? 1 : 0, background: "radial-gradient(closest-side, rgba(0,0,0,0.9), rgba(0,0,0,0.6) 60%, rgba(0,0,0,0) 100%)" }}
                aria-hidden="true"
            />

            <div ref={contentRef} className="relative z-10 flex flex-col items-center text-center px-7 sm:px-8">
                <p className="hero-reveal opacity-0 hero-wide font-bold uppercase tracking-[0.2em] pl-[0.2em] text-base sm:text-xl md:text-[1.65rem] text-white">
                    {title1}
                </p>

                <p className="hero-reveal opacity-0 hero-wide mt-3 md:mt-[0.55rem] flex items-center gap-5 sm:gap-10 uppercase tracking-[0.12em] text-sm sm:text-lg md:text-[1.45rem] font-normal">
                    <span className="text-white/60 font-light">[</span>
                    <span className="sr-only">{roles.join(" and ")}</span>
                    <span aria-hidden="true" className="inline-flex items-baseline gap-[0.45em]">
                        {/* All lead words share one grid cell, so the bracket and "Designer" never move */}
                        <span ref={roleBoxRef} className="inline-grid justify-items-start overflow-hidden py-[0.12em] -my-[0.12em]">
                            {leads.map((lead, i) => (
                                <span key={lead} ref={(el) => { leadRefs.current[i] = el; }} className="[grid-area:1/1] inline-flex whitespace-pre" style={{ color: LIME }}>
                                    {Array.from(lead).map((ch, k) => (
                                        <span key={k} className="inline-block" style={i === 0 ? undefined : { opacity: 0 }}>
                                            {ch}
                                        </span>
                                    ))}
                                </span>
                            ))}
                        </span>
                        {roleTail && <span style={{ color: "#c7e3ff" }}>{roleTail}</span>}
                    </span>
                    <span className="text-white/60 font-light">]</span>
                </p>

                <h1 className="hero-reveal opacity-0 hero-headline mt-5 md:mt-[1.1rem]">
                    <span className="block whitespace-nowrap">
                        <span className="hl font-extrabold">Design</span>{" "}
                        <span className="hl font-medium italic">with</span>{" "}
                        <span className="hl font-extrabold">clarity.</span>
                    </span>
                    <span className="block whitespace-nowrap">
                        <span className="hl font-medium">Build with</span>{" "}
                        <span className="hl font-extrabold">impact.</span>
                    </span>
                </h1>

                <p className="hero-reveal opacity-0 mt-5 md:mt-6 max-w-[22rem] sm:max-w-[34rem] md:max-w-[46rem] text-[0.8rem] sm:text-sm md:text-[1.15rem] text-white/85 font-normal tracking-[0.09em] leading-relaxed">
                    Turning complex ideas into intuitive, meaningful digital experiences — from concept to execution.
                </p>

                <span
                    className="hero-reveal opacity-0 mt-6 md:mt-8 block h-[3px] w-12 md:w-14"
                    style={{ background: LIME, boxShadow: `0 0 10px ${LIME}` }}
                    aria-hidden="true"
                />

                {/* Phones: two clear actions in place of the scroll arrow */}
                <div className="hero-reveal opacity-0 mt-7 flex gap-3 sm:hidden">
                    <button
                        type="button"
                        onClick={scrollDown}
                        className="pointer-events-auto rounded-full px-6 py-3 text-sm font-semibold text-black"
                        style={{ background: LIME, boxShadow: "0 0 18px rgba(200,255,61,0.35)" }}
                    >
                        View work
                    </button>
                    <a
                        href="mailto:saikiran123.madasu@gmail.com"
                        className="pointer-events-auto rounded-full border border-white/70 px-6 py-3 text-sm font-semibold text-white"
                    >
                        Contact
                    </a>
                </div>
            </div>

            <button
                type="button"
                onClick={scrollDown}
                aria-label="Scroll to the next section"
                className="hero-scroll opacity-0 absolute bottom-24 sm:bottom-8 md:bottom-[6.5vh] left-1/2 -translate-x-1/2 z-20 hidden sm:grid place-items-center w-12 h-12 md:w-[60px] md:h-[60px] rounded-full border-[1.5px] border-white/85 text-white hover:border-[#c8ff3d] hover:text-[#c8ff3d] hover:shadow-[0_0_18px_rgba(200,255,61,0.45)] transition-colors"
            >
                <span className="hero-scroll-arrow grid place-items-center">
                    <ArrowDown className="w-5 h-5 md:w-6 md:h-6" strokeWidth={1.5} />
                </span>
            </button>
        </section>
    );
}

export { HeroGeometric };
