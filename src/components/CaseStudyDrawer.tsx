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

type ViewMode = 'split' | 'gallery-full' | 'details-full';

interface CaseStudyDrawerProps {
  project: Project | null;
  onClose: () => void;
}

export default function CaseStudyDrawer({ project, onClose }: CaseStudyDrawerProps) {
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('split');

  // Reset viewMode back to 'split' whenever a new project is selected
  const [prevProjectId, setPrevProjectId] = useState<string | undefined>(project?.id);
  if (project?.id !== prevProjectId) {
    setPrevProjectId(project?.id);
    setViewMode('split');
  }

  const handleClose = useCallback(() => {
    setActiveLightboxIndex(null);
    setViewMode('split');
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
        className="fixed inset-0 z-50 bg-[var(--bg-primary)]/95 backdrop-blur-xl flex flex-col overflow-hidden text-[var(--text-primary)] transition-colors duration-300"
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} Case Study`}
      >
        {/* Mobile Top Segmented Bar (< 1024px) */}
        <div className="lg:hidden sticky top-0 z-40 bg-[var(--bg-primary)]/95 backdrop-blur-md px-3 sm:px-4 py-2.5 border-b border-[var(--border-subtle)] flex items-center justify-between gap-2 shrink-0">
          <div
            role="tablist"
            aria-label="Select mobile view mode"
            className="flex items-center p-0.5 sm:p-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-sm"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'split'}
              onClick={() => setViewMode('split')}
              className={`px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold tracking-tight transition-all duration-200 ${
                viewMode === 'split'
                  ? 'bg-[#22FF00] text-[#0B0B0B] shadow-[0_0_12px_rgba(34,255,0,0.4)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              Split
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'gallery-full'}
              onClick={() => setViewMode('gallery-full')}
              className={`px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold tracking-tight transition-all duration-200 ${
                viewMode === 'gallery-full'
                  ? 'bg-[#22FF00] text-[#0B0B0B] shadow-[0_0_12px_rgba(34,255,0,0.4)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              Gallery
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'details-full'}
              onClick={() => setViewMode('details-full')}
              className={`px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold tracking-tight transition-all duration-200 ${
                viewMode === 'details-full'
                  ? 'bg-[#22FF00] text-[#0B0B0B] shadow-[0_0_12px_rgba(34,255,0,0.4)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              Case Study
            </button>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close project showcase modal"
            className="w-8 h-8 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)] flex items-center justify-center hover:bg-[#22FF00] hover:text-[#0B0B0B] hover:border-[#22FF00] transition-colors shrink-0 shadow-sm"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Floating Restore Bar when Right Case Study Panel is collapsed (gallery-full) */}
        {viewMode === 'gallery-full' && (
          <div className="fixed top-4 right-4 sm:top-5 sm:right-5 z-[60] flex items-center gap-2">
            <button
              type="button"
              onClick={() => setViewMode('split')}
              className="px-3.5 sm:px-4 py-2 rounded-full bg-[var(--bg-surface)]/90 backdrop-blur-md border border-[var(--border-subtle)] hover:border-[#22FF00] text-[var(--text-primary)] hover:text-[#22FF00] text-xs font-mono font-medium flex items-center gap-1.5 shadow-xl transition-all duration-200"
            >
              <ChevronLeft className="w-3.5 h-3.5 text-[#22FF00]" />
              <span>Show Case Study</span>
            </button>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close project showcase modal"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[var(--bg-surface)]/90 backdrop-blur-md border border-[var(--border-subtle)] text-[var(--text-primary)] flex items-center justify-center hover:bg-[#22FF00] hover:text-[#0B0B0B] hover:border-[#22FF00] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22FF00] shadow-xl"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        )}

        {/* Center Divider Collapse / Expand Controls (Desktop Only in split mode) */}
        {viewMode === 'split' && (
          <div
            aria-label="Panel view controls"
            className="hidden lg:flex flex-col items-center gap-1.5 p-1 rounded-full bg-[var(--bg-surface)]/95 backdrop-blur-md border border-[var(--border-subtle)] shadow-[0_4px_25px_rgba(0,0,0,0.3)] absolute left-[60%] top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 transition-all duration-200 hover:border-[#22FF00]/50"
          >
            <button
              type="button"
              onClick={() => setViewMode('details-full')}
              title="Collapse Gallery / Expand Case Study"
              aria-label="Collapse Gallery and expand Case Study full width"
              className="w-7 h-7 rounded-full flex items-center justify-center text-[var(--text-secondary)] hover:text-[#22FF00] hover:bg-black/5 dark:hover:bg-[#222222] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#22FF00]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="w-3.5 h-[1px] bg-[var(--border-subtle)]" />
            <button
              type="button"
              onClick={() => setViewMode('gallery-full')}
              title="Collapse Case Study / Expand Gallery"
              aria-label="Collapse Case Study and expand Gallery full width"
              className="w-7 h-7 rounded-full flex items-center justify-center text-[var(--text-secondary)] hover:text-[#22FF00] hover:bg-black/5 dark:hover:bg-[#222222] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#22FF00]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Full-Viewport 2-Column Split / Full-Width Layout */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="flex-1 flex flex-col lg:flex-row h-full w-full overflow-y-auto lg:overflow-hidden relative"
        >
          {/* ================= LEFT PANEL: SEAMLESS 5-SLIDE GALLERY ================= */}
          <div
            className={`h-auto lg:h-full lg:overflow-y-auto p-0 border-b lg:border-b-0 border-[var(--border-subtle)] bg-[#0B0B0B] transition-all duration-300 ease-out ${
              viewMode === 'details-full'
                ? 'hidden lg:hidden'
                : viewMode === 'gallery-full'
                ? 'w-full lg:w-full lg:border-r-0'
                : 'w-full lg:w-[60%] lg:border-r'
            }`}
          >
            {/* Gallery Images Vertical Stack - Seamless edge-to-edge */}
            <div
              className={`flex flex-col space-y-0 gap-0 p-0 transition-all duration-300 ${
                viewMode === 'gallery-full' ? 'max-w-6xl mx-auto' : 'w-full'
              }`}
            >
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
          <div
            className={`h-auto lg:h-full lg:overflow-y-auto p-5 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6 bg-[var(--bg-primary)] transition-all duration-300 ease-out ${
              viewMode === 'gallery-full'
                ? 'hidden lg:hidden'
                : viewMode === 'details-full'
                ? 'w-full lg:w-full'
                : 'w-full lg:w-[40%]'
            }`}
          >
            {/* Main Details Body */}
            <div
              className={`space-y-6 flex-1 transition-all duration-300 ${
                viewMode === 'details-full' ? 'max-w-4xl mx-auto w-full' : 'w-full'
              }`}
            >
              {/* Top Header: Project Name & Subtitle on Left, Action Buttons on Right */}
              <div className="flex items-start justify-between gap-4 pb-2 border-b border-[var(--border-subtle)]">
                <div className="space-y-1.5 min-w-0">
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[var(--text-primary)] leading-tight">
                    {project.title}
                  </h2>
                  {project.tagline && (
                    <p className="text-sm sm:text-base text-[var(--accent-text)] font-medium leading-relaxed">
                      {project.tagline}
                    </p>
                  )}
                </div>

                {/* Right controls: Restore Gallery button (if collapsed) + Close X button */}
                <div className="flex items-center gap-2 shrink-0">
                  {viewMode === 'details-full' && (
                    <button
                      type="button"
                      onClick={() => setViewMode('split')}
                      className="px-3.5 py-2 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[#22FF00] text-[var(--text-primary)] hover:text-[#22FF00] text-xs font-mono font-medium flex items-center gap-1.5 transition-all duration-200 shadow-sm"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-[#22FF00]" />
                      <span>Show Gallery</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleClose}
                    aria-label="Close project showcase modal"
                    className="w-10 h-10 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)] flex items-center justify-center hover:bg-[#22FF00] hover:text-[#0B0B0B] hover:border-[#22FF00] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22FF00] shrink-0 shadow-sm"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Compact Client / Year / Domain metadata row */}
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3 p-3.5 sm:p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-sm">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                    <User className="w-3.5 h-3.5 text-[var(--accent-text)]" />
                    <span>Client</span>
                  </div>
                  <div className="text-xs font-semibold text-[var(--text-primary)] truncate">
                    {project.client}
                  </div>
                </div>

                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                    <Calendar className="w-3.5 h-3.5 text-[var(--accent-text)]" />
                    <span>Year</span>
                  </div>
                  <div className="text-xs font-semibold text-[var(--text-primary)] font-mono">
                    {project.year}
                  </div>
                </div>

                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                    <Tag className="w-3.5 h-3.5 text-[var(--accent-text)]" />
                    <span>Domain</span>
                  </div>
                  <div className="text-xs font-semibold text-[var(--text-primary)] truncate">
                    {project.category}
                  </div>
                </div>
              </div>

              {/* Uniform 01 – 04 Card Arrangement */}
              <div className="space-y-4">
                {/* 01 / Executive Overview */}
                <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-5 space-y-2 shadow-sm">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]">
                    01 / Executive Overview
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                {/* 02 / The Challenge */}
                <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-5 space-y-2 shadow-sm">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]">
                    02 / The Challenge
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {project.challenge}
                  </p>
                </div>

                {/* 03 / The Strategic Solution */}
                <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-5 space-y-2 shadow-sm">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--accent-text)]">
                    03 / The Strategic Solution
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
                    {project.solution}
                  </p>
                </div>

                {/* 04 / Scope & Deliverables */}
                <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-5 space-y-3 shadow-sm">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]">
                    04 / Deliverables
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5">
                    {project.deliverables.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 p-2.5 rounded-lg bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#22FF00] shrink-0 mt-0.5" />
                        <span className="text-xs text-[var(--text-primary)] font-medium leading-snug">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Action Footer */}
            <div
              className={`pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shrink-0 ${
                viewMode === 'details-full' ? 'max-w-4xl mx-auto w-full' : 'w-full'
              }`}
            >
              <a
                href="#contact"
                onClick={handleClose}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#22FF00] text-[#0B0B0B] font-bold text-xs tracking-tight uppercase hover:bg-[#00FF2A] transition-colors shadow-[0_0_25px_rgba(34,255,0,0.4)] border border-[#18B800]"
              >
                <span>Inquire for Similar Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={handleClose}
                className="px-5 py-3 rounded-full border border-[var(--border-subtle)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--text-secondary)] transition-colors text-center"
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
            className="fixed inset-0 z-[80] bg-black/95 backdrop-blur-2xl flex flex-col items-center justify-center p-3 sm:p-6 md:p-10 cursor-zoom-out"
          >
            {/* Top Lightbox Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute top-4 left-4 right-4 sm:top-6 sm:left-6 sm:right-6 flex items-center justify-between z-30"
            >
              <div className="px-3.5 py-1.5 rounded-full bg-[var(--bg-surface-elevated)]/90 backdrop-blur-md border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-secondary)]">
                <span className="text-[var(--accent-text)] font-semibold">{project.title}</span> • Slide{' '}
                {activeLightboxIndex + 1} of {galleryImages.length}
              </div>

              <button
                type="button"
                onClick={() => setActiveLightboxIndex(null)}
                aria-label="Close zoom preview"
                className="w-10 h-10 rounded-full bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] flex items-center justify-center hover:bg-[#22FF00] hover:text-[#0B0B0B] hover:border-[#22FF00] transition-colors shadow-xl"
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
                className="max-w-full max-h-[80vh] object-contain rounded-xl border border-[var(--border-subtle)] shadow-2xl bg-[var(--bg-primary)]"
              />

              {/* Prev Slide Button */}
              {galleryImages.length > 1 && (
                <button
                  type="button"
                  onClick={handlePrevSlide}
                  aria-label="Previous slide"
                  className="absolute left-2 sm:left-4 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[var(--bg-surface-elevated)]/90 border border-[var(--border-subtle)] text-[var(--text-primary)] flex items-center justify-center hover:border-[#22FF00] hover:text-[var(--accent-text)] transition-colors backdrop-blur-md shadow-xl"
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
                  className="absolute right-2 sm:right-4 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[var(--bg-surface-elevated)]/90 border border-[var(--border-subtle)] text-[var(--text-primary)] flex items-center justify-center hover:border-[#22FF00] hover:text-[var(--accent-text)] transition-colors backdrop-blur-md shadow-xl"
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
