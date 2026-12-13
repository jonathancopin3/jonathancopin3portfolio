import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

// `route: true` = a page of its own; otherwise a section of the home page
const navLinks: { name: string; href: string; route?: boolean }[] = [
    { name: 'About Me', href: '#about' },
    { name: 'Work', href: '#projects' },
    { name: 'Workflow', href: '/workflow', route: true },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
];

const MotionLink = motion.create(Link);

export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    // Mobile menu: Escape closes it
    useEffect(() => {
        if (!isMenuOpen) return;
        const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setIsMenuOpen(false); };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [isMenuOpen]);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Handle initial hash scroll when navigating from another page
    useEffect(() => {
        if (location.pathname === '/' && location.hash) {
            const element = document.querySelector(location.hash);
            if (element) {
                setTimeout(() => {
                    element.scrollIntoView({ behavior: 'smooth' });
                }, 100);
            }
        }
    }, [location]);

    const handleLogoClick = () => {
        if (location.pathname === '/') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        setIsMenuOpen(false);
    };

    const handleNavClick = (e: React.MouseEvent, href: string) => {
        setIsMenuOpen(false);
        // From a project page: go home inside the app (no full reload) and scroll to the section
        if (location.pathname !== '/' && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
            e.preventDefault();
            navigate('/', { state: { scrollTo: href.replace('#', '') } });
        }
    };

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-apple py-3' : 'bg-transparent py-5'
                    }`}
            >
                <div className="container mx-auto px-6 flex items-center justify-between">
                    {/* Logo */}
                    <Link
                        to="/"
                        onClick={handleLogoClick}
                        aria-label="Home"
                        className="flex items-center gap-2 relative z-50 py-2 -my-2"
                    >
                        <img
                            src="/Images_Projets/Logo/Logo.png"
                            alt="Logo"
                            className="h-[22px] w-auto object-contain"
                        />
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => link.route ? (
                            <Link
                                key={link.name}
                                to={link.href}
                                onClick={() => setIsMenuOpen(false)}
                                aria-current={location.pathname === link.href ? 'page' : undefined}
                                className={`text-xs font-medium hover:text-white transition-colors tracking-wide ${location.pathname === link.href ? 'text-white' : 'text-white/80'}`}
                            >
                                {link.name}
                            </Link>
                        ) : (
                            <a
                                key={link.name}
                                href={location.pathname === '/' ? link.href : `/${link.href}`}
                                onClick={(e) => handleNavClick(e, link.href)}
                                className="text-xs font-medium text-white/80 hover:text-white transition-colors tracking-wide"
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden text-white relative z-50 p-2"
                        aria-label="Toggle menu"
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </motion.nav>

            {/* Mobile Menu Portal */}
            {createPortal(
                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-[45] bg-black/95 backdrop-blur-3xl flex items-center justify-center md:hidden"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            <div className="flex flex-col items-center gap-8">
                                {navLinks.map((link, i) => link.route ? (
                                    <MotionLink
                                        key={link.name}
                                        to={link.href}
                                        initial={{ y: 20, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        transition={{ delay: i * 0.05 }}
                                        onClick={(e: React.MouseEvent) => { e.stopPropagation(); setIsMenuOpen(false); }}
                                        aria-current={location.pathname === link.href ? 'page' : undefined}
                                        className="text-2xl font-display font-medium text-white hover:text-primary transition-colors"
                                    >
                                        {link.name}
                                    </MotionLink>
                                ) : (
                                    <motion.a
                                        key={link.name}
                                        href={location.pathname === '/' ? link.href : `/${link.href}`}
                                        initial={{ y: 20, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        transition={{ delay: i * 0.05 }}
                                        onClick={(e) => { e.stopPropagation(); handleNavClick(e, link.href); }}
                                        className="text-2xl font-display font-medium text-white hover:text-primary transition-colors"
                                    >
                                        {link.name}
                                    </motion.a>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>,
                document.body
            )}
        </>
    );
};
