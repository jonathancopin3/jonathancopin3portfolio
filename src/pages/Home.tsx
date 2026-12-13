import { lazy, Suspense } from 'react';
import { SLIDES_DATA, heroUrl } from '../components/ui/heroSlides';

const LuminaHero = lazy(() => import('../components/ui/lumina-interactive-list').then(m => ({ default: m.Component })));

// Shown while the WebGL slider loads: same first image, same framing -> no visual jump
const HeroPlaceholder = () => (
    <main className="slider-wrapper">
        <img src={heroUrl(SLIDES_DATA[0].media)} alt="" fetchPriority="high" crossOrigin="anonymous" className="hero-still" />
    </main>
);
import { About } from '../components/About';
import { Projects } from '../components/Projects';
import { Experience } from '../components/Experience';
import { Contact } from '../components/Contact';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const Home = () => {
    return (
        <div className="bg-black text-white min-h-screen">
            <Navbar />
            <Suspense fallback={<HeroPlaceholder />}>
                <LuminaHero />
            </Suspense>
            <About />
            <Projects />
            <Experience />
            <Contact />
            <Footer />
        </div>
    );
};
