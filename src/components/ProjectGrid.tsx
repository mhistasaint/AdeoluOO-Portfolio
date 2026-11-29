import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import {
  projectsData,
  CATEGORIES,
  type Project,
  type ProjectCategory,
} from '../data/projects';
import CaseStudyDrawer from './CaseStudyDrawer';

export default function ProjectGrid() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);
  const [isHoveringCard, setIsHoveringCard] = useState(false);

  // Floating cursor pill tracking for desktop
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const springConfig = { damping: 25, stiffness: 350, mass: 0.2 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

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

  const totalProjects = filteredProjects.length;

  // Reset active index when category changes
  const handleCategorySelect = (category: ProjectCategory) => {
    setSelectedCategory(category);
    setActiveProjectIndex(0);
  };

  // Safe active project reference
  const currentActiveProject =
    filteredProjects[Math.min(activeProjectIndex, Math.max(0, totalProjects - 1))] ||
    filteredProjects[0];

  // Container refs for tracking cards in view
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mobileCardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Track which card is closest to center of viewport
  useEffect(() => {
    const handleScroll = () => {
      if (filteredProjects.length === 0) return;

      const viewportCenter = window.innerHeight / 2;
      let closestIdx = 0;
      let minDistance = Infinity;

      const activeRefs = window.innerWidth >= 1024 ? cardRefs.current : mobileCardRefs.current;

      activeRefs.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const cardCenter = rect.top + rect.height / 2;
        const distance = Math.abs(viewportCenter - cardCenter);
        if (distance < minDistance) {
          minDistance = distance;
          closestIdx = idx;
        }
      });

      setActiveProjectIndex(closestIdx);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [filteredProjects]);

  return (
    <section
      id="work"
      className="relative py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto border-t border-[var(--border-subtle)]"
    >
      {/* Floating "→ View project" Cursor Pill for Desktop */}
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
        className="fixed pointer-events-none z-50 hidden lg:flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--accent-fill)] text-[var(--bg-primary)] font-bold text-xs tracking-[-0.02em] shadow-xl select-none"
      >
        <span>→ View project</span>
        <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
      </motion.div>

      {/* ================= Centered Section Intro & Category Filter Bar ================= */}
      <div className="flex flex-col items-center text-center mb-12 sm:mb-16 md:mb-20 space-y-4">
        {/* Centered Heading with Dynamic Superscript Count */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.04em] text-[var(--text-primary)] inline-flex items-start justify-center gap-1.5">
          <span>Featured projects</span>
          <span className="text-sm sm:text-base font-mono font-semibold text-[var(--accent-text)] tracking-normal mt-0.5 sm:mt-1">
            ({String(totalProjects).padStart(2, '0')})
          </span>
        </h2>

        {/* Short 2-line Subtitle */}
        <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-xl leading-relaxed">
          Curated visual identities, editorial monographs, and responsive digital interfaces
          engineered with uncompromising attention to typography and structure.
        </p>

        {/* Clean Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center justify-center gap-1.5 p-1 sm:p-1.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] backdrop-blur-sm max-w-full overflow-x-auto shadow-sm mt-2"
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
                className={`relative px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-semibold tracking-[-0.02em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-fill)] cursor-pointer ${
                  isSelected
                    ? 'text-[var(--bg-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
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

      {/* ================= DESKTOP SCROLL-DRIVEN SPLIT LAYOUT (lg:grid) ================= */}
      <div className="hidden lg:grid lg:grid-cols-12 lg:gap-12 items-start relative">
        {/* Left Sticky Project Details Column (lg:col-span-5) */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 lg:h-[calc(100vh-9rem)] flex flex-col justify-between py-4 pr-4">
          <AnimatePresence mode="wait">
            {currentActiveProject && (
              <motion.div
                key={currentActiveProject.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="h-full flex flex-col justify-between"
              >
                {/* Top: Category + Year Indicator with green accent dot */}
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[var(--accent-fill)] animate-pulse" />
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[var(--accent-text)]">
                    {currentActiveProject.category}
                  </span>
                  <span className="text-xs font-mono text-[var(--text-muted)]">•</span>
                  <span className="text-xs font-mono text-[var(--text-secondary)]">
                    {currentActiveProject.year}
                  </span>
                </div>

                {/* Middle: Large Bold Title and 2-3 Line Summary */}
                <div className="my-auto space-y-4 py-8">
                  <h3 className="text-3xl xl:text-4xl font-bold tracking-[-0.03em] text-[var(--text-primary)] leading-[1.15]">
                    {currentActiveProject.title}
                  </h3>
                  <p className="text-sm xl:text-base text-[var(--text-secondary)] leading-relaxed line-clamp-3">
                    {currentActiveProject.summary}
                  </p>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveModalProject(currentActiveProject)}
                      className="inline-flex items-center gap-2 text-xs font-bold text-[var(--accent-text)] hover:underline uppercase tracking-wider group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent-fill)]"
                    >
                      <span>Explore Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>

                {/* Bottom: 2-3 Clean Key Highlights/Metrics in Bold Green Typography */}
                <div className="pt-6 border-t border-[var(--border-subtle)] space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    {currentActiveProject.metrics && (
                      <div>
                        <div className="text-xl xl:text-2xl font-black text-[var(--accent-text)] tracking-tight">
                          {currentActiveProject.metrics.split(' ')[0]}
                        </div>
                        <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)] mt-0.5 line-clamp-1">
                          {currentActiveProject.metrics.split(' ').slice(1).join(' ') || 'Key Metric'}
                        </div>
                      </div>
                    )}

                    <div>
                      <div className="text-xl xl:text-2xl font-black text-[var(--accent-text)] tracking-tight">
                        {currentActiveProject.deliverables?.length || 5}+
                      </div>
                      <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)] mt-0.5">
                        Deliverables
                      </div>
                    </div>
                  </div>

                  {/* Client Subtext */}
                  <p className="text-[11px] font-mono text-[var(--text-muted)] truncate">
                    Client: {currentActiveProject.client}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Vertical Scrolling Project Stack (lg:col-span-7) */}
        <div className="lg:col-span-7 flex flex-col gap-10">
          {filteredProjects.map((project, idx) => {
            const isActive = idx === activeProjectIndex;

            return (
              <div
                key={project.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                onClick={() => setActiveModalProject(project)}
                onMouseEnter={() => setIsHoveringCard(true)}
                onMouseLeave={() => setIsHoveringCard(false)}
                className="cursor-pointer transition-all duration-500 ease-out"
                style={{
                  opacity: isActive ? 1 : 0.35,
                  transform: isActive ? 'scale(1)' : 'scale(0.98)',
                }}
              >
                <div className="aspect-[16/10] w-full rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-xl relative group">
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)]/40 via-transparent to-transparent pointer-events-none" />

                  {/* Corner Index Tag */}
                  <div className="absolute bottom-4 right-4 px-3 py-1 rounded-md bg-[var(--bg-primary)]/85 backdrop-blur-md border border-[var(--border-subtle)] font-mono text-xs text-[var(--text-secondary)]">
                    {String(idx + 1).padStart(2, '0')} / {String(totalProjects).padStart(2, '0')}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ================= MOBILE & TABLET STICKY SCROLL-DRIVEN LAYOUT (< 1024px) ================= */}
      <div className="lg:hidden">
        {/* Sticky Top Project Brief Bar */}
        <div className="sticky top-16 z-30 -mx-4 sm:-mx-6 px-4 sm:px-6 py-3 border-b transition-colors duration-300 backdrop-blur-xl bg-[#0B0B0B]/88 border-[#262626] dark:bg-[#0B0B0B]/88 dark:border-[#262626] [html.light_&]:bg-[#F8F9FA]/90 [html.light_&]:border-[#E2E8F0]">
          <AnimatePresence mode="wait">
            {currentActiveProject && (
              <motion.div
                key={currentActiveProject.id}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.25 }}
                className="flex items-center justify-between gap-3"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-[10px] font-mono text-[var(--accent-text)] uppercase tracking-wider mb-0.5">
                    <span>{currentActiveProject.category}</span>
                    <span>•</span>
                    <span>{currentActiveProject.year}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)] truncate">
                    {currentActiveProject.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[var(--text-secondary)] line-clamp-1">
                    {currentActiveProject.summary}
                  </p>
                </div>

                {/* Compact View project → Pill Button */}
                <button
                  type="button"
                  onClick={() => setActiveModalProject(currentActiveProject)}
                  className="px-3.5 py-1.5 rounded-full font-bold text-xs tracking-tight shrink-0 transition-all active:scale-95 bg-[var(--accent-fill)] text-[var(--bg-primary)] shadow-sm flex items-center gap-1"
                >
                  <span>View</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Scroll-Focused Project Image Cards Stack */}
        <div className="flex flex-col gap-6 pt-6">
          {filteredProjects.map((project, idx) => {
            const isActive = idx === activeProjectIndex;

            return (
              <div
                key={project.id}
                ref={(el) => {
                  mobileCardRefs.current[idx] = el;
                }}
                onClick={() => setActiveModalProject(project)}
                className="cursor-pointer transition-all duration-500 ease-out"
                style={{
                  opacity: isActive ? 1 : 0.35,
                  transform: isActive ? 'scale(1)' : 'scale(0.97)',
                }}
              >
                <div className="aspect-[16/10] w-full rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-lg relative">
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)]/40 via-transparent to-transparent pointer-events-none" />

                  {/* Mobile Card Bottom Info Overlay */}
                  <div className="absolute bottom-3 inset-x-3 flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-md bg-[var(--bg-primary)]/85 backdrop-blur-md border border-[var(--border-subtle)] text-[10px] font-mono text-[var(--text-secondary)]">
                      {String(idx + 1).padStart(2, '0')} / {String(totalProjects).padStart(2, '0')}
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-[var(--accent-fill)] text-[var(--bg-primary)] text-[10px] font-bold">
                      Tap to open
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Case Study Slide-over Drawer */}
      <CaseStudyDrawer
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
}
