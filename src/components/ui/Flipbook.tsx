import React, { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Maximize2, X, Play, Pause } from 'lucide-react';
import { opt } from '../../lib/img';

interface FlipbookProps {
    title: string;
    images: string[];
    aspectRatio?: 'A4' | 'square' | string;
}

// ─────────────────────────────────────────────
// FULLSCREEN PORTAL OVERLAY for FLYER (2 images)
// ─────────────────────────────────────────────
const FlyerFullscreenPortal: React.FC<{
    title: string;
    images: string[];
    onClose: () => void;
}> = ({ title, images, onClose }) => {
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKey);
        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', handleKey);
        };
    }, [onClose]);

    const overlay = (
        <div
            style={{
                position: 'fixed',
                inset: 0,
                zIndex: 99999,
                background: '#000',
                width: '100vw',
                height: '100vh',
                overflow: 'hidden',
                cursor: 'default',
            }}
        >
            {/* ── IMAGES: fill entire viewport, no gap ── */}
            <div style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
            }}>
                {/* Recto */}
                <div style={{
                    flex: 1,
                    background: '#111',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                }}>
                    <img
                        src={opt(images[0], 1920)}
                        alt="Recto"
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'contain',
                            display: 'block',
                        }}
                    />
                </div>

                {/* Verso */}
                <div style={{
                    flex: 1,
                    background: '#111',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                }}>
                    <img
                        src={opt(images[1], 1920)}
                        alt="Verso"
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'contain',
                            display: 'block',
                        }}
                    />
                </div>
            </div>

            {/* ── OVERLAY: top-left info pill ── */}
            <div style={{
                position: 'absolute',
                top: '18px',
                left: '18px',
                background: 'rgba(0,0,0,0.6)',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '999px',
                padding: '6px 14px',
                color: 'rgba(255,255,255,0.75)',
                fontSize: '12px',
                fontFamily: 'monospace',
                pointerEvents: 'none',
                userSelect: 'none',
                zIndex: 20,
            }}>
                {title} · Recto (gauche) / Verso (droite) · Échap pour fermer
            </div>

            {/* ── OVERLAY: top-right close button ── */}
            <button
                onClick={onClose}
                title="Fermer (Échap)"
                style={{
                    position: 'absolute',
                    top: '14px',
                    right: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    border: '1px solid rgba(255,255,255,0.18)',
                    background: 'rgba(0,0,0,0.6)',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                    color: 'white',
                    cursor: 'pointer',
                    zIndex: 20,
                }}
            >
                <X size={20} />
            </button>
        </div>
    );


    return createPortal(overlay, document.body);
};

// ─────────────────────────────────────────────
// FULLSCREEN PORTAL OVERLAY for ARTBOOK (N images)
// ─────────────────────────────────────────────
// FULLSCREEN PORTAL OVERLAY for ARTBOOK (N images)
// ─────────────────────────────────────────────
const useIsMobile = () => {
    const [isMobile, setIsMobile] = useState(false);
    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768 && window.innerHeight > window.innerWidth);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);
    return isMobile;
};

const ArtbookFullscreenPortal: React.FC<{
    title: string;
    pages: string[];
    currentIndex: number;
    totalItems: number;
    isMobile: boolean;
    onClose: () => void;
    onNext: () => void;
    onPrev: () => void;
    onSetIndex: (n: number) => void;
    isFlipping: 'next' | 'prev' | null;
}> = ({ title, pages, currentIndex, totalItems, isMobile, onClose, onNext, onPrev, onSetIndex, isFlipping }) => {
    const touchStartX = useRef<number>(0);
    
    const leftPageIndex = currentIndex * 2;
    const rightPageIndex = currentIndex * 2 + 1;
    const mobilePageIndex = currentIndex;

    useEffect(() => {
        document.body.style.overflow = 'hidden';
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowRight') onNext();
            if (e.key === 'ArrowLeft') onPrev();
        };
        window.addEventListener('keydown', handleKey);
        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', handleKey);
        };
    }, [onClose, onNext, onPrev]);

    const pageLabel = isMobile
        ? (currentIndex === 0 ? 'Couverture' : currentIndex === totalItems - 1 ? 'Quatrième de couverture' : `Page ${currentIndex}`)
        : (currentIndex === 0 ? 'Couverture' : currentIndex === totalItems - 1 ? 'Quatrième de couverture' : `Pages ${leftPageIndex} – ${rightPageIndex}`);

    // Shared style for overlaid icon buttons
    const iconBtn = (disabled: boolean): React.CSSProperties => ({
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '52px',
        height: '52px',
        borderRadius: '50%',
        border: '1px solid rgba(255,255,255,0.18)',
        background: 'rgba(0,0,0,0.6)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        color: disabled ? 'rgba(255,255,255,0.2)' : 'white',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.3 : 1,
        transition: 'opacity 0.2s, background 0.2s',
        position: 'absolute',
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 20,
    });

    const overlay = (
        <div
            style={{
                position: 'fixed',
                inset: 0,
                zIndex: 99999,
                background: '#000',
                width: '100vw',
                height: '100vh',
                overflow: 'hidden',
                cursor: 'default',
            }}
            onTouchStart={(e) => {
                touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
                const swipeDistance = e.changedTouches[0].clientX - touchStartX.current;
                if (Math.abs(swipeDistance) > 50) {
                    if (swipeDistance < -50) onNext();
                    else onPrev();
                }
            }}
        >
            {/* ── BOOK: fills entire viewport, NO padding, pages glued ── */}
            <div style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                gap: 0,
            }}>
                {isMobile ? (
                    <div style={{
                        flex: 1,
                        background: '#111',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        overflow: 'hidden',
                        position: 'relative',
                    }}>
                        {pages[mobilePageIndex] ? (
                            <img
                                key={`m-${mobilePageIndex}`}
                                src={opt(pages[mobilePageIndex], 1920)}
                                alt={`Page ${mobilePageIndex}`}
                                style={{
                                    maxWidth: '100%',
                                    maxHeight: '100%',
                                    objectFit: 'contain',
                                    display: 'block',
                                }}
                            />
                        ) : (
                            <div style={{
                                color: 'rgba(255,255,255,0.05)',
                                fontSize: '13px',
                                fontFamily: 'monospace',
                                userSelect: 'none',
                            }}>
                                Jonathan Copine
                            </div>
                        )}
                    </div>
                ) : (
                    <>
                        {/* Left page */}
                        <div style={{
                            flex: 1,
                            background: '#111',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'flex-end',
                            overflow: 'hidden',
                            position: 'relative',
                        }}>
                            {pages[leftPageIndex] ? (
                                <img
                                    key={`fl-${leftPageIndex}`}
                                    src={opt(pages[leftPageIndex], 1920)}
                                    alt={`Page ${leftPageIndex}`}
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'contain',
                                        objectPosition: 'right center',
                                        display: 'block',
                                    }}
                                />
                            ) : (
                                <div style={{
                                    color: 'rgba(255,255,255,0.05)',
                                    fontSize: '13px',
                                    fontFamily: 'monospace',
                                    userSelect: 'none',
                                }}>
                                    Jonathan Copine
                                </div>
                            )}
                        </div>

                        {/* Right page */}
                        <div style={{
                            flex: 1,
                            background: '#111',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'flex-start',
                            overflow: 'hidden',
                            position: 'relative',
                        }}>
                            {pages[rightPageIndex] ? (
                                <img
                                    key={`fr-${rightPageIndex}`}
                                    src={opt(pages[rightPageIndex], 1920)}
                                    alt={`Page ${rightPageIndex}`}
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'contain',
                                        objectPosition: 'left center',
                                        display: 'block',
                                    }}
                                />
                            ) : (
                                <div style={{
                                    color: 'rgba(255,255,255,0.05)',
                                    fontSize: '13px',
                                    fontFamily: 'monospace',
                                    userSelect: 'none',
                                }}>
                                    Jonathan Copine
                                </div>
                            )}
                        </div>
                    </>
                )}
            </div>

            {/* ── OVERLAY: top-left info pill ── */}
            <div style={{
                position: 'absolute',
                top: '18px',
                left: '18px',
                background: 'rgba(0,0,0,0.6)',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '999px',
                padding: '6px 14px',
                color: 'rgba(255,255,255,0.75)',
                fontSize: '12px',
                fontFamily: 'monospace',
                pointerEvents: 'none',
                userSelect: 'none',
                zIndex: 20,
            }}>
                {title} · {pageLabel} · ← → pour naviguer · Échap pour fermer
            </div>

            {/* ── OVERLAY: top-right close button ── */}
            <button
                onClick={onClose}
                title="Fermer (Échap)"
                style={{
                    position: 'absolute',
                    top: '14px',
                    right: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    border: '1px solid rgba(255,255,255,0.18)',
                    background: 'rgba(0,0,0,0.6)',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                    color: 'white',
                    cursor: 'pointer',
                    zIndex: 20,
                }}
            >
                <X size={20} />
            </button>

            {/* ── OVERLAY: left arrow (vertically centered, absolute) ── */}
            <button
                onClick={onPrev}
                disabled={currentIndex === 0 || isFlipping !== null}
                title="Page précédente (←)"
                style={{
                    ...iconBtn(currentIndex === 0 || isFlipping !== null),
                    left: '14px',
                }}
            >
                <ChevronLeft size={28} />
            </button>

            {/* ── OVERLAY: right arrow (vertically centered, absolute) ── */}
            <button
                onClick={onNext}
                disabled={currentIndex === totalItems - 1 || isFlipping !== null}
                title="Page suivante (→)"
                style={{
                    ...iconBtn(currentIndex === totalItems - 1 || isFlipping !== null),
                    right: '14px',
                }}
            >
                <ChevronRight size={28} />
            </button>

            {/* ── OVERLAY: bottom progress bar ── */}
            <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                padding: '20px 80px 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 100%)',
                zIndex: 20,
                pointerEvents: 'none',
            }}>
                <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: '10px', fontFamily: 'monospace' }}>1</span>
                <input
                    type="range"
                    min={0}
                    max={totalItems - 1}
                    value={currentIndex}
                    onChange={(e) => {
                        if (!isFlipping) onSetIndex(Number(e.target.value));
                    }}
                    style={{
                        width: '220px',
                        accentColor: 'white',
                        cursor: 'pointer',
                        pointerEvents: 'all',
                    }}
                />
                <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: '10px', fontFamily: 'monospace' }}>{totalItems}</span>
                <span style={{
                    color: 'rgba(255,255,255,0.55)',
                    fontSize: '11px',
                    fontFamily: 'monospace',
                    marginLeft: '10px',
                    userSelect: 'none',
                }}>
                    {currentIndex + 1} / {totalItems}
                </span>
            </div>
        </div>
    );

    return createPortal(overlay, document.body);
};

// ─────────────────────────────────────────────
// MAIN FLIPBOOK COMPONENT
// ─────────────────────────────────────────────
export const Flipbook: React.FC<FlipbookProps> = ({ title, images }) => {
    const pages = React.useMemo(() => {
        const padded = ['', ...images];
        if (padded.length % 2 !== 0) padded.push('');
        return padded;
    }, [images]);

    const isMobile = useIsMobile();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipping, setIsFlipping] = useState<'next' | 'prev' | null>(null);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);

    const totalItems = isMobile ? pages.length : Math.ceil(pages.length / 2);

    useEffect(() => {
        if (currentIndex >= totalItems) {
            setCurrentIndex(Math.max(0, totalItems - 1));
        }
    }, [totalItems, currentIndex]);

    const handleNext = useCallback(() => {
        if (isFlipping || currentIndex >= totalItems - 1) return;
        setIsFlipping('next');
        setTimeout(() => {
            setCurrentIndex(prev => prev + 1);
            setIsFlipping(null);
        }, 400);
    }, [isFlipping, currentIndex, totalItems]);

    const handlePrev = useCallback(() => {
        if (isFlipping || currentIndex <= 0) return;
        setIsFlipping('prev');
        setTimeout(() => {
            setCurrentIndex(prev => prev - 1);
            setIsFlipping(null);
        }, 400);
    }, [isFlipping, currentIndex]);

    // Auto-play
    useEffect(() => {
        if (!isPlaying) return;
        const id = setInterval(() => {
            if (currentIndex < totalItems - 1) {
                handleNext();
            } else {
                setIsPlaying(false);
            }
        }, 3000);
        return () => clearInterval(id);
    }, [isPlaying, currentIndex, totalItems, handleNext]);

    // Keyboard navigation for inline view (fullscreen handles its own keys)
    useEffect(() => {
        if (isFullscreen) return;
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight') handleNext();
            if (e.key === 'ArrowLeft') handlePrev();
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [isFullscreen, handleNext, handlePrev]);

    const leftPageIndex = currentIndex * 2;
    const rightPageIndex = currentIndex * 2 + 1;
    const mobilePageIndex = currentIndex;

    // Preload the neighbouring pages so flipping never waits for a download
    useEffect(() => {
        const span = isMobile ? [currentIndex - 1, currentIndex + 1, currentIndex + 2] : [leftPageIndex - 2, leftPageIndex - 1, leftPageIndex + 2, leftPageIndex + 3];
        span.forEach(i => {
            if (pages[i]) { const im = new Image(); im.src = opt(pages[i], 1920); }
        });
    }, [currentIndex, isMobile, leftPageIndex, pages]);

    // ── FLYER (2 images) ──────────────────────────────────────────────────
    if (images.length === 2) {
        return (
            <>
                <div className="w-full py-12 flex flex-col items-center bg-white/[0.02] border border-white/5 rounded-[32px] my-8 select-none">
                    <div className="text-center mb-8 px-6">
                        <h4 className="text-xl font-display font-medium text-white mb-1">{title}</h4>
                        <p className="text-xs text-gray-500 font-mono">Recto / Verso</p>
                    </div>

                    <div className="w-full max-w-4xl px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div
                            className="rounded-2xl overflow-hidden border border-white/10 shadow-xl cursor-pointer hover:border-white/25 transition-all duration-300"
                            onClick={() => setIsFullscreen(true)}
                        >
                            <img src={opt(images[0], 1920)} alt="Recto" className="w-full h-auto object-contain block" />
                        </div>
                        <div
                            className="rounded-2xl overflow-hidden border border-white/10 shadow-xl cursor-pointer hover:border-white/25 transition-all duration-300"
                            onClick={() => setIsFullscreen(true)}
                        >
                            <img src={opt(images[1], 1920)} alt="Verso" className="w-full h-auto object-contain block" />
                        </div>
                    </div>

                    <div className="mt-8 flex items-center justify-center gap-4">
                        <button
                            onClick={() => setIsFullscreen(true)}
                            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/8 hover:bg-white/15 text-white/80 hover:text-white border border-white/10 cursor-pointer transition-all text-sm"
                        >
                            <Maximize2 size={15} />
                            Plein écran
                        </button>
                    </div>
                </div>

                {isFullscreen && (
                    <FlyerFullscreenPortal
                        title={title}
                        images={images}
                        onClose={() => setIsFullscreen(false)}
                    />
                )}
            </>
        );
    }

    // ── ARTBOOK (N images) ────────────────────────────────────────────────
    const pageLabel = isMobile
        ? (currentIndex === 0 ? 'Couverture' : currentIndex === totalItems - 1 ? 'Quatrième de couverture' : `Page ${currentIndex}`)
        : (currentIndex === 0 ? 'Couverture' : currentIndex === totalItems - 1 ? 'Quatrième de couverture' : `Pages ${leftPageIndex} – ${rightPageIndex}`);

    return (
        <>
            {/* Inline Artbook view */}
            <div className="w-full py-12 flex flex-col items-center bg-white/[0.02] border border-white/5 rounded-[32px] my-8 select-none">
                <div className="text-center mb-6 px-6">
                    <h4 className="text-xl font-display font-medium text-white mb-1">{title}</h4>
                    <p className="text-xs text-gray-500 font-mono">{pageLabel}</p>
                </div>

                {/* Book + arrows */}
                <div className="w-full max-w-4xl px-4 flex items-center justify-center gap-3">
                    <button
                        aria-label="Previous page"
                        onClick={handlePrev}
                        disabled={currentIndex === 0 || isFlipping !== null}
                        className={`p-3 rounded-full border transition-all flex-shrink-0 ${
                            currentIndex === 0
                                ? 'border-white/5 text-white/20 cursor-not-allowed'
                                : 'border-white/15 text-white/70 hover:bg-white/8 hover:text-white cursor-pointer'
                        }`}
                    >
                        <ChevronLeft size={22} />
                    </button>

                    {/* Preview Area (changes aspect ratio on mobile vs desktop) */}
                    <div
                        className={`flex-1 rounded-lg overflow-hidden shadow-2xl cursor-pointer ${isMobile ? 'aspect-[1/1.414]' : 'aspect-[2/1]'}`}
                        onClick={() => setIsFullscreen(true)}
                        title="Cliquez pour ouvrir en plein écran"
                        style={{ minWidth: 0, maxWidth: isMobile ? '80vw' : '100%' }}
                    >
                        {isMobile ? (
                            <div className="w-full h-full bg-[#1a1a1a] flex items-center justify-center overflow-hidden">
                                {pages[mobilePageIndex] ? (
                                    <img
                                        key={`m-${mobilePageIndex}`}
                                        src={opt(pages[mobilePageIndex], 1920)}
                                        alt={`Page ${mobilePageIndex}`}
                                        className="w-full h-full object-cover block"
                                    />
                                ) : (
                                    <div className="text-[10px] text-white/10 font-mono">Jonathan Copine</div>
                                )}
                            </div>
                        ) : (
                            <div className="w-full h-full flex" style={{ gap: 0 }}>
                                <div className="flex-1 bg-[#1a1a1a] overflow-hidden relative" style={{ borderRight: 'none' }}>
                                    {pages[leftPageIndex] ? (
                                        <img
                                            key={`il-${leftPageIndex}`}
                                            src={opt(pages[leftPageIndex], 1920)}
                                            alt={`Page ${leftPageIndex}`}
                                            className="w-full h-full object-cover block"
                                            style={{ objectPosition: 'right center' }}
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-[10px] text-white/10 font-mono">
                                            Jonathan Copine
                                        </div>
                                    )}
                                </div>

                                <div className="flex-1 bg-[#1a1a1a] overflow-hidden relative">
                                    {pages[rightPageIndex] ? (
                                        <img
                                            key={`ir-${rightPageIndex}`}
                                            src={opt(pages[rightPageIndex], 1920)}
                                            alt={`Page ${rightPageIndex}`}
                                            className="w-full h-full object-cover block"
                                            style={{ objectPosition: 'left center' }}
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-[10px] text-white/10 font-mono">
                                            Jonathan Copine
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    <button
                        aria-label="Next page"
                        onClick={handleNext}
                        disabled={currentIndex === totalItems - 1 || isFlipping !== null}
                        className={`p-3 rounded-full border transition-all flex-shrink-0 ${
                            currentIndex === totalItems - 1
                                ? 'border-white/5 text-white/20 cursor-not-allowed'
                                : 'border-white/15 text-white/70 hover:bg-white/8 hover:text-white cursor-pointer'
                        }`}
                    >
                        <ChevronRight size={22} />
                    </button>
                </div>

                {/* Controls */}
                <div className="mt-6 flex flex-wrap items-center justify-center gap-4 px-6">
                    <button
                        onClick={() => setIsPlaying(p => !p)}
                        className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 cursor-pointer transition-colors"
                        title={isPlaying ? 'Pause' : 'Lecture automatique'}
                    >
                        {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                    </button>

                    <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-gray-600">Début</span>
                        <input
                            type="range"
                            min={0}
                            max={totalItems - 1}
                            value={currentIndex}
                            onChange={(e) => {
                                if (!isFlipping) setCurrentIndex(Number(e.target.value));
                            }}
                            className="w-32 md:w-40 accent-white cursor-pointer"
                        />
                        <span className="text-[10px] font-mono text-gray-600">Fin</span>
                    </div>

                    <button
                        onClick={() => setIsFullscreen(true)}
                        className="flex items-center gap-2 px-5 py-2 rounded-full bg-white/8 hover:bg-white/15 text-white/80 hover:text-white border border-white/10 cursor-pointer transition-all text-sm"
                    >
                        <Maximize2 size={14} />
                        Plein écran
                    </button>
                </div>

                <p className="mt-3 text-[10px] text-gray-600 font-mono">
                    Cliquez sur le livre ou « Plein écran » · Flèches ← → pour naviguer
                </p>
            </div>

            {/* Fullscreen Portal — rendered directly into document.body */}
            {isFullscreen && (
                <ArtbookFullscreenPortal
                    title={title}
                    pages={pages}
                    currentIndex={currentIndex}
                    totalItems={totalItems}
                    isMobile={isMobile}
                    onClose={() => setIsFullscreen(false)}
                    onNext={handleNext}
                    onPrev={handlePrev}
                    onSetIndex={(n) => { if (!isFlipping) setCurrentIndex(n); }}
                    isFlipping={isFlipping}
                />
            )}
        </>
    );
};
