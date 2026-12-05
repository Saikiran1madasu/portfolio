import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, MessageCircle, Mail, Send, Linkedin, X, ExternalLink, Link2, Check, Download, ArrowUpRight } from "lucide-react";

// The resume lives on the resume site; "?resume=designed" opens a clean view of just
// that resume (no app buttons or tabs), which is what recruiters should see.
const RESUME_SITE = "https://saikiran1madasu.github.io/uiux-resume/";
const resumes = [
    {
        id: "designed",
        label: "Designed resume",
        link: `${RESUME_SITE}?resume=designed`,
        // The orange designed PDF ships with the portfolio itself (public/)
        pdf: `${import.meta.env.BASE_URL}Madasu_Sai_Kiran_UX_UI_Designer_Resume.pdf`,
    },
];

function ResumeRow({ resume }: { resume: (typeof resumes)[number] }) {
    const [copied, setCopied] = useState(false);
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(resume.link);
            setCopied(true);
        } catch {
            window.prompt("Copy this link:", resume.link);
        }
        setTimeout(() => setCopied(false), 1800);
    };
    const action = "inline-flex items-center gap-1 rounded-full border border-white/15 px-2.5 py-1 text-[11px] text-white/80 hover:border-neon/60 hover:text-white transition-colors";
    return (
        <div className="flex items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-white/[0.04] transition-colors">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-neon/30 bg-neon/10 text-neon">
                <FileText className="size-4" />
            </span>
            <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-white">{resume.label}</p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                    <a href={resume.link} target="_blank" rel="noopener noreferrer" className={action}>
                        <ExternalLink className="size-3" /> Open
                    </a>
                    <a href={resume.pdf} target="_blank" rel="noopener noreferrer" className={action}>
                        <Download className="size-3" /> PDF
                    </a>
                    <button type="button" onClick={copy} className={`${action} cursor-pointer ${copied ? "border-neon/60 text-neon" : ""}`}>
                        {copied ? <Check className="size-3" /> : <Link2 className="size-3" />}
                        {copied ? "Copied!" : "Copy link"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function FloatingDock() {
    const [isContactOpen, setIsContactOpen] = useState(false);
    const [isResumeOpen, setIsResumeOpen] = useState(false);

    const contactOptions = [
        {
            icon: <Mail className="size-4" />,
            tile: "border-red-400/30 bg-red-500/10 text-red-400",
            label: "Email",
            link: "mailto:saikiran123.madasu@gmail.com",
        },
        {
            icon: <Linkedin className="size-4" />,
            tile: "border-blue-500/30 bg-blue-600/10 text-blue-500",
            label: "LinkedIn",
            link: "https://www.linkedin.com/in/madasusaikiran",
        },
        {
            icon: <Send className="size-4" />,
            tile: "border-sky-400/30 bg-sky-500/10 text-sky-400",
            label: "Telegram",
            link: "https://t.me/saikiran1madasu",
        },
    ];

    const handleResumeClick = () => {
        setIsContactOpen(false);
        setIsResumeOpen((open) => !open);
    };

    return (
        <div className="fixed bottom-4 right-4 md:bottom-8 md:right-6 z-50 flex flex-col items-end gap-4">

            {/* Resume menu (Raise Up) */}
            <AnimatePresence>
                {isResumeOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="mb-2 w-[310px] rounded-2xl border border-white/15 bg-neutral-900/95 p-1.5 shadow-2xl backdrop-blur-xl"
                    >
                        <div className="flex items-center justify-between px-3 pt-1.5 pb-1">
                            <span className="text-[10px] uppercase tracking-[0.25em] text-neon/80">Resume</span>
                            <button type="button" onClick={() => setIsResumeOpen(false)} aria-label="Close" className="text-white/40 hover:text-white cursor-pointer">
                                <X className="size-3.5" />
                            </button>
                        </div>
                        {resumes.map((r) => <ResumeRow key={r.id} resume={r} />)}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Contact menu (Raise Up): same card as the Resume menu */}
            <AnimatePresence>
                {isContactOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="mb-2 w-[310px] rounded-2xl border border-white/15 bg-neutral-900/95 p-1.5 shadow-2xl backdrop-blur-xl"
                    >
                        <div className="flex items-center justify-between px-3 pt-1.5 pb-1">
                            <span className="text-[10px] uppercase tracking-[0.25em] text-neon/80">Contact</span>
                            <button type="button" onClick={() => setIsContactOpen(false)} aria-label="Close" className="text-white/40 hover:text-white cursor-pointer">
                                <X className="size-3.5" />
                            </button>
                        </div>
                        {contactOptions.map((option) => (
                            <a
                                key={option.label}
                                href={option.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-white/[0.04] transition-colors"
                            >
                                <span className={`flex size-9 shrink-0 items-center justify-center rounded-lg border transition-transform group-hover:scale-105 ${option.tile}`}>
                                    {option.icon}
                                </span>
                                <span className="flex-1 text-sm font-medium text-white">{option.label}</span>
                                <ArrowUpRight className="size-4 shrink-0 text-white/30 group-hover:text-neon transition-colors" />
                            </a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main Dock */}
            <div className="flex items-center gap-2 p-1 md:gap-3 md:p-2 rounded-full bg-gradient-to-b from-zinc-700/20 via-zinc-900/90 to-zinc-950 border border-white/10 border-t-white/20 backdrop-blur-xl shadow-[0_20px_40px_-12px_rgba(0,0,0,1),inset_0_1px_0_rgba(255,255,255,0.2)] ring-1 ring-white/5">

                {/* Resume Button */}
                <button
                    onClick={handleResumeClick}
                    className="flex flex-col items-center justify-center gap-0.5 p-1.5 md:p-2 rounded-full hover:bg-white/5 transition-all group relative overflow-hidden min-w-[44px] md:min-w-[50px]"
                    title="Resume"
                    aria-expanded={isResumeOpen}
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-neon/10 to-neon-blue/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <FileText className="size-4 md:size-5 text-white/90 group-hover:text-neon-blue transition-colors" fill="currentColor" fillOpacity={0.2} />
                    <span className="text-[9px] font-medium text-white/80 group-hover:text-white transition-colors">Resume</span>
                </button>

                {/* Divider */}
                <div className="w-px h-6 bg-white/10" />

                {/* Contact Toggle */}
                <button
                    onMouseEnter={() => { setIsResumeOpen(false); setIsContactOpen(true); }}
                    onClick={() => { setIsResumeOpen(false); setIsContactOpen(!isContactOpen); }}
                    className={`flex flex-col items-center justify-center gap-0.5 p-1.5 md:p-2 rounded-full transition-all group relative overflow-hidden min-w-[44px] md:min-w-[50px] ${isContactOpen ? 'bg-white/10' : 'hover:bg-white/5'}`}
                    title="Contact"
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-neon/10 to-neon-blue/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {isContactOpen ? (
                        <X className="size-4 md:size-5 text-white/90 group-hover:text-red-300 transition-colors" />
                    ) : (
                        <MessageCircle className="size-4 md:size-5 text-white/90 group-hover:text-neon transition-colors" fill="currentColor" fillOpacity={0.2} />
                    )}
                    <span className="text-[9px] font-medium text-white/80 group-hover:text-white transition-colors">Contact</span>

                    {/* Hover Bridge (Invisible area to prevent menu closing when moving mouse up) */}
                    {isContactOpen && (
                        <div
                            className="absolute bottom-full left-0 w-[300%] h-20 -translate-x-1/3"
                            onMouseEnter={() => setIsContactOpen(true)}
                            onMouseLeave={() => setIsContactOpen(false)}
                        />
                    )}
                </button>

            </div>
        </div>
    );
}
