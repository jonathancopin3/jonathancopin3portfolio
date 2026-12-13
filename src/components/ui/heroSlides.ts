// Home hero slides (kept apart from the WebGL slider so the preloader and the
// static first frame can use them without loading three.js).
import { opt } from '../../lib/img';

export const SLIDES_DATA = [
    { title: "TFE - Liminal", description: "", media: "/hero_optimized/magnific_pocLioXehw.jpg" },
    { title: "Premium Window Frame", description: "", media: "/hero_optimized/Horman_Chassis.jpg" },
    { title: "Nomad Apple Watch Strap", description: "", media: "/hero_optimized/Nomad.jpg" },
    { title: "Premium Microphone", description: "", media: "/hero_optimized/Mic_Argent.jpg" },
    { title: "Devialet Mania", description: "", media: "/hero_optimized/Devialet.jpg" },
    { title: "Truck Simulator", description: "", media: "/hero_optimized/John_Cokerill.jpg" },
    { title: "Technical Project : Component Modeling", description: "", media: "/hero_optimized/Wilo.jpg" },
    { title: "VFX Animation", description: "", media: "/hero_optimized/VFX_Ai_Enhance.jpg" }
];

/** Optimized URL of a hero slide (WebP, 1920 px) */
export const heroUrl = (media: string) => opt(media, 1920);
