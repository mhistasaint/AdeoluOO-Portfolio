import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

const faqs: FaqItem[] = [
  {
    id: 'process',
    category: 'Process',
    question: 'What is your strategic branding and layout design process?',
    answer:
      'Our workflow is organized into four rigorous phases: 01 Discovery & Audit (commercial positioning, competitor audit, and visual benchmarks), 02 Conceptual Architecture (exploring typographic systems, grid hierarchy, and geometry), 03 Systemic Refinement (building token systems, physical print specs, and interface states), and 04 Production Delivery (packaged guidelines and master assets).',
  },
  {
    id: 'timelines',
    category: 'Timelines',
    question: 'What are standard project turnaround timelines?',
    answer:
      'Comprehensive brand identity systems typically span 3 to 5 weeks from kickoff to final master asset delivery. Complex editorial monographs and publication designs generally require 4 to 6 weeks depending on page count and print proofing. Dedicated expedited sprints can be arranged for time-critical brand launches.',
  },
  {
    id: 'deliverables',
    category: 'Deliverables',
    question: 'What final files and production assets do I receive?',
    answer:
      'You receive a complete production-grade delivery matrix: master vector files (.AI, .EPS, .SVG), digital exports optimized for retina displays (.PNG, .WebP), comprehensive brand guideline manuals (.PDF), tokenized Figma component libraries, and press-ready CMYK offset files with crop marks, bleed, and spot UV / foil die specifications.',
  },
  {
    id: 'revisions',
    category: 'Revisions',
    question: 'How are revision rounds and design feedback handled?',
    answer:
      'Every project includes two structured review and refinement rounds per milestone. Feedback is collected asynchronously via Figma or milestone reviews, ensuring all adjustments are deliberate, strategic, and focused on communicative power rather than arbitrary cosmetic tweaks.',
  },
  {
    id: 'booking',
    category: 'Booking',
    question: 'How do we book a project slot and initiate onboarding?',
    answer:
      'Begin by transmitting your brief through the contact form below or emailing adeolu@adeolu.design. Following an alignment review, we provide a detailed proposal and contract. A 50% deposit confirms your reserved sprint on our production calendar.',
  },
];

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(faqs[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-12 max-w-5xl mx-auto border-t border-[var(--border-subtle)]">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="space-y-8 sm:space-y-12"
      >
        {/* Section Header */}
        <div className="space-y-3 sm:space-y-4 text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-[-0.04em] text-[var(--text-primary)]">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
            Direct answers to common questions regarding timelines, scope, deliverables, and booking a sprint.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3 sm:space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openId === faq.id;
            return (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className={`rounded-xl sm:rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-[var(--bg-surface)] border-[var(--accent-fill)]/50 shadow-sm'
                    : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] hover:border-[var(--border-hover)]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(faq.id)}
                  aria-expanded={isOpen}
                  className="w-full p-3.5 sm:p-5 md:p-6 text-left flex items-center justify-between gap-2.5 sm:gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-fill)]"
                >
                  <div className="space-y-0.5 sm:space-y-1">
                    <span className="text-[9px] sm:text-[11px] font-mono uppercase tracking-wider text-[var(--accent-text)]">
                      0{idx + 1} / {faq.category}
                    </span>
                    <h3 className="text-sm sm:text-base md:text-lg font-bold text-[var(--text-primary)] tracking-tight">
                      {faq.question}
                    </h3>
                  </div>

                  <div
                    className={`w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? 'bg-[var(--accent-fill)] text-[var(--bg-primary)] border-[var(--accent-fill)] rotate-180'
                        : 'bg-[var(--bg-surface-elevated)] text-[var(--text-muted)] border-[var(--border-subtle)]'
                    }`}
                  >
                    <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-3.5 sm:px-6 pb-3.5 sm:pb-6 pt-1 sm:pt-2 border-t border-[var(--border-subtle)]">
                        <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Quick Help Footer Card */}
        <div className="p-3.5 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-4 text-center sm:text-left shadow-sm">
          <p className="text-[11px] sm:text-xs text-[var(--text-secondary)]">
            Have a distinct project requirement not covered here?
          </p>
          <a
            href="#contact"
            className="text-[11px] sm:text-xs font-bold text-[var(--accent-text)] hover:underline whitespace-nowrap"
          >
            Direct Inquiry &rarr;
          </a>
        </div>
      </motion.div>
    </section>
  );
}
