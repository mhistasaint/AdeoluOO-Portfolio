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

  // Track window scroll to transition navbar from transparent to frosted-glass
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scrollspy: track active section
  useEffect(() => {
    const sectionIds = ['home', 'work', 'about', 'contact'];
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
    { label: 'Projects', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? theme === 'light'
            ? 'bg-[#F8F9FA]/85 backdrop-blur-xl border-b border-[#E2E8F0] shadow-sm shadow-black/5'
            : 'bg-[#0B0B0B]/75 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/20'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="relative mx-auto flex h-16 sm:h-20 max-w-[1440px] items-center justify-between px-4 sm:px-6 md:px-12">
        {/* Left: Green circular ao monogram + Adeolu OO wordmark */}
        <a
          href="#home"
          onClick={() => setActive('#home')}
          className="flex items-center gap-2.5 sm:gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-fill)]"
          aria-label={`${brandData.brand.name} - Home`}
        >
          <img
            src="/images/logo-mark.svg?v=2"
            alt="ao monogram"
            className="w-8 h-8 sm:w-9 sm:h-9 object-contain shrink-0 group-hover:scale-105 transition-transform"
          />
          <span className="text-lg sm:text-xl font-bold tracking-[-0.04em] text-[var(--text-primary)]">
            {brandData.brand.name}
          </span>
        </a>

        {/* Right: Navigation Links + Theme Toggle + Hire me CTA Button */}
        <nav className="hidden md:flex items-center gap-3" aria-label="Main Navigation">
          {navLinks.map((link) => {
            const isActive = active === link.href;
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setActive(link.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`text-sm font-semibold transition-all duration-200 rounded-full px-5 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-fill)] ${
                  isActive
                    ? theme === 'light'
                      ? 'border border-[#15803D] text-[#15803D] bg-[#15803D]/10 shadow-sm'
                      : 'border border-[#22C55E] text-[#4ADE80] bg-[#22C55E]/10 shadow-[0_0_15px_rgba(34,197,94,0.2)]'
                    : theme === 'light'
                    ? 'text-[#18181B] hover:text-[#0B0B0B] hover:bg-black/5'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/[0.04]'
                }`}
              >
                {link.label}
              </a>
            );
          })}

          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-10 h-10 rounded-full flex items-center justify-center bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-fill)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-fill)] cursor-pointer shadow-sm"
          >
            <motion.div
              key={theme}
              initial={{ rotate: -90, scale: 0.7, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: 90, scale: 0.7, opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-[#4ADE80]" />
              ) : (
                <Moon className="w-4 h-4 text-[#15803D]" />
              )}
            </motion.div>
          </button>

          {/* Hire me CTA button */}
          <a
            href="#contact"
            onClick={() => setActive('#contact')}
            className={`ml-1 px-6 py-2 rounded-full font-bold text-sm tracking-[-0.01em] transition-all hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-fill)] border ${
              theme === 'light'
                ? 'bg-[#15803D] hover:bg-[#166534] text-[#FFFFFF] shadow-[0_4px_18px_rgba(21,128,61,0.35)] border-[#15803D]'
                : 'bg-[#22C55E] hover:bg-[#16A34A] text-[#0B0B0B] shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:shadow-[0_0_28px_rgba(34,197,94,0.6)] border-[#16A34A]'
            }`}
          >
            Hire me
          </a>
        </nav>

        {/* Mobile: Theme Toggle + Menu Button */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-10 h-10 rounded-full flex items-center justify-center bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-fill)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-fill)]"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#4ADE80]" />
            ) : (
              <Moon className="w-4 h-4 text-[#15803D]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            className="w-10 h-10 rounded-full bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-fill)]"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]/95 backdrop-blur-xl px-4 sm:px-6 py-4 sm:py-5 flex flex-col gap-2.5 overflow-hidden shadow-xl"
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
                  className={`px-5 py-3 rounded-2xl text-sm font-semibold transition-colors ${
                    isActive
                      ? theme === 'light'
                        ? 'border border-[#15803D] text-[#15803D] bg-[#15803D]/10'
                        : 'border border-[#22C55E] text-[#4ADE80] bg-[#22C55E]/10'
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
              className={`mt-2 py-3 rounded-full text-center font-bold text-sm border transition-all ${
                theme === 'light'
                  ? 'bg-[#15803D] text-[#FFFFFF] border-[#15803D] shadow-[0_4px_18px_rgba(21,128,61,0.35)]'
                  : 'bg-[#22C55E] text-[#0B0B0B] border-[#16A34A] shadow-[0_0_20px_rgba(34,197,94,0.4)]'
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
