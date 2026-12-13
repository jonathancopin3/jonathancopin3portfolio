import { motion, useReducedMotion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import type { StepId } from '../../data/workflow';

// Line illustrations of the 4 workflow steps. The same product (a bottle) goes
// through every step unchanged: that is the point of the workflow.

const EASE = [0.22, 1, 0.36, 1] as const;

const draw = (delay = 0): Variants => ({
    hidden: { pathLength: 0, opacity: 0 },
    show: {
        pathLength: 1,
        opacity: 1,
        transition: { pathLength: { duration: 1.2, ease: EASE, delay }, opacity: { duration: 0.2, delay } },
    },
});

const fade = (delay = 0): Variants => ({
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { duration: 0.6, ease: EASE, delay } },
});

const BOTTLE = 'M112 58 L112 82 C112 94 92 98 92 112 L92 190 Q92 198 100 198 L140 198 Q148 198 148 190 L148 112 C148 98 128 94 128 82 L128 58 Z';

const line = { fill: 'none', stroke: 'white', strokeWidth: 1.25, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
const mono = { fontFamily: '"PPSupplyMono", ui-monospace, monospace', fill: 'white' };

/** The product, identical in every step */
const Bottle = ({ delay = 0, solid = false }: { delay?: number; solid?: boolean }) => (
    <g>
        <motion.path d={BOTTLE} {...line} fill={solid ? 'black' : 'none'} variants={draw(delay)} />
        <motion.rect x={108} y={40} width={24} height={18} rx={3} {...line} fill={solid ? 'black' : 'none'} variants={draw(delay + 0.1)} />
        <motion.rect x={98} y={132} width={44} height={36} rx={2} {...line} strokeOpacity={0.55} variants={draw(delay + 0.3)} />
    </g>
);

const Corners = ({ delay = 0 }: { delay?: number }) => (
    <motion.path
        d="M28 42 V28 H42 M198 28 H212 V42 M212 198 V212 H198 M42 212 H28 V198"
        {...line}
        strokeOpacity={0.5}
        variants={draw(delay)}
    />
);

// 01 · 3D base: wireframe product, construction rings, floor grid, camera frame
const BaseArt = () => {
    const rings = [112, 136, 160, 184];
    const floor = [0, 1, 2, 3, 4, 5, 6];
    return (
        <>
            {floor.map((i) => (
                <motion.line key={`f${i}`} x1={120 + (i - 3) * 18} y1={200} x2={120 + (i - 3) * 42} y2={236} {...line} strokeOpacity={0.18} variants={draw(0.05 * i)} />
            ))}
            {[206, 216, 229].map((y, i) => (
                <motion.line key={`h${y}`} x1={60 - i * 14} y1={y} x2={180 + i * 14} y2={y} {...line} strokeOpacity={0.15} variants={draw(0.2 + 0.08 * i)} />
            ))}
            <motion.line x1={120} y1={26} x2={120} y2={212} {...line} strokeOpacity={0.2} strokeDasharray="2 5" variants={fade(0.3)} />
            <Bottle delay={0.25} />
            {rings.map((y, i) => (
                <motion.ellipse key={y} cx={120} cy={y} rx={28} ry={5} {...line} strokeOpacity={0.35} variants={draw(0.6 + i * 0.08)} />
            ))}
            <motion.ellipse cx={120} cy={70} rx={8} ry={2} {...line} strokeOpacity={0.35} variants={draw(0.9)} />
            <Corners delay={0.1} />
            <motion.text x={46} y={46} fontSize={7} letterSpacing={1} {...mono} fillOpacity={0.45} variants={fade(0.8)}>CAM 01</motion.text>
            <motion.text x={176} y={46} fontSize={7} letterSpacing={1} {...mono} fillOpacity={0.45} variants={fade(0.9)}>50MM</motion.text>
        </>
    );
};

// 02 · AI generation: environment generated around the locked product
const DOTS = Array.from({ length: 84 }, (_, i) => {
    const col = i % 12;
    const row = Math.floor(i / 12);
    const x = 26 + col * 17 + (row % 2) * 8;
    const y = 52 + row * 15;
    const o = 0.12 + ((i * 37) % 9) / 30;
    return { x, y, o, inside: x > 80 && x < 160 && y > 30 && y < 210 };
}).filter((d) => !d.inside);

const GenerateArt = () => (
    <>
        {DOTS.map((d, i) => (
            <motion.circle key={i} cx={d.x} cy={d.y} r={1} fill="white" fillOpacity={d.o} variants={fade(0.1 + (i % 12) * 0.04)} />
        ))}
        <motion.circle cx={184} cy={74} r={15} {...line} strokeOpacity={0.4} variants={draw(0.3)} />
        <motion.path d="M14 150 C46 138 74 146 104 138 C136 130 170 140 226 130" {...line} strokeOpacity={0.22} variants={draw(0.4)} />
        <motion.path d="M14 178 C52 162 84 172 120 164 C156 156 186 170 226 160" {...line} strokeOpacity={0.45} variants={draw(0.55)} />
        <motion.path d="M14 204 C60 196 100 202 140 198 C176 194 200 200 226 196" {...line} strokeOpacity={0.3} variants={draw(0.7)} />
        <Bottle delay={0.15} solid />
        <motion.rect x={84} y={30} width={72} height={178} rx={8} {...line} strokeOpacity={0.6} strokeDasharray="4 4" variants={fade(0.8)} />
        {/* lock: the product is never regenerated */}
        <motion.g variants={fade(1)}>
            <rect x={148} y={24} width={14} height={11} rx={2} fill="black" stroke="white" strokeWidth={1.25} />
            <path d="M151.5 24 V21 a3.5 3.5 0 0 1 7 0 V24" {...line} />
        </motion.g>
        {/* prompt */}
        <motion.g variants={fade(0.2)}>
            <rect x={16} y={16} width={62} height={20} rx={10} fill="black" stroke="white" strokeOpacity={0.35} strokeWidth={1.25} />
            <text x={27} y={29} fontSize={7} letterSpacing={0.5} {...mono} fillOpacity={0.6}>&gt; prompt</text>
        </motion.g>
    </>
);

// 03 · Photoshop: integrated product (light, reflections, shadow) + layers panel
const LAYERS = ['LIGHT', 'REFLECTIONS', 'SHADOW', 'PRODUCT', 'ENVIRONMENT'];

const IntegrateArt = () => (
    <>
        <g transform="translate(-36 0)">
            <motion.ellipse cx={120} cy={200} rx={42} ry={6} fill="white" fillOpacity={0.1} variants={fade(0.8)} />
            <Bottle delay={0.1} />
            <motion.path d="M100 118 V186" {...line} strokeWidth={2} strokeOpacity={0.85} variants={draw(0.9)} />
            <motion.path d="M104 104 C108 100 112 99 116 98" {...line} strokeOpacity={0.7} variants={draw(1)} />
        </g>
        {/* key light */}
        <motion.circle cx={24} cy={24} r={5} {...line} strokeOpacity={0.7} variants={draw(0.4)} />
        {[0, 1, 2].map((i) => (
            <motion.line key={i} x1={30 + i * 3} y1={31 + i * 2} x2={52 + i * 9} y2={86 - i * 6} {...line} strokeOpacity={0.25} strokeDasharray="3 4" variants={fade(0.5 + i * 0.1)} />
        ))}
        <motion.rect x={150} y={56} width={76} height={128} rx={8} {...line} strokeOpacity={0.35} variants={draw(0.3)} />
        {LAYERS.map((label, i) => {
            const y = 66 + i * 23;
            const product = label === 'PRODUCT';
            return (
                <motion.g key={label} variants={fade(0.6 + i * 0.1)}>
                    {product && <rect x={154} y={y - 2} width={68} height={20} rx={4} fill="white" fillOpacity={0.1} />}
                    <ellipse cx={162} cy={y + 8} rx={4} ry={2.6} {...line} strokeOpacity={0.7} />
                    <circle cx={162} cy={y + 8} r={1} fill="white" />
                    <rect x={170} y={y + 2} width={12} height={12} rx={2} {...line} strokeOpacity={0.5} />
                    <text x={186} y={y + 10.5} fontSize={5.6} letterSpacing={0.4} {...mono} fillOpacity={product ? 0.95 : 0.55}>{label}</text>
                </motion.g>
            );
        })}
    </>
);

// 04 · Finishing: final frame, upscale detail, video timeline
const FinishArt = () => (
    <>
        <defs>
            <clipPath id="wf-lens">
                <circle cx={164} cy={88} r={29} />
            </clipPath>
        </defs>
        <motion.rect x={24} y={24} width={192} height={142} rx={6} {...line} strokeOpacity={0.5} variants={draw(0)} />
        <g transform="translate(92 96) scale(0.7) translate(-120 -119)">
            <motion.ellipse cx={120} cy={200} rx={42} ry={6} fill="white" fillOpacity={0.1} variants={fade(0.6)} />
            <Bottle delay={0.15} />
            <motion.path d="M100 118 V186" {...line} strokeWidth={2.5} strokeOpacity={0.85} variants={draw(0.7)} />
        </g>
        <motion.g variants={fade(0.8)}>
            <circle cx={164} cy={88} r={29} fill="black" />
            <g clipPath="url(#wf-lens)">
                {Array.from({ length: 14 }, (_, i) => (
                    <line key={i} x1={130 + i * 6} y1={56} x2={110 + i * 6} y2={122} stroke="white" strokeOpacity={0.22} strokeWidth={0.8} />
                ))}
                <rect x={148} y={78} width={34} height={22} rx={1.5} fill="none" stroke="white" strokeOpacity={0.8} strokeWidth={1.25} />
            </g>
        </motion.g>
        <motion.circle cx={164} cy={88} r={29} {...line} strokeOpacity={0.9} variants={draw(0.7)} />
        <motion.line x1={185} y1={109} x2={198} y2={122} {...line} strokeWidth={3} variants={draw(1)} />
        <motion.text x={190} y={66} fontSize={7} letterSpacing={1} {...mono} fillOpacity={0.6} variants={fade(1.1)}>4×</motion.text>
        {/* timeline */}
        <motion.line x1={24} y1={196} x2={216} y2={196} {...line} strokeOpacity={0.3} variants={draw(0.5)} />
        {[56, 98, 150, 192].map((x, i) => (
            <motion.rect key={x} x={x - 3} y={193} width={6} height={6} transform={`rotate(45 ${x} 196)`} fill="white" fillOpacity={0.7} variants={fade(0.8 + i * 0.08)} />
        ))}
        <motion.line x1={124} y1={182} x2={124} y2={210} {...line} strokeWidth={1.5} variants={draw(0.9)} />
        <motion.text x={24} y={220} fontSize={7} letterSpacing={1} {...mono} fillOpacity={0.45} variants={fade(1)}>00:04</motion.text>
    </>
);

const ART: Record<StepId, () => React.JSX.Element> = {
    base: BaseArt,
    generate: GenerateArt,
    integrate: IntegrateArt,
    finish: FinishArt,
};

const LABELS: Record<StepId, string> = {
    base: '3D base: wireframe product with camera framing',
    generate: 'AI generation: environment generated around the locked product',
    integrate: 'Photoshop integration: product with light, reflections, shadow and layers',
    finish: 'Finishing: final frame, upscaled detail and video timeline',
};

export const StepIllustration = ({ step }: { step: StepId }) => {
    const reduced = useReducedMotion();
    const Art = ART[step];
    return (
        <motion.svg
            viewBox="0 0 240 240"
            className="w-full h-full"
            role="img"
            aria-label={LABELS[step]}
            initial={reduced ? 'show' : 'hidden'}
            whileInView="show"
            viewport={{ once: true, amount: 0.35 }}
        >
            <Art />
        </motion.svg>
    );
};

/** White monochrome tool icon (monogram tile) */
export const ToolIcon = ({ monogram, size = 40, className = '' }: { monogram: string; size?: number; className?: string }) => (
    <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true" className={`shrink-0 ${className}`}>
        <rect x={0.75} y={0.75} width={38.5} height={38.5} rx={10} fill="white" fillOpacity={0.04} stroke="white" strokeOpacity={0.25} strokeWidth={1.5} />
        <text
            x={20}
            y={20.5}
            dominantBaseline="central"
            textAnchor="middle"
            fill="white"
            fontFamily="Inter, system-ui, sans-serif"
            fontWeight={600}
            fontSize={monogram.length > 2 ? 11 : 14}
            letterSpacing="-0.02em"
        >
            {monogram}
        </text>
    </svg>
);
