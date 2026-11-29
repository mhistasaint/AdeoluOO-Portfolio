import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { brandData } from '../data/brandData';
import { useTheme } from '../context/ThemeContext';

export default function Header() {
  const [active, setActive] = useState('#home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  // Track window scroll to transition navbar from full-width top bar to centered floating pill
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scrollspy: track active section including #services
  useEffect(() => {
    const sectionIds = ['home', 'services', 'work', 'about', 'contact'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (!sections.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-30% 0px -50% 0px' }
    );

    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 pointer-events-none transition-all duration-300">
      {/* Container morphs between full-width transparent top bar and centered floating capsule pill */}
      <div
        className={`pointer-events-auto transition-all duration-300 ease-out ${
          isScrolled
            ? theme === 'light'
              ? 'mt-3 sm:mt-4 mx-3 sm:mx-auto max-w-3xl lg:max-w-4xl px-4 sm:px-6 py-2.5 rounded-full bg-white/85 backdrop-blur-xl border border-[#E2E8F0] shadow-[0_10px_30px_rgba(0,0,0,0.08)]'
              : 'mt-3 sm:mt-4 mx-3 sm:mx-auto max-w-3xl lg:max-w-4xl px-4 sm:px-6 py-2.5 rounded-full bg-[#141414]/80 backdrop-blur-xl border border-[#2A2A2A]/90 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
            : 'mt-0 mx-auto max-w-[1440px] px-4 sm:px-6 md:px-12 py-4 sm:py-5 bg-transparent border border-transparent rounded-none'
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Left: Monogram + Wordmark logo */}
          <a
            href="#home"
            onClick={() => setActive('#home')}
            className="flex items-center gap-2 sm:gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-fill)] rounded-full shrink-0"
            aria-label={`${brandData.brand.name} - Home`}
          >
            <img
              src="/images/logo-mark.svg?v=2"
              alt="ao monogram"
              className={`object-contain shrink-0 group-hover:scale-105 transition-all duration-300 ${
                isScrolled ? 'w-7 h-7 sm:w-8 sm:h-8' : 'w-8 h-8 sm:w-9 sm:h-9'
              }`}
            />
            <span
              className={`font-bold tracking-[-0.04em] text-[var(--text-primary)] transition-all duration-300 ${
                isScrolled ? 'text-base sm:text-lg' : 'text-lg sm:text-xl'
              }`}
            >
              {brandData.brand.name}
            </span>
          </a>

          {/* Center Navigation Links (Desktop md:flex) */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = active === link.href;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setActive(link.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`text-xs lg:text-sm font-semibold transition-all duration-200 rounded-full px-3.5 lg:px-4 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-fill)] ${
                    isActive
                      ? theme === 'light'
                        ? 'border border-[#15803D] text-[#15803D] bg-[#15803D]/10 shadow-sm'
                        : 'border border-[#22FF00] text-[#22FF00] bg-[#22FF00]/10 shadow-[0_0_15px_rgba(34,255,0,0.25)]'
                      : theme === 'light'
                      ? 'text-[#18181B] hover:text-[#0B0B0B] hover:bg-black/5'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/[0.04]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right Action Group (Desktop md:flex) */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            {/* Theme Toggle Button */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-8 h-8 lg:w-9 lg:h-9 rounded-full flex items-center justify-center bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-fill)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-fill)] cursor-pointer shadow-sm shrink-0"
            >
              <motion.div
                key={theme}
                initial={{ rotate: -90, scale: 0.7, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={{ rotate: 90, scale: 0.7, opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                {theme === 'dark' ? (
                  <Sun className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-[#22FF00]" />
                ) : (
                  <Moon className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-[#15803D]" />
                )}
              </motion.div>
            </button>

            {/* Hire me CTA button */}
            <a
              href="#contact"
              onClick={() => setActive('#contact')}
              className={`px-4 lg:px-5 py-1.5 lg:py-2 rounded-full font-bold text-xs lg:text-sm tracking-[-0.01em] transition-all hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-fill)] border shrink-0 ${
                theme === 'light'
                  ? 'bg-[#15803D] hover:bg-[#166534] text-[#FFFFFF] shadow-[0_4px_18px_rgba(21,128,61,0.35)] border-[#15803D]'
                  : 'bg-[#22FF00] hover:bg-[#00FF2A] text-[#0B0B0B] shadow-[0_0_20px_rgba(34,255,0,0.4)] hover:shadow-[0_0_28px_rgba(34,255,0,0.6)] border-[#18B800]'
              }`}
            >
              Hire me
            </a>
          </div>

          {/* Mobile Actions: Theme Toggle + Menu Button (< 768px) */}
          <div className="flex items-center gap-1.5 md:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-8 h-8 rounded-full flex items-center justify-center bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-fill)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-fill)]"
            >
              {theme === 'dark' ? (
                <Sun className="w-3.5 h-3.5 text-[#22FF00]" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-[#15803D]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-label="Toggle navigation menu"
              className="w-8 h-8 rounded-full bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-fill)]"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer (detaches cleanly below floating capsule or top bar) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className={`pointer-events-auto md:hidden mx-3 mt-2 rounded-2xl border border-[var(--border-subtle)] backdrop-blur-2xl px-4 py-4 flex flex-col gap-2 overflow-hidden shadow-2xl ${
              theme === 'light' ? 'bg-[#F8F9FA]/95' : 'bg-[#0B0B0B]/95'
            }`}
          >
            {navLinks.map((link) => {
              const isActive = active === link.href;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => {
                    setActive(link.href);
                    setMenuOpen(false);
                  }}
                  className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? theme === 'light'
                        ? 'border border-[#15803D] text-[#15803D] bg-[#15803D]/10'
                        : 'border border-[#22FF00] text-[#22FF00] bg-[#22FF00]/10'
                      : theme === 'light'
                      ? 'text-[#18181B] hover:bg-[var(--bg-surface-elevated)]'
                      : 'text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={() => {
                setActive('#contact');
                setMenuOpen(false);
              }}
              className={`mt-1 py-2.5 rounded-full text-center font-bold text-sm border transition-all ${
                theme === 'light'
                  ? 'bg-[#15803D] text-[#FFFFFF] border-[#15803D] shadow-[0_4px_18px_rgba(21,128,61,0.35)]'
                  : 'bg-[#22FF00] text-[#0B0B0B] border-[#18B800] shadow-[0_0_20px_rgba(34,255,0,0.4)]'
              }`}
            >
              Hire me
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
