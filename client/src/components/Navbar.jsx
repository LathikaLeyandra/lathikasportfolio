import { Link, useLocation } from 'react-router-dom';
import { useContext, useState, useEffect } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const { theme, toggleTheme } = useContext(ThemeContext);
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Projects', path: '/projects' },
        { name: 'Achievements', path: '/achievements' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <header
            className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'glass py-3 shadow-lg' : 'bg-transparent py-5'
                }`}
        >
            <div className="container mx-auto px-6 lg:px-12 flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold font-poppins text-gradient">
                    Lathika<span className="text-text-color">.dev</span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={`font-medium transition-colors hover:text-primary-light dark:hover:text-primary-dark ${location.pathname === link.path
                                    ? 'text-primary-light dark:text-primary-dark'
                                    : 'text-text-color'
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded-full glass hover:scale-110 transition-transform"
                        aria-label="Toggle Theme"
                    >
                        {theme === 'dark' ? <FiSun className="text-yellow-400" /> : <FiMoon className="text-slate-700" />}
                    </button>
                </nav>

                {/* Mobile Nav Toggle */}
                <div className="md:hidden flex items-center space-x-4">
                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded-full glass hover:scale-110 transition-transform"
                        aria-label="Toggle Theme"
                    >
                        {theme === 'dark' ? <FiSun className="text-yellow-400" /> : <FiMoon className="text-slate-700" />}
                    </button>
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="text-text-color focus:outline-none"
                    >
                        {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.nav
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden glass border-t border-glass-border absolute w-full left-0 top-full flex flex-col items-center py-4 space-y-4"
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                onClick={() => setIsOpen(false)}
                                className={`font-medium text-lg w-full text-center py-2 hover:bg-card-bg ${location.pathname === link.path
                                        ? 'text-primary-light dark:text-primary-dark'
                                        : 'text-text-color'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </motion.nav>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
