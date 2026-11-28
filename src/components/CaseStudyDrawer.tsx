import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ArrowUpRight,
  CheckCircle2,
  Calendar,
  User,
  Tag,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import type { Project } from '../data/projects';

interface CaseStudyDrawerProps {
  project: Project | null;
  onClose: () => void;
}

export default function CaseStudyDrawer({ project, onClose }: CaseStudyDrawerProps) {
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  const handleClose = useCallback(() => {
    setActiveLightboxIndex(null);
    onClose();
  }, [onClose]);

  // Lock background scroll when drawer is open and handle Escape key
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeLightboxIndex !== null) {
          setActiveLightboxIndex(null);
        } else {
          handleClose();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [project, activeLightboxIndex, handleClose]);

  if (!project) return null;

  const galleryImages =
    project.galleryImages && project.galleryImages.length > 0
      ? project.galleryImages
      : [project.coverImage];

  const handlePrevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeLightboxIndex === null) return;
    setActiveLightboxIndex((prev) =>
      prev === 0 ? galleryImages.length - 1 : (prev ?? 0) - 1
    );
  };

  const handleNextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeLightboxIndex === null) return;
    setActiveLightboxIndex((prev) =>
      prev === galleryImages.length - 1 ? 0 : (prev ?? 0) + 1
    );
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 bg-[#0B0B0B]/95 backdrop-blur-xl flex flex-col overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} Case Study`}
      >
        {/* Full-Viewport 2-Column Split Layout */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="flex-1 flex flex-col lg:flex-row h-full w-full overflow-y-auto lg:overflow-hidden"
        >
          {/* ================= LEFT PANEL: SEAMLESS 5-SLIDE GALLERY ================= */}
          <div className="w-full lg:w-[60%] h-auto lg:h-full lg:overflow-y-auto p-0 border-b lg:border-b-0 lg:border-r border-[#262626] bg-[#0B0B0B]">
            {/* Gallery Images Vertical Stack - Seamless edge-to-edge */}
            <div className="flex flex-col space-y-0 gap-0 p-0">
              {galleryImages.map((imgSrc, idx) => (
                <div
                  key={idx}
                  onClick={() => setActiveLightboxIndex(idx)}
                  className="group relative rounded-none border-0 overflow-hidden cursor-zoom-in"
                >
                  <img
                    src={imgSrc}
                    alt={`${project.title} - Deliverable ${idx + 1}`}
                    loading="lazy"
                    className="w-full h-auto block select-none transition-transform duration-300 ease-out group-hover:scale-[1.01]"
                  />

                  {/* Minimal Hover Label: plain text 'Click to zoom' inside a minimal pill */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center pointer-events-none">
                    <span className="px-4 py-1.5 rounded-full bg-[#0B0B0B]/90 backdrop-blur-md text-[#22FF00] border border-[#22FF00]/40 text-xs font-mono font-medium shadow-[0_0_20px_rgba(34,255,0,0.3)] select-none">
                      Click to zoom
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ================= RIGHT PANEL: CASE STUDY DETAILS ================= */}
          <div className="w-full lg:w-[40%] h-auto lg:h-full lg:overflow-y-auto p-5 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6 bg-[#0E0E0E]">
            {/* Main Details Body */}
            <div className="space-y-6 flex-1">
              {/* Top Header: Project Name & Subtitle on Left, Close X on Right */}
              <div className="flex items-start justify-between gap-4 pb-2 border-b border-[#262626]/80">
                <div className="space-y-1.5 min-w-0">
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight">
                    {project.title}
                  </h2>
                  {project.tagline && (
                    <p className="text-sm sm:text-base text-[#22FF00] font-medium leading-relaxed">
                      {project.tagline}
                    </p>
                  )}
                </div>

                {/* Close X Button aligned cleanly at the top right */}
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close project showcase modal"
                  className="w-10 h-10 rounded-full bg-[#161616] border border-[#262626] text-white flex items-center justify-center hover:bg-[#22FF00] hover:text-[#0B0B0B] hover:border-[#22FF00] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22FF00] shrink-0 shadow-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Compact Client / Year / Domain metadata row */}
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3 p-3.5 sm:p-4 rounded-xl bg-[#141414] border border-[#242424]">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-1.5 text-xs text-[#8E8E8E]">
                    <User className="w-3.5 h-3.5 text-[#22FF00]" />
                    <span>Client</span>
                  </div>
                  <div className="text-xs font-semibold text-white truncate">
                    {project.client}
                  </div>
                </div>

                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-1.5 text-xs text-[#8E8E8E]">
                    <Calendar className="w-3.5 h-3.5 text-[#22FF00]" />
                    <span>Year</span>
                  </div>
                  <div className="text-xs font-semibold text-white font-mono">
                    {project.year}
                  </div>
                </div>

                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-1.5 text-xs text-[#8E8E8E]">
                    <Tag className="w-3.5 h-3.5 text-[#22FF00]" />
                    <span>Domain</span>
                  </div>
                  <div className="text-xs font-semibold text-white truncate">
                    {project.category}
                  </div>
                </div>
              </div>

              {/* Uniform 01 – 04 Card Arrangement */}
              <div className="space-y-4">
                {/* 01 / Executive Overview */}
                <div className="bg-[#141414] border border-[#242424] rounded-xl p-5 space-y-2">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[#8E8E8E]">
                    01 / Executive Overview
                  </h3>
                  <p className="text-sm sm:text-base text-[#F5F5F5] leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                {/* 02 / The Challenge */}
                <div className="bg-[#141414] border border-[#242424] rounded-xl p-5 space-y-2">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[#8E8E8E]">
                    02 / The Challenge
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A3A3A3] leading-relaxed">
                    {project.challenge}
                  </p>
                </div>

                {/* 03 / The Strategic Solution */}
                <div className="bg-[#141414] border border-[#242424] rounded-xl p-5 space-y-2">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[#22FF00]">
                    03 / The Strategic Solution
                  </h3>
                  <p className="text-xs sm:text-sm text-[#F5F5F5] leading-relaxed">
                    {project.solution}
                  </p>
                </div>

                {/* 04 / Scope & Deliverables */}
                <div className="bg-[#141414] border border-[#242424] rounded-xl p-5 space-y-3">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[#8E8E8E]">
                    04 / Deliverables
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5">
                    {project.deliverables.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 p-2.5 rounded-lg bg-[#181818] border border-[#282828]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#22FF00] shrink-0 mt-0.5" />
                        <span className="text-xs text-[#F5F5F5] font-medium leading-snug">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Action Footer */}
            <div className="pt-6 border-t border-[#262626] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shrink-0">
              <a
                href="#contact"
                onClick={handleClose}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#22FF00] text-[#0B0B0B] font-bold text-xs tracking-tight uppercase hover:bg-[#00FF2A] transition-colors shadow-[0_0_25px_rgba(34,255,0,0.4)]"
              >
                <span>Inquire for Similar Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={handleClose}
                className="px-5 py-3 rounded-full border border-[#262626] text-xs font-medium text-[#8E8E8E] hover:text-white hover:border-[#8E8E8E] transition-colors text-center"
              >
                Close Showcase
              </button>
            </div>
          </div>
        </motion.div>

        {/* ================= LIGHTBOX ZOOM MODAL ================= */}
        {activeLightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveLightboxIndex(null)}
            className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-2xl flex flex-col items-center justify-center p-3 sm:p-6 md:p-10 cursor-zoom-out"
          >
            {/* Top Lightbox Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute top-4 left-4 right-4 sm:top-6 sm:left-6 sm:right-6 flex items-center justify-between z-30"
            >
              <div className="px-3.5 py-1.5 rounded-full bg-[#161616]/90 backdrop-blur-md border border-[#262626] text-xs font-mono text-[#8E8E8E]">
                <span className="text-[#22FF00] font-semibold">{project.title}</span> • Slide{' '}
                {activeLightboxIndex + 1} of {galleryImages.length}
              </div>

              <button
                type="button"
                onClick={() => setActiveLightboxIndex(null)}
                aria-label="Close zoom preview"
                className="w-10 h-10 rounded-full bg-[#161616] border border-[#262626] text-white flex items-center justify-center hover:bg-[#22FF00] hover:text-[#0B0B0B] hover:border-[#22FF00] transition-colors shadow-xl"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Active Image */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-6xl max-h-[85vh] w-full flex items-center justify-center p-2"
            >
              <motion.img
                key={activeLightboxIndex}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.25 }}
                src={galleryImages[activeLightboxIndex]}
                alt={`${project.title} Slide ${activeLightboxIndex + 1}`}
                className="max-w-full max-h-[80vh] object-contain rounded-xl border border-[#262626] shadow-2xl bg-[#0B0B0B]"
              />

              {/* Prev Slide Button */}
              {galleryImages.length > 1 && (
                <button
                  type="button"
                  onClick={handlePrevSlide}
                  aria-label="Previous slide"
                  className="absolute left-2 sm:left-4 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#161616]/90 border border-[#262626] text-white flex items-center justify-center hover:border-[#22FF00] hover:text-[#22FF00] transition-colors backdrop-blur-md shadow-xl"
                >
                  <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
              )}

              {/* Next Slide Button */}
              {galleryImages.length > 1 && (
                <button
                  type="button"
                  onClick={handleNextSlide}
                  aria-label="Next slide"
                  className="absolute right-2 sm:right-4 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#161616]/90 border border-[#262626] text-white flex items-center justify-center hover:border-[#22FF00] hover:text-[#22FF00] transition-colors backdrop-blur-md shadow-xl"
                >
                  <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </AnimatePresence>
  );
}
