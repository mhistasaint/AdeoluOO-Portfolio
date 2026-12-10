import { Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = 2026;

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="w-full bg-[var(--bg-primary)] border-t border-[var(--border-subtle)] py-10 sm:py-14 md:py-16 px-4 sm:px-6 md:px-12 transition-colors duration-300">
      <div className="max-w-[1440px] mx-auto space-y-8 sm:space-y-12">
        {/* Main Footer Row */}
        <div className="flex flex-col items-center text-center lg:flex-row lg:items-center lg:justify-between lg:text-left gap-6 sm:gap-8">
          {/* Left: Brand Monogram + Title */}
          <div className="flex items-center justify-center mx-auto lg:mx-0 lg:justify-start">
            <a
              href="#home"
              className="flex flex-col items-center text-center lg:flex-row lg:items-center lg:text-left gap-2.5 lg:gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-fill)] rounded-full"
              aria-label="Adeolu OO - Back to top"
            >
              <img
                src="/images/logo-mark.svg?v=2"
                alt="ao monogram"
                className="w-9 h-9 sm:w-10 sm:h-10 object-contain shrink-0 mx-auto lg:mx-0"
              />
              <div className="flex flex-col items-center text-center lg:items-start lg:text-left space-y-0.5">
                <span className="block text-base sm:text-lg font-bold tracking-[-0.03em] text-[var(--text-primary)] text-center lg:text-left">
                  Adeolu OO
                </span>
                <span className="block text-[11px] sm:text-xs font-medium text-[var(--text-secondary)] tracking-tight text-center lg:text-left">
                  Creative Strategist &amp; Visual Designer
                </span>
              </div>
            </a>
          </div>

          {/* Center: Clean Nav Links */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center justify-center lg:justify-start gap-5 sm:gap-6 md:gap-8"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs sm:text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent-text)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-fill)] rounded-md px-1 py-0.5"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Circular Social / Connect Buttons */}
          <div className="flex items-center justify-center lg:justify-end gap-3 w-full lg:w-auto">
            {/* Email */}
            <a
              href="mailto:adeolu@adeolu.design"
              aria-label="Send Email"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent-text)] hover:border-[var(--accent-fill)]/50 hover:bg-[var(--bg-surface-elevated)] transition-all flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-fill)] shadow-sm"
            >
              <Mail className="w-4 h-4" />
            </a>

            {/* Instagram */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram Profile"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent-text)] hover:border-[var(--accent-fill)]/50 hover:bg-[var(--bg-surface-elevated)] transition-all flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-fill)] shadow-sm"
            >
              <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" strokeLinecap="round" strokeWidth="2.5" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent-text)] hover:border-[var(--accent-fill)]/50 hover:bg-[var(--bg-surface-elevated)] transition-all flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-fill)] shadow-sm"
            >
              <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>

            {/* Substack */}
            <a
              href="https://substack.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Substack"
              title="Substack"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent-text)] hover:border-[var(--accent-fill)]/50 hover:bg-[var(--bg-surface-elevated)] transition-all flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-fill)] shadow-sm"
            >
              <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" viewBox="0 0 24 24">
                <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z" />
              </svg>
            </a>

            {/* Behance */}
            <a
              href="https://behance.net"
              target="_blank"
              rel="noreferrer"
              aria-label="Behance"
              title="Behance"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent-text)] hover:border-[var(--accent-fill)]/50 hover:bg-[var(--bg-surface-elevated)] transition-all flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-fill)] shadow-sm"
            >
              <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" viewBox="0 0 24 24">
                <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-4.976 3-3.415 0-5.75-2.316-5.75-5.719 0-3.486 2.384-5.781 5.625-5.781 3.518 0 5.275 2.428 5.275 5.781 0 .428-.052.883-.075 1.016h-7.859c.123 1.954 1.488 2.657 2.873 2.657 1.341 0 2.227-.604 2.62-1.281l2.267.327zm-7.697-3.906h5.034c-.092-1.391-1.01-2.29-2.484-2.29-1.579 0-2.386.963-2.55 2.29zm-9.029 4.906c-1.322 0-3-.629-3-2.914 0-1.892 1.233-2.617 2.378-2.735-1.02-.321-1.878-1.217-1.878-2.43 0-2.046 1.624-2.915 3.376-2.915 1.547 0 4.124.57 4.124 3.734 0 1.597-.938 2.379-1.542 2.668 1.002.43 1.844 1.312 1.844 2.82 0 2.646-2.128 3.772-5.302 3.772zm-.897-8.919h1.696c1.135 0 1.944-.396 1.944-1.42 0-.965-.705-1.395-1.782-1.395h-1.858v2.815zm0 4.904h1.794c1.282 0 2.247-.487 2.247-1.737 0-1.127-.852-1.666-2.193-1.666h-1.848v3.403z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Subtle Hairline Divider */}
        <div className="h-[1px] w-full bg-[var(--border-subtle)]" />

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-center text-center gap-1.5 text-[11px] sm:text-xs font-medium">
          <p className="text-[var(--text-secondary)] tracking-tight text-center">
            &copy; {currentYear} Adeolu Olumide Oluwole. All rights reserved.
          </p>

          <p className="font-bold tracking-tight text-center">
            <span className="text-[var(--text-primary)]">God. </span>
            <span className="text-[var(--accent-text)]">Graphics. </span>
            <span className="text-[var(--text-primary)]">Growth.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
