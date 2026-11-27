import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, CheckCircle2, Calendar, User, Tag } from 'lucide-react';
import type { Project } from '../data/projects';

interface CaseStudyDrawerProps {
  project: Project | null;
  onClose: () => void;
}

export default function CaseStudyDrawer({ project, onClose }: CaseStudyDrawerProps) {
  // Lock background scroll when drawer is open and handle Escape key
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0B0B0B]/85 backdrop-blur-md"
          />

          {/* Slide-over Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 280 }}
            className="relative z-10 w-full max-w-2xl h-full bg-[#111111] border-l border-[#262626] shadow-2xl flex flex-col overflow-y-auto overflow-x-hidden"
          >
            {/* Header Sticky Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between px-4 sm:px-6 py-3.5 sm:py-4 bg-[#111111]/90 backdrop-blur-md border-b border-[#262626]">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 sm:px-3 rounded-full text-[11px] sm:text-xs font-semibold uppercase tracking-wider bg-[#22FF00]/10 text-[#22FF00] border border-[#22FF00]/30">
                  {project.category}
                </span>
                <span className="text-[11px] sm:text-xs font-mono text-[#8E8E8E]">• {project.year}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study drawer"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#161616] border border-[#262626] text-white flex items-center justify-center hover:border-[#22FF00]/60 hover:text-[#22FF00] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22FF00]"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>

            {/* Content Body */}
            <div className="p-4 sm:p-6 md:p-8 space-y-6 sm:space-y-8 flex-1">
              {/* Cover Image */}
              <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-[#161616] border border-[#262626]">
                <img
                  src={project.coverImage}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent opacity-80" />
                {project.metrics && (
                  <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 p-2.5 sm:p-3 rounded-xl bg-[#0B0B0B]/85 backdrop-blur-md border border-[#262626] text-[11px] sm:text-xs font-mono text-[#22FF00]">
                    <span>{project.metrics}</span>
                  </div>
                )}
              </div>

              {/* Title & Tagline */}
              <div className="space-y-1.5 sm:space-y-2">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-[-0.04em] text-white">
                  {project.title}
                </h2>
                {project.tagline && (
                  <p className="text-sm sm:text-base md:text-lg text-[#22FF00] font-medium tracking-tight">
                    {project.tagline}
                  </p>
                )}
              </div>

              {/* Metadata Matrix */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3 p-3.5 sm:p-4 rounded-xl bg-[#161616] border border-[#262626]">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-xs text-[#8E8E8E]">
                    <User className="w-3.5 h-3.5" />
                    <span>Client</span>
                  </div>
                  <div className="text-xs font-semibold text-white">{project.client}</div>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-xs text-[#8E8E8E]">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Year</span>
                  </div>
                  <div className="text-xs font-semibold text-white">{project.year}</div>
                </div>

                <div className="space-y-1 col-span-2 sm:col-span-1">
                  <div className="flex items-center gap-1.5 text-xs text-[#8E8E8E]">
                    <Tag className="w-3.5 h-3.5" />
                    <span>Domain</span>
                  </div>
                  <div className="text-xs font-semibold text-white">{project.category}</div>
                </div>
              </div>

              {/* Summary */}
              <div className="space-y-2 sm:space-y-3">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[#8E8E8E]">
                  01 / Executive Overview
                </h3>
                <p className="text-sm sm:text-base text-[#F5F5F5] leading-relaxed">
                  {project.summary}
                </p>
              </div>

              {/* Challenge & Solution Cards */}
              <div className="space-y-3 sm:space-y-4">
                <div className="p-4 sm:p-5 rounded-2xl bg-[#161616] border border-[#262626] space-y-1.5 sm:space-y-2">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[#8E8E8E]">
                    02 / The Challenge
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A3A3A3] leading-relaxed">
                    {project.challenge}
                  </p>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-[#161616] border border-[#262626] space-y-1.5 sm:space-y-2 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#22FF00]/5 rounded-full blur-2xl pointer-events-none" />
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[#22FF00]">
                    03 / The Strategic Solution
                  </h3>
                  <p className="text-xs sm:text-sm text-[#F5F5F5] leading-relaxed">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Deliverables List */}
              <div className="space-y-2.5 sm:space-y-3">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[#8E8E8E]">
                  04 / Scope & Deliverables
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5">
                  {project.deliverables.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-2.5 sm:p-3 rounded-xl bg-[#161616] border border-[#262626]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#22FF00] shrink-0 mt-0.5" />
                      <span className="text-xs text-[#F5F5F5] font-medium leading-snug">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Action */}
              <div className="pt-4 sm:pt-6 border-t border-[#262626] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
                <a
                  href="#contact"
                  onClick={onClose}
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-full bg-[#22FF00] text-[#0B0B0B] font-semibold text-xs tracking-tight uppercase hover:bg-[#00FF2A] transition-colors shadow-[0_0_20px_rgba(34,255,0,0.4)]"
                >
                  <span>Inquire for Similar Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 sm:px-5 py-2.5 sm:py-3 rounded-full border border-[#262626] text-xs font-medium text-[#8E8E8E] hover:text-white hover:border-[#8E8E8E] transition-colors text-center"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
