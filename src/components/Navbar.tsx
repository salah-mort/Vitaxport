import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Globe, Moon, Sun, ShoppingCart } from 'lucide-react';
import { cn } from '../lib/utils';
import { Link, useLocation } from 'wouter';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';

export const Navbar = () => {
    const { setTheme, resolvedTheme } = useTheme();
    const { language, setLanguage, t } = useLanguage();
    const { totalCount, setIsCartOpen } = useCart();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeHash, setActiveHash] = useState('');
    const [location, navigate] = useLocation();

    useEffect(() => {
        if (location !== '/') {
            setActiveHash('');
            return;
        }
        const handleHashChange = () => {
            setActiveHash(window.location.hash);
        };
        window.addEventListener('hashchange', handleHashChange);
        handleHashChange();
        return () => window.removeEventListener('hashchange', handleHashChange);
    }, [location]);

    const navLinks = [
        { name: t('nav.home'), href: '/' },
        { name: t('nav.story'), href: '/story' },
        { name: t('nav.shop'), href: '/shop' },
        { name: t('nav.showcase'), href: '/showcase' },
        { name: t('nav.services'), href: '/#solution' },
        { name: t('nav.contact'), href: '/#contact' },
    ];

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleTheme = () => {
        setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
    };

    const toggleLanguage = () => {
        setLanguage(language === 'ar' ? 'en' : 'ar');
    };

    const handleNavLinkClick = (e: React.MouseEvent, href: string) => {
        const isHash = href.startsWith('/#');
        if (isHash) {
            e.preventDefault();
            setIsMobileMenuOpen(false);
            const targetId = href.split('#')[1];

            if (location !== '/') {
                // If not on home page, navigate to home with hash via SPA routing (no full reload)
                navigate(href);
                return;
            }

            // If already on home page, smooth scroll
            const element = document.getElementById(targetId);
            if (element) {
                const navHeight = 100; // Offset for fixed navbar
                const elementPosition = element.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - navHeight;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Update URL hash without reload
                window.history.pushState(null, '', href);
                setActiveHash('#' + targetId);
            }
        } else {
            setIsMobileMenuOpen(false);
        }
    };

    const isLinkActive = (href: string) => {
        if (href.startsWith('/#')) {
            const hash = '#' + href.split('#')[1];
            return location === '/' && activeHash === hash;
        }
        return location === href;
    };

    return (
        <nav
            className={cn(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-700 py-4 px-6 md:px-12',
                isScrolled ? 'glass border-b py-3' : 'bg-transparent'
            )}
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
                {/* Logo Section */}
                <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex items-center gap-3 cursor-pointer group"
                    >
                        <div className="relative">
                            <div className="w-12 h-12 rounded-2xl flex items-center justify-center overflow-hidden group-hover:scale-110 transition-all duration-500 relative bg-white/10 p-1.5">
                                <img
                                    src="/logo.jpeg"
                                    alt="VitaXport"
                                    className="w-full h-full object-contain drop-shadow-sm"
                                />
                            </div>
                            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-primary rounded-full border-2 border-background animate-pulse" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xl font-black tracking-tighter leading-none bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent group-hover:from-foreground group-hover:to-foreground/70 transition-all">
                                VitaXport
                            </span>
                            <span className="text-[8px] font-black opacity-40 tracking-[0.35em] uppercase mt-0.5">
                                {language === 'ar' ? 'فيتاكسبورت' : 'EXPORT GROUP'}
                            </span>
                        </div>
                    </motion.div>
                </Link>

                {/* Desktop Nav - Center Aligned */}
                <div className="hidden lg:flex items-center bg-card/30 backdrop-blur-md rounded-2xl p-1.5 border border-border/50 ring-1 ring-border shadow-inner">
                    {navLinks.map((link, idx) => {
                        const active = isLinkActive(link.href);
                        return (
                            <motion.a
                                key={link.name}
                                href={link.href}
                                onClick={(e) => handleNavLinkClick(e, link.href)}
                                initial={{ opacity: 0, y: -5 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.05 }}
                                className={cn(
                                    "px-6 py-2.5 rounded-xl text-sm font-black transition-all cursor-pointer relative z-10 inline-block",
                                    active
                                        ? "text-primary-foreground"
                                        : "text-muted-foreground hover:text-foreground"
                                )}
                            >
                                <span className="relative z-10">{link.name}</span>
                                {active && (
                                    <motion.div
                                        layoutId="nav-pill"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                        className="absolute inset-0 bg-primary rounded-xl shadow-lg shadow-primary/25"
                                    />
                                )}
                            </motion.a>
                        );
                    })}
                </div>

                {/* Controls - Utilities Grouped */}
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5 bg-card/30 backdrop-blur-md rounded-2xl p-1.5 border border-border/50 ring-1 ring-border shadow-sm">
                        <button
                            onClick={() => setIsCartOpen(true)}
                            aria-label={t('cart.title')}
                            className="hidden md:flex p-3 rounded-xl hover:bg-muted transition-all relative group overflow-hidden"
                        >
                            <ShoppingCart size={18} className="group-hover:scale-110 transition-transform relative z-10" />
                            {totalCount > 0 && (
                                <span className="absolute top-1.5 right-1.5 min-w-[18px] h-[18px] px-1 bg-primary text-white text-[10px] font-black rounded-full flex items-center justify-center ring-2 ring-background z-20 animate-in zoom-in duration-300">
                                    {totalCount}
                                </span>
                            )}
                            <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-10 transition-opacity" />
                        </button>

                        <div className="w-px h-5 bg-border mx-1 hidden md:block" />

                        <button
                            onClick={toggleTheme}
                            className="hidden md:flex p-3 rounded-xl hover:bg-muted transition-all group relative overflow-hidden"
                            title={resolvedTheme === 'dark' ? "Switch to Light Mode" : "Switch to Dark Mode"}
                            aria-label={resolvedTheme === 'dark' ? "Switch to Light Mode" : "Switch to Dark Mode"}
                        >
                            {resolvedTheme === 'dark' ?
                                <Sun size={18} className="group-hover:rotate-90 transition-transform relative z-10" /> :
                                <Moon size={18} className="group-hover:-rotate-12 transition-transform relative z-10" />
                            }
                            <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-10 transition-opacity" />
                        </button>

                        <button
                            onClick={toggleLanguage}
                            className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl hover:bg-muted transition-all text-[11px] font-black group relative overflow-hidden"
                        >
                            <Globe size={16} className="text-primary group-hover:rotate-12 transition-transform relative z-10" />
                            <span className="relative z-10">{language === 'ar' ? 'English' : 'العربية'}</span>
                            <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-10 transition-opacity" />
                        </button>
                    </div>

                    <button
                        className="lg:hidden p-3 rounded-2xl bg-primary text-white shadow-xl shadow-primary/30"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isMobileMenuOpen}
                    >
                        {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu - Full Screen Experience */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden mt-4 overflow-hidden"
                    >
                        <div className="glass border border-white/10 rounded-[2.5rem] p-4 shadow-3xl">
                            <div className="flex flex-col gap-2">
                                {navLinks.map((link, idx) => {
                                    const active = isLinkActive(link.href);
                                    return (
                                        <motion.div
                                            key={link.name}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: idx * 0.05 }}
                                        >
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={(e) => handleNavLinkClick(e, link.href)}
                                className={cn(
                                    "text-xl font-black p-6 rounded-3xl flex items-center justify-between group transition-all no-underline",
                                    active ? "bg-primary text-white" : "hover:bg-muted text-foreground"
                                )}
                            >
                                {link.name}
                                <div className={cn(
                                    "w-10 h-10 rounded-2xl flex items-center justify-center transition-all",
                                    active ? "bg-white/20" : "bg-primary/10 group-hover:bg-primary/20"
                                )}>
                                    <Globe size={16} />
                                </div>
                            </Link>
                                        </motion.div>
                                    );
                                })}
                            </div>

                            {/* Mobile Utilities */}
                            <div className="mt-4 grid grid-cols-3 gap-3">
                                <button
                                    onClick={() => { setIsCartOpen(true); setIsMobileMenuOpen(false); }}
                                    aria-label={t('cart.title')}
                                    className="p-5 rounded-3xl bg-card border border-border font-black flex items-center justify-center gap-3 relative"
                                >
                                    <ShoppingCart size={18} />
                                    {totalCount > 0 && (
                                        <span className="min-w-[20px] h-[20px] px-1 bg-primary text-white text-[10px] font-black rounded-full flex items-center justify-center absolute -top-1 -right-1">
                                            {totalCount}
                                        </span>
                                    )}
                                </button>
                                <button
                                    onClick={toggleLanguage}
                                    className="p-5 rounded-3xl bg-card border border-border font-black flex items-center justify-center gap-3"
                                >
                                    <Globe size={18} />
                                    {language === 'ar' ? 'EN' : 'AR'}
                                </button>
                                <button
                                    onClick={toggleTheme}
                                    aria-label={resolvedTheme === 'dark' ? "Switch to Light Mode" : "Switch to Dark Mode"}
                                    className="p-5 rounded-3xl bg-card border border-border font-black flex items-center justify-center gap-3"
                                >
                                    {resolvedTheme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};
