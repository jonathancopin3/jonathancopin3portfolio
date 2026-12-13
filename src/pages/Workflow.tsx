import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion, MotionConfig, useScroll } from 'framer-motion';
import { ArrowRight, Plus } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { StepIllustration, ToolIcon } from '../components/workflow/Illustrations';
import { Compare } from '../components/workflow/Compare';
import { responsive, hasImage } from '../lib/img';
import {
    WORKFLOW_HERO, WORKFLOW_STEPS, TOOL_CATEGORIES, TOOLS, WORKFLOW_PROOF, WORKFLOW_CTA,
    type StepId, type Tool, type WorkflowStep,
} from '../data/workflow';

// All texts and images of this page: src/data/workflow.ts

const EASE = [0.22, 1, 0.36, 1] as const;

const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 0.55, ease: EASE, delay },
});

const STEP_NUMBER: Record<StepId, string> = Object.fromEntries(WORKFLOW_STEPS.map((s) => [s.id, s.number])) as Record<StepId, string>;

/** True once the site's intro loader has gone (it covers the page on a first visit) */
const usePreloaderDone = () => {
    const [done, setDone] = useState(() => Boolean((window as Window & { __preloaderDone?: boolean }).__preloaderDone));
    useEffect(() => {
        if (done) return;
        const finish = () => setDone(true);
        window.addEventListener('preloader:done', finish);
        const failsafe = setTimeout(finish, 3500);
        return () => { window.removeEventListener('preloader:done', finish); clearTimeout(failsafe); };
    }, [done]);
    return done;
};

const SectionHeader = ({ label, title, text, center = true }: { label: string; title: string; text?: ReactNode; center?: boolean }) => (
    <motion.div {...reveal()} className={center ? 'text-center max-w-2xl mx-auto' : ''}>
        <span className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em]">{label}</span>
        <h2 className="mt-4 text-4xl md:text-5xl font-display font-semibold tracking-tight text-white">{title}</h2>
        {text && <p className="mt-6 text-lg text-gray-400 font-light leading-relaxed">{text}</p>}
    </motion.div>
);

// ------------------------------------------------------------------ HERO
const Hero = () => {
    const ready = usePreloaderDone();
    const h = WORKFLOW_HERO;
    return (
        <section className="relative min-h-[92svh] flex items-end overflow-hidden">
            <img
                {...responsive(h.background, '100vw')}
                alt=""
                fetchPriority="high"
                className="absolute inset-0 w-full h-full object-cover opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/30" />

            <div className="container mx-auto px-6 relative z-10 pt-40 pb-16 md:pb-24">
                <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    animate={ready ? { opacity: 1, y: 0 } : undefined}
                    transition={{ duration: 0.5, ease: EASE, delay: 0.1 }}
                    className="inline-block text-[10px] md:text-xs text-white/60 tracking-[0.2em] uppercase backdrop-blur-md bg-white/5 border border-white/10 rounded-full px-3.5 py-1 font-medium"
                >
                    {h.eyebrow}
                </motion.span>

                <h1 className="mt-6 text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-semibold tracking-tight leading-[0.95]">
                    {h.lines.map((l, i) => (
                        <span key={l} className="block overflow-hidden pb-1">
                            <motion.span
                                className="block"
                                initial={{ y: '105%', opacity: 0 }}
                                animate={ready ? { y: 0, opacity: 1 } : undefined}
                                transition={{ duration: 0.6, ease: EASE, delay: 0.2 + i * 0.1 }}
                            >
                                {l}
                            </motion.span>
                        </span>
                    ))}
                </h1>

                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={ready ? { opacity: 1, y: 0 } : undefined}
                    transition={{ duration: 0.55, ease: EASE, delay: 0.6 }}
                    className="mt-8 max-w-xl"
                >
                    <p className="text-xl md:text-2xl text-white font-light leading-snug">{h.intro}</p>
                    <p className="mt-4 text-base md:text-lg text-gray-400 font-light">{h.sub}</p>
                </motion.div>
            </div>

            <Link
                to={h.backgroundCredit.href}
                className="absolute bottom-3 right-6 z-10 hidden sm:block py-2 text-[10px] uppercase tracking-[0.2em] text-white/40 hover:text-white/80 transition-colors"
            >
                {h.backgroundCredit.label}
            </Link>
        </section>
    );
};

// ------------------------------------------------------------------ PROCESS
const ToolChip = ({ tool }: { tool: Tool }) => (
    <span className="inline-flex items-center gap-2 pl-1 pr-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300">
        <ToolIcon monogram={tool.monogram} size={22} />
        {tool.name}
    </span>
);

const StepRow = ({ step, index }: { step: WorkflowStep; index: number }) => {
    const tools = TOOLS.filter((t) => t.steps.includes(step.id));
    const flip = index % 2 === 1;
    return (
        <div className="relative grid md:grid-cols-2 gap-10 md:gap-24 items-center pl-12 md:pl-0">
            {/* node on the timeline */}
            <motion.span
                initial={{ scale: 0.4, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.4, ease: EASE }}
                className={`absolute left-[11px] md:left-1/2 top-1 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 w-[11px] h-[11px] rounded-full border ${step.highlight ? 'bg-white border-white shadow-[0_0_18px_rgba(255,255,255,0.6)]' : 'bg-black border-white/70'}`}
                aria-hidden="true"
            />

            <motion.div {...reveal()} className={flip ? 'md:order-2' : ''}>
                <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-white/40 tracking-[0.2em]">{step.number}</span>
                    {step.highlight && (
                        <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-black bg-white rounded-full px-2.5 py-0.5">Core step</span>
                    )}
                </div>
                <h3 className="mt-3 text-3xl md:text-4xl font-display font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-4 text-lg text-gray-400 font-light leading-relaxed max-w-md">{step.text}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                    {tools.map((t) => <ToolChip key={t.id} tool={t} />)}
                </div>
            </motion.div>

            <motion.div {...reveal(0.1)} className={`flex ${flip ? 'md:order-1 md:justify-end' : 'md:justify-start'}`}>
                <div
                    className={`relative w-full max-w-[360px] md:max-w-[420px] aspect-square rounded-3xl border overflow-hidden ${step.highlight ? 'border-white/30 bg-white/[0.05]' : 'border-white/10 bg-white/[0.02]'}`}
                >
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.06),transparent_65%)]" />
                    <div className="absolute inset-0 p-6">
                        <StepIllustration step={step.id} />
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

const Process = () => {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
    return (
        <section id="process" className="py-24 md:py-32">
            <div className="container mx-auto px-6">
                <SectionHeader
                    label="The process"
                    title="Four steps."
                    text="From a 3D base to a final, natural image. The client's product stays exactly as it is."
                />
                <div ref={ref} className="relative mt-16 md:mt-24">
                    <div className="absolute left-[11px] md:left-1/2 top-0 bottom-0 w-px bg-white/10" aria-hidden="true" />
                    <motion.div
                        style={{ scaleY: scrollYProgress }}
                        className="absolute left-[11px] md:left-1/2 top-0 bottom-0 w-px bg-white/70 origin-top"
                        aria-hidden="true"
                    />
                    <div className="space-y-20 md:space-y-28">
                        {WORKFLOW_STEPS.map((s, i) => <StepRow key={s.id} step={s} index={i} />)}
                    </div>
                </div>
            </div>
        </section>
    );
};

// ------------------------------------------------------------------ TOOLS
const ToolCard = ({ tool, activeStep, open, onToggle }: { tool: Tool; activeStep: StepId | null; open: boolean; onToggle: () => void }) => {
    const [hover, setHover] = useState(false);
    const expanded = open || hover;
    const used = activeStep !== null && tool.steps.includes(activeStep);
    const dim = activeStep !== null && !used;
    const example = tool.example && hasImage(tool.example) ? tool.example : null;

    return (
        <button
            type="button"
            aria-expanded={expanded}
            onClick={onToggle}
            onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHover(true); }}
            onPointerLeave={(e) => { if (e.pointerType === 'mouse') setHover(false); }}
            className={`group relative w-full text-left rounded-2xl border p-5 touch-manipulation transition-[opacity,scale,border-color,background-color] duration-500 ease-out ${dim ? 'opacity-25 scale-[0.98]' : 'opacity-100'} ${used || expanded ? 'border-white/35 bg-white/[0.06]' : 'border-white/10 bg-white/[0.03]'}`}
        >
            <div className="flex items-start gap-4">
                <ToolIcon monogram={tool.monogram} size={40} />
                <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap pr-6">
                        <span className="font-medium text-white">{tool.name}</span>
                        {tool.core && <span className="text-[9px] uppercase tracking-[0.2em] font-semibold text-black bg-white rounded-full px-2 py-0.5">Core</span>}
                    </div>
                    {/* both texts share one cell: the card never changes size, the text cross-fades */}
                    <div className="grid mt-1.5">
                        <p className={`[grid-area:1/1] text-sm text-gray-400 leading-relaxed transition-[opacity,translate] duration-300 ease-out ${expanded ? 'opacity-0 -translate-y-1' : 'opacity-100'}`}>
                            {tool.role}
                        </p>
                        <p className={`[grid-area:1/1] text-sm text-gray-200 leading-relaxed transition-[opacity,translate] duration-300 ease-out ${expanded ? 'opacity-100' : 'opacity-0 translate-y-1'}`}>
                            {tool.detail}
                        </p>
                    </div>
                    {example && (
                        <img
                            {...responsive(example, '320px')}
                            alt={`${tool.name} example`}
                            loading="lazy"
                            className={`mt-3 w-full aspect-video object-cover rounded-lg transition-opacity duration-300 ${expanded ? 'opacity-100' : 'opacity-0'}`}
                        />
                    )}
                    {tool.steps.length > 0 && (
                        <div className="mt-3 flex gap-1.5">
                            {tool.steps.map((s) => (
                                <span key={s} className={`font-mono text-[10px] px-1.5 py-0.5 rounded border transition-colors duration-300 ${s === activeStep ? 'border-white text-white' : 'border-white/15 text-white/40'}`}>
                                    {STEP_NUMBER[s]}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>
            <Plus
                size={16}
                className={`absolute top-5 right-5 text-white/40 transition-[rotate,color] duration-300 ease-out ${expanded ? 'rotate-45 text-white/80' : ''}`}
                aria-hidden="true"
            />
        </button>
    );
};

const Tools = () => {
    const [activeStep, setActiveStep] = useState<StepId | null>(null);
    const [openId, setOpenId] = useState<string | null>(null);
    const pointer = useRef<string>('mouse');

    const pick = (id: StepId) =>
        setActiveStep((prev) => (pointer.current === 'mouse' ? id : prev === id ? null : id));

    const usedCount = activeStep ? TOOLS.filter((t) => t.steps.includes(activeStep)).length : TOOLS.length;

    return (
        <section id="tools" className="py-24 md:py-32 border-t border-white/5">
            <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-x-20 gap-y-10">
                {/* left column: sticky on desktop; on mobile only the step bar sticks */}
                <div className="max-lg:contents lg:sticky lg:top-28 lg:self-start">
                    <SectionHeader
                        center={false}
                        label="The toolkit"
                        title="Tools."
                        text="Pick a step to light up the tools used at that stage. Open a card to see what it does."
                    />
                    <div className="max-lg:sticky max-lg:top-[65px] md:max-lg:top-[47px] max-lg:z-20 max-lg:-mx-6 max-lg:px-6 max-lg:py-3 max-lg:bg-black/85 max-lg:backdrop-blur-xl lg:mt-10">
                        <div
                            role="group"
                            aria-label="Highlight the tools of a step"
                            className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                        >
                            {WORKFLOW_STEPS.map((s) => (
                                <button
                                    key={s.id}
                                    type="button"
                                    aria-pressed={activeStep === s.id}
                                    onPointerDown={(e) => { pointer.current = e.pointerType; }}
                                    onPointerEnter={(e) => { if (e.pointerType === 'mouse') setActiveStep(s.id); }}
                                    onClick={() => pick(s.id)}
                                    className={`shrink-0 flex items-center gap-3 px-4 py-2.5 rounded-full text-sm font-medium whitespace-nowrap touch-manipulation transition-colors duration-300 lg:w-full ${activeStep === s.id ? 'bg-white text-black' : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'}`}
                                >
                                    <span className="font-mono text-[11px] opacity-60">{s.number}</span>
                                    {s.title}
                                </button>
                            ))}
                            <button
                                type="button"
                                aria-pressed={activeStep === null}
                                onClick={() => setActiveStep(null)}
                                className={`shrink-0 px-4 py-2.5 rounded-full text-sm font-medium whitespace-nowrap touch-manipulation transition-colors duration-300 lg:w-full lg:text-left ${activeStep === null ? 'text-white' : 'text-gray-500 hover:text-white'}`}
                            >
                                All tools
                            </button>
                        </div>
                        <p className="hidden lg:block mt-6 font-mono text-xs text-white/40" aria-live="polite">
                            {`${usedCount} tool${usedCount === 1 ? "" : "s"}`}{activeStep ? ` at step ${STEP_NUMBER[activeStep]}` : ""}
                        </p>
                    </div>
                </div>

                <div className="space-y-12">
                    {TOOL_CATEGORIES.map((cat) => {
                        const tools = TOOLS.filter((t) => t.category === cat.id);
                        if (!tools.length) return null;
                        return (
                            <motion.div key={cat.id} {...reveal()}>
                                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-5 border-b border-white/10 pb-2">{cat.label}</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                                    {tools.map((t) => (
                                        <ToolCard
                                            key={t.id}
                                            tool={t}
                                            activeStep={activeStep}
                                            open={openId === t.id}
                                            onToggle={() => setOpenId((prev) => (prev === t.id ? null : t.id))}
                                        />
                                    ))}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

// ------------------------------------------------------------------ PROOF
const Placeholder = ({ label, src }: { label: string; src: string }) => (
    <div className="aspect-video rounded-2xl border border-dashed border-white/20 bg-white/[0.02] flex flex-col items-center justify-center gap-2 text-center px-4">
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">{label}</span>
        <span className="font-mono text-[10px] text-white/40 break-all">public{src}</span>
        <span className="text-[10px] text-white/30">placeholder, shown on localhost only</span>
    </div>
);

const Proof = () => {
    const p = WORKFLOW_PROOF;
    const baReady = hasImage(p.beforeAfter.before.src) && hasImage(p.beforeAfter.after.src);
    const bdReady = p.breakdown.every((b) => hasImage(b.src));
    const preview = import.meta.env.DEV;
    // On the live site the section only appears once its real images exist
    if (!baReady && !bdReady && !preview) return null;

    return (
        <section id="breakdown" className="py-24 md:py-32 border-t border-white/5">
            <div className="container mx-auto px-6 max-w-5xl">
                <SectionHeader label="Proof" title={p.title} text={p.caption} />

                {(baReady || preview) && (
                    <motion.div {...reveal()} className="mt-14">
                        {baReady
                            ? <Compare before={p.beforeAfter.before} after={p.beforeAfter.after} />
                            : <Placeholder label={`${p.beforeAfter.before.label} → ${p.beforeAfter.after.label}`} src={p.beforeAfter.before.src} />}
                    </motion.div>
                )}

                {(bdReady || preview) && (
                    <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
                        {p.breakdown.map((b, i) => (
                            <motion.figure key={b.label} {...reveal(i * 0.08)}>
                                {hasImage(b.src)
                                    ? <img {...responsive(b.src, '(min-width: 768px) 25vw, 50vw')} alt={b.label} loading="lazy" decoding="async" className="aspect-video w-full object-cover rounded-2xl border border-white/10" />
                                    : <Placeholder label={b.label} src={b.src} />}
                                <figcaption className="mt-3 flex gap-2 text-xs text-gray-400">
                                    <span className="font-mono text-white/40">0{i + 1}</span>{b.label}
                                </figcaption>
                            </motion.figure>
                        ))}
                    </div>
                )}

                <motion.div {...reveal()} className="mt-10 text-center">
                    <Link to={p.project.href} className="inline-block py-3 text-[11px] md:text-xs uppercase tracking-[0.2em] text-white/50 hover:text-white transition-colors">
                        {p.project.label}
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

// ------------------------------------------------------------------ END
const EndCta = () => (
    <section className="py-24 md:py-32 border-t border-white/5">
        <motion.div {...reveal()} className="container mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-display font-semibold tracking-tight">{WORKFLOW_CTA.title}</h2>
            <p className="mt-6 text-lg text-gray-400 font-light">{WORKFLOW_CTA.text}</p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
                <Link
                    to="/"
                    state={{ scrollTo: 'projects' }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black text-sm font-medium hover:bg-white/90 transition-colors"
                >
                    View projects <ArrowRight size={16} />
                </Link>
                <Link
                    to="/"
                    state={{ scrollTo: 'contact' }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white text-sm font-medium hover:bg-white/10 transition-colors"
                >
                    Get in touch
                </Link>
            </div>
        </motion.div>
    </section>
);

export const Workflow = () => {
    useEffect(() => {
        const previous = document.title;
        document.title = 'Workflow | Copine Jonathan';
        return () => { document.title = previous; };
    }, []);

    return (
        <MotionConfig reducedMotion="user">
            <div className="bg-black text-white min-h-screen">
                <Navbar />
                <Hero />
                <Process />
                <Tools />
                <Proof />
                <EndCta />
                <Footer />
            </div>
        </MotionConfig>
    );
};
