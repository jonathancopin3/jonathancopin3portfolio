import { useRef, useState } from 'react';
import { responsive } from '../../lib/img';

type Img = { label: string; src: string };

/** Before/after comparator: drag with mouse or finger, or use the arrow keys */
export const Compare = ({ before, after }: { before: Img; after: Img }) => {
    const [pos, setPos] = useState(50);
    const ref = useRef<HTMLDivElement>(null);
    const dragging = useRef(false);

    const move = (clientX: number) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        setPos(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)));
    };

    const sizes = '(min-width: 1024px) 960px, 100vw';

    return (
        <div
            ref={ref}
            className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 select-none touch-pan-y cursor-ew-resize bg-white/[0.02]"
            onPointerDown={(e) => { dragging.current = true; e.currentTarget.setPointerCapture(e.pointerId); move(e.clientX); }}
            onPointerMove={(e) => { if (dragging.current) move(e.clientX); }}
            onPointerUp={() => { dragging.current = false; }}
            onPointerCancel={() => { dragging.current = false; }}
        >
            <img {...responsive(after.src, sizes)} alt={after.label} loading="lazy" decoding="async" draggable={false} className="absolute inset-0 w-full h-full object-cover" />
            <img
                {...responsive(before.src, sizes)}
                alt={before.label}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="absolute inset-0 w-full h-full object-cover"
                style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
            />

            <span className="absolute top-4 left-4 text-[10px] md:text-xs uppercase tracking-[0.2em] font-medium text-white/80 bg-black/40 backdrop-blur-md border border-white/10 rounded-full px-3 py-1">{before.label}</span>
            <span className="absolute top-4 right-4 text-[10px] md:text-xs uppercase tracking-[0.2em] font-medium text-white/80 bg-black/40 backdrop-blur-md border border-white/10 rounded-full px-3 py-1">{after.label}</span>

            <div className="absolute top-0 bottom-0 w-px bg-white pointer-events-none" style={{ left: `${pos}%` }}>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-black flex items-center justify-center shadow-xl">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
                    </svg>
                </div>
            </div>

            <input
                type="range"
                min={0}
                max={100}
                value={Math.round(pos)}
                onChange={(e) => setPos(Number(e.target.value))}
                aria-label={`Compare: ${before.label} and ${after.label}`}
                className="sr-only"
            />
        </div>
    );
};
