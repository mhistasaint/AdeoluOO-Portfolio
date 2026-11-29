import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  projectsData,
  CATEGORIES,
  type Project,
  type ProjectCategory,
} from '../data/projects';
import CaseStudyDrawer from './CaseStudyDrawer';

export default function ProjectGrid() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [isHoveringCard, setIsHoveringCard] = useState(false);

  // Floating "View Case Study" cursor pill tracking (viewport coords)
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Spring physics for butter-smooth cursor following
  const springConfig = { damping: 25, stiffness: 350, mass: 0.2 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  // Track global mouse position for floating pill
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Filter projects based on active tab
  const filteredProjects =
    selectedCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  // Reset to first page when category changes
  const handleCategorySelect = (category: ProjectCategory) => {
    setSelectedCategory(category);
    setCurrentIndex(0);
    setDirection(0);
  };

  const totalPages = filteredProjects.length;
  // Ensure currentIndex stays within bounds
  const activeIndex = totalPages > 0 ? Math.min(currentIndex, totalPages - 1) : 0;
  const currentProject = filteredProjects[activeIndex];
  const nextProject = totalPages > 1 ? filteredProjects[(activeIndex + 1) % totalPages] : null;

  const handleNext = () => {
    if (totalPages <= 1) return;
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % totalPages);
  };

  const handlePrev = () => {
    if (totalPages <= 1) return;
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? totalPages - 1 : prev - 1));
  };

  // Keyboard navigation for page flip (ArrowLeft / ArrowRight)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't flip pages if modal is open
      if (activeProject || totalPages <= 1) return;
      if (e.key === 'ArrowRight') {
        setDirection(1);
        setCurrentIndex((prev) => (prev + 1) % totalPages);
      } else if (e.key === 'ArrowLeft') {
        setDirection(-1);
        setCurrentIndex((prev) => (prev === 0 ? totalPages - 1 : prev - 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject, totalPages]);

  // Framer Motion variants for tactile 3D Left-Spine Book Page Flip
  const pageVariants = {
    enter: (dir: number) => ({
      rotateY: dir < 0 ? -135 : 0,
      opacity: 1,
      scale: 1,
      zIndex: dir < 0 ? 30 : 20,
      transition: {
        rotateY: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
        opacity: { duration: 0.3 },
      },
    }),
    center: {
      rotateY: 0,
      opacity: 1,
      scale: 1,
      zIndex: 20,
      transition: {
        rotateY: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
        opacity: { duration: 0.3 },
      },
    },
    exit: (dir: number) => ({
      rotateY: dir > 0 ? -135 : 0,
      opacity: dir > 0 ? [1, 1, 0] : [1, 0.8, 0],
      scale: 1,
      zIndex: dir > 0 ? 30 : 15,
      transition: {
        rotateY: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
        opacity: { duration: 0.9, times: [0, 0.72, 1] },
      },
    }),
  };

  const isDraggingRef = useRef(false);

  return (
    <section
      id="work"
      className="relative py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto border-t border-[var(--border-subtle)]"
    >
      {/* Floating "View Case Study" Cursor Pill */}
      <motion.div
        style={{
          left: cursorX,
          top: cursorY,
          x: '-50%',
          y: '-50%',
        }}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{
          opacity: isHoveringCard ? 1 : 0,
          scale: isHoveringCard ? 1 : 0.6,
        }}
        transition={{ duration: 0.2 }}
        className="fixed pointer-events-none z-40 hidden md:flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--accent-fill)] text-[var(--bg-primary)] font-bold text-xs tracking-[-0.02em] shadow-lg select-none"
      >
        <span>View Case Study</span>
        <ArrowUpRight className="w-3.5 h-3.5" />
      </motion.div>

      {/* Header & Category Filters */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-6 sm:gap-8">
        <div className="space-y-2 sm:space-y-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--accent-fill)] animate-pulse" />
            <span className="text-xs font-mono uppercase tracking-wider text-[var(--accent-text)]">
              Interactive Portfolio Deck
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-[-0.04em] text-[var(--text-primary)]">
            Featured Works
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-lg leading-relaxed">
            Flip through my curated brand systems, tactile monographs, and digital interfaces like a collector's design annual.
          </p>
        </div>

        {/* Category Filter Tabs with Shared layoutId Active Pill */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-1.5 p-1 sm:p-1.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] backdrop-blur-sm self-start md:self-auto max-w-full overflow-x-auto shadow-sm"
        >
          {CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleCategorySelect(category)}
                className={`relative px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-semibold tracking-[-0.02em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-fill)] ${
                  isSelected ? 'text-[var(--bg-primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {/* Active Pill Indicator with layoutId */}
                {isSelected && (
                  <motion.div
                    layoutId="activeFilterPill"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[var(--accent-fill)] shadow-md"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ================= 3D BOOK-FLIPPING PORTFOLIO DECK ================= */}
      {currentProject && (
        <div className="relative mx-auto w-full max-w-4xl pt-2 pb-6 pr-6 sm:pr-8">
          {/* 3D Perspective Container */}
          <div className="relative w-full [perspective:2000px]">
            {/* Thick Multi-Page Paper Stack on the Right */}
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-2 translate-y-1.5 rounded-2xl sm:rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] shadow-sm pointer-events-none -z-10"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-4 translate-y-3 rounded-2xl sm:rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] shadow-md pointer-events-none -z-20"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-6 translate-y-4.5 rounded-2xl sm:rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] shadow-xl pointer-events-none -z-30"
            />

            {/* Next Page visible underneath (z-10) as top card hinges open to the left */}
            {nextProject && (
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-2xl sm:rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] border-l-2 border-l-[#333333] overflow-hidden shadow-xl flex flex-col pointer-events-none z-10 before:absolute before:inset-y-0 before:left-0 before:w-6 before:bg-gradient-to-r before:from-black/65 before:via-black/20 before:to-transparent before:pointer-events-none before:z-20"
              >
                {/* Physical Bound Spine Crease Accent */}
                <div
                  aria-hidden="true"
                  className="absolute left-0 top-0 bottom-0 w-3 sm:w-4 bg-gradient-to-r from-black/80 via-black/25 to-transparent border-r border-[#333333]/40 z-20 pointer-events-none"
                />

                {/* Underneath Cover Frame */}
                <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden bg-[#0D0D0D]">
                  <img
                    src={nextProject.coverImage}
                    alt=""
                    draggable={false}
                    className="w-full h-full object-cover select-none"
                  />
                </div>

                {/* Underneath Caption Bar */}
                <div className="p-4 sm:p-5 md:p-6 bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] flex items-center justify-between gap-4 shrink-0">
                  <div className="space-y-1 min-w-0">
                    <h3 className="text-base sm:text-xl md:text-2xl font-bold tracking-tight text-[var(--text-primary)] truncate">
                      {nextProject.title}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                      <span className="font-semibold text-[var(--accent-text)]">
                        {nextProject.category}
                      </span>
                      <span>•</span>
                      <span className="font-mono text-[#A3A3A3]">
                        {nextProject.year}
                      </span>
                      {nextProject.client && (
                        <>
                          <span className="hidden sm:inline">•</span>
                          <span className="hidden sm:inline text-[#8E8E8E] truncate">
                            {nextProject.client}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-text)] shrink-0">
                    <span className="hidden sm:inline tracking-tight">
                      Click to inspect project
                    </span>
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] flex items-center justify-center shadow-md">
                      <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Active Book Page Card */}
            <div className="relative w-full min-h-[300px]">
              <AnimatePresence mode="popLayout" custom={direction} initial={false}>
                <motion.article
                  key={currentProject.id}
                  custom={direction}
                  variants={pageVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  style={{
                    transformOrigin: 'left center',
                    backfaceVisibility: 'hidden',
                    transformStyle: 'preserve-3d',
                  }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.25}
                  onDragStart={() => {
                    isDraggingRef.current = true;
                  }}
                  onDragEnd={(_e, { offset, velocity }) => {
                    setTimeout(() => {
                      isDraggingRef.current = false;
                    }, 50);

                    const swipeThreshold = 50;
                    const swipeVelocity = 400;

                    if (offset.x < -swipeThreshold || velocity.x < -swipeVelocity) {
                      handleNext();
                    } else if (offset.x > swipeThreshold || velocity.x > swipeVelocity) {
                      handlePrev();
                    }
                  }}
                  onClick={() => {
                    if (isDraggingRef.current) return;
                    setActiveProject(currentProject);
                  }}
                  onMouseEnter={() => setIsHoveringCard(true)}
                  onMouseLeave={() => setIsHoveringCard(false)}
                  className="group relative rounded-2xl sm:rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] border-l-2 border-l-[#333333] hover:border-[var(--accent-fill)] hover:border-l-[var(--accent-fill)] transition-colors duration-300 overflow-hidden cursor-pointer shadow-xl flex flex-col before:absolute before:inset-y-0 before:left-0 before:w-6 before:bg-gradient-to-r before:from-black/65 before:via-black/20 before:to-transparent before:pointer-events-none before:z-20"
                >
                  {/* Dynamic Darkening Shadow Overlay During Page Turn */}
                  <motion.div
                    aria-hidden="true"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0 }}
                    exit={{
                      opacity: direction > 0 ? [0, 0.35, 0.8] : 0,
                      transition: { duration: 0.9, times: [0, 0.35, 1] },
                    }}
                    className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-black/90 pointer-events-none z-30"
                  />

                  {/* Physical Bound Book Left Spine Crease Accent */}
                  <div
                    aria-hidden="true"
                    className="absolute left-0 top-0 bottom-0 w-3 sm:w-4 bg-gradient-to-r from-black/80 via-black/25 to-transparent border-r border-[#333333]/40 z-20 pointer-events-none"
                  />

                  {/* Clean Cover Frame (aspect 16/10 on mobile, 16/9 on desktop) */}
                  <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden bg-[#0D0D0D]">
                    <img
                      src={currentProject.coverImage}
                      alt={currentProject.title}
                      draggable={false}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025] select-none pointer-events-none"
                    />
                  </div>

                  {/* Minimal Caption Bar Beneath the Image Frame */}
                  <div className="p-4 sm:p-5 md:p-6 bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] flex items-center justify-between gap-4 shrink-0">
                    <div className="space-y-1 min-w-0">
                      <h3 className="text-base sm:text-xl md:text-2xl font-bold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent-text)] transition-colors truncate">
                        {currentProject.title}
                      </h3>
                      <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                        <span className="font-semibold text-[var(--accent-text)]">
                          {currentProject.category}
                        </span>
                        <span>•</span>
                        <span className="font-mono text-[var(--text-secondary)]">
                          {currentProject.year}
                        </span>
                        {currentProject.client && (
                          <>
                            <span className="hidden sm:inline">•</span>
                            <span className="hidden sm:inline text-[var(--text-muted)] truncate">
                              {currentProject.client}
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-text)] shrink-0">
                      <span className="hidden sm:inline tracking-tight">
                        Click to inspect project
                      </span>
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] flex items-center justify-center group-hover:bg-[var(--accent-fill)] group-hover:text-[var(--bg-primary)] group-hover:border-[var(--accent-fill)] transition-all duration-300 shadow-sm">
                        <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>

          {/* ================= CLEAN BOTTOM CONTROLS ================= */}
          <div className="mt-6 flex items-center justify-between px-2">
            {/* Bottom Left: Subtle instructional copy */}
            <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
              Swipe to flip through projects
            </p>

            {/* Bottom Right: Clickable pill / dot pagination indicators */}
            <div
              role="group"
              aria-label="Projects pagination"
              className="flex items-center gap-1.5 sm:gap-2"
            >
              {filteredProjects.map((proj, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => {
                      setDirection(idx > activeIndex ? 1 : -1);
                      setCurrentIndex(idx);
                    }}
                    aria-label={`Go to page ${idx + 1}: ${proj.title}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent-fill)] ${
                      isActive
                        ? 'w-6 h-1.5 rounded-full bg-[var(--accent-fill)] shadow-sm'
                        : 'w-1.5 h-1.5 rounded-full bg-[var(--border-subtle)] hover:bg-[var(--text-secondary)]'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Case Study Slide-over Drawer */}
      <CaseStudyDrawer
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
