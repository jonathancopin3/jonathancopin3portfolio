import { useCallback, useEffect, useRef, useState } from 'react';
import { MoreHorizontal, X, Heart, Send, ChevronLeft, ChevronRight } from 'lucide-react';
import type { ProjectStory } from '../../types';
import { responsive, opt } from '../../lib/img';

const VerifiedBadge = () => (
    <svg viewBox="0 0 24 24" className="w-[14px] h-[14px] shrink-0" aria-label="Verified">
        <path
            fill="#fff"
            d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"
        />
        <path d="m9 12 2 2 4-4" fill="none" stroke="#000" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

/**
 * Instagram-style story viewer: the client's real story frames, shown uncropped (9:16),
 * with live progress bars, auto-advance, tap left/right and press-and-hold to pause.
 */
export const InstagramStory = ({ story }: { story: ProjectStory }) => {
    const { frames, account, avatar, verified, timeAgo = '5h' } = story;
    const duration = story.duration ?? 6000;

    const [index, setIndex] = useState(0);
    const [held, setHeld] = useState(false);
    const [onScreen, setOnScreen] = useState(false);
    const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    const rootRef = useRef<HTMLDivElement>(null);
    const holdTimer = useRef<number | undefined>(undefined);
    const wasHold = useRef(false);

    // Only play while the viewer is actually visible
    useEffect(() => {
        const el = rootRef.current;
        if (!el) return;
        const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.4 });
        io.observe(el);
        return () => io.disconnect();
    }, []);

    useEffect(() => () => window.clearTimeout(holdTimer.current), []);

    const next = useCallback(() => setIndex(i => (i + 1) % frames.length), [frames.length]);
    const prev = useCallback(() => setIndex(i => (i - 1 + frames.length) % frames.length), [frames.length]);

    const paused = held || !onScreen;

    const press = () => {
        wasHold.current = false;
        window.clearTimeout(holdTimer.current);
        holdTimer.current = window.setTimeout(() => { wasHold.current = true; setHeld(true); }, 220);
    };
    const release = () => {
        window.clearTimeout(holdTimer.current);
        setHeld(false);
    };
    const tap = (dir: -1 | 1) => () => {
        if (wasHold.current) { wasHold.current = false; return; }
        if (dir < 0) prev(); else next();
    };
    const zoneEvents = {
        onPointerDown: press,
        onPointerUp: release,
        onPointerLeave: release,
        onPointerCancel: release,
        onContextMenu: (e: React.MouseEvent) => e.preventDefault(),
    };

    return (
        <div ref={rootRef} className="relative flex items-center justify-center py-6 select-none">
            {/* Ambient glow taken from the current frame */}
            <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
                {frames.map((src, i) => (
                    <img
                        key={src}
                        src={opt(src, 640)}
                        alt=""
                        loading="lazy"
                        className="absolute left-1/2 top-1/2 w-[80%] h-[80%] -translate-x-1/2 -translate-y-1/2 object-cover blur-[70px] transition-opacity duration-700"
                        style={{ opacity: i === index ? 0.55 : 0 }}
                    />
                ))}
            </div>

            {/* Previous / next (desktop) */}
            <button
                type="button"
                onClick={prev}
                aria-label="Previous story"
                className="hidden md:flex absolute left-0 lg:-left-4 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 items-center justify-center text-white transition-colors"
            >
                <ChevronLeft size={20} />
            </button>
            <button
                type="button"
                onClick={next}
                aria-label="Next story"
                className="hidden md:flex absolute right-0 lg:-right-4 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 items-center justify-center text-white transition-colors"
            >
                <ChevronRight size={20} />
            </button>

            {/* Phone */}
            <div
                className="relative w-[min(76vw,330px)] rounded-[46px] bg-black p-[9px] ring-1 ring-white/15 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.95)]"
                role="region"
                aria-roledescription="Instagram story"
                aria-label={`Instagram story by @${account}, ${index + 1} of ${frames.length}`}
            >
                <div className="relative rounded-[37px] overflow-hidden bg-black">
                    {/* Status bar */}
                    <div className="flex items-center justify-between px-6 pt-2.5 pb-2 text-white text-[12px] font-semibold" aria-hidden="true">
                        <span>9:41</span>
                        <span className="w-20 h-[22px] rounded-full bg-[#111] border border-white/5" />
                        <span className="flex items-center gap-1">
                            <span className="flex items-end gap-[2px] h-[10px]">
                                {[4, 6, 8, 10].map(h => <span key={h} className="w-[3px] rounded-[1px] bg-white" style={{ height: h }} />)}
                            </span>
                            <span className="ml-1 w-[22px] h-[11px] rounded-[3px] border border-white/60 p-[1.5px]">
                                <span className="block h-full w-[75%] rounded-[1.5px] bg-white" />
                            </span>
                        </span>
                    </div>

                    {/* Story media: frames are exactly 9:16, nothing is cropped */}
                    <div className="relative aspect-[9/16] rounded-[12px] overflow-hidden bg-neutral-900">
                        {frames.map((src, i) => (
                            <img
                                key={src}
                                {...responsive(src, '(min-width: 768px) 320px, 76vw')}
                                alt={`@${account} Instagram story, frame ${i + 1}`}
                                loading="lazy"
                                decoding="async"
                                draggable={false}
                                className="absolute inset-0 w-full h-full object-cover transition-opacity duration-200"
                                style={{ opacity: i === index ? 1 : 0 }}
                            />
                        ))}

                        {/* Instagram header, redrawn live */}
                        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/50 to-transparent pointer-events-none" />
                        <div className="absolute inset-x-0 top-0 px-2 pt-2 pointer-events-none">
                            <div className="flex gap-[3px]">
                                {frames.map((src, i) => (
                                    <div key={src} className="h-[2px] flex-1 rounded-full bg-white/35 overflow-hidden">
                                        {i === index ? (
                                            <div
                                                key={`${index}-${reduced}`}
                                                className="h-full bg-white origin-left"
                                                style={reduced ? undefined : {
                                                    animation: `story-progress ${duration}ms linear forwards`,
                                                    animationPlayState: paused ? 'paused' : 'running',
                                                    transform: 'scaleX(0)',
                                                }}
                                                onAnimationEnd={next}
                                            />
                                        ) : (
                                            <div className="h-full bg-white" style={{ transform: `scaleX(${i < index ? 1 : 0})`, transformOrigin: 'left' }} />
                                        )}
                                    </div>
                                ))}
                            </div>
                            <div className="mt-2.5 flex items-center gap-2 px-1 text-white">
                                <img src={opt(avatar)} alt="" className="w-8 h-8 rounded-full object-cover bg-white" />
                                <span className="text-[13px] font-semibold leading-none">{account}</span>
                                {verified && <VerifiedBadge />}
                                <span className="text-[13px] text-white/70 leading-none">{timeAgo}</span>
                                <span className="ml-auto flex items-center gap-3" aria-hidden="true">
                                    <MoreHorizontal size={20} />
                                    <X size={24} strokeWidth={1.75} />
                                </span>
                            </div>
                        </div>

                        {/* Tap zones: left third = previous, rest = next; press and hold = pause */}
                        <button type="button" aria-label="Previous story" className="absolute inset-y-0 left-0 w-1/3 cursor-w-resize outline-none" {...zoneEvents} onClick={tap(-1)} />
                        <button type="button" aria-label="Next story" className="absolute inset-y-0 right-0 w-2/3 cursor-e-resize outline-none" {...zoneEvents} onClick={tap(1)} />

                        {held && (
                            <div className="absolute inset-x-0 bottom-3 flex justify-center pointer-events-none">
                                <span className="px-3 py-1 rounded-full bg-black/50 text-white/90 text-[11px] font-medium backdrop-blur-sm">Paused</span>
                            </div>
                        )}
                    </div>

                    {/* Reply bar (decorative) */}
                    <div className="flex items-center gap-3 px-3 pt-3 pb-4 text-white" aria-hidden="true">
                        <div className="flex-1 h-10 rounded-full border border-white/45 px-4 flex items-center text-[13px] text-white/85">
                            Send message
                        </div>
                        <Heart size={24} strokeWidth={1.75} />
                        <Send size={22} strokeWidth={1.75} />
                    </div>
                </div>
            </div>
        </div>
    );
};
