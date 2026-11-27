import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';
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
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [isHoveringCard, setIsHoveringCard] = useState(false);
  const gridContainerRef = useRef<HTMLDivElement>(null);

  // Floating "View Case Study" cursor pill tracking (viewport coords)
  const pillClientX = useMotionValue(-100);
  const pillClientY = useMotionValue(-100);

  // Spring physics for butter-smooth cursor following
  const springConfig = { damping: 25, stiffness: 350, mass: 0.2 };
  const cursorX = useSpring(pillClientX, springConfig);
  const cursorY = useSpring(pillClientY, springConfig);

  // Track global mouse position for floating pill
  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      pillClientX.set(e.clientX);
      pillClientY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleGlobalMouseMove);
    return () => window.removeEventListener('mousemove', handleGlobalMouseMove);
  }, [pillClientX, pillClientY]);

  // Mouse-tracking neon green spotlight across Projects area
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);
  const spotlightBg = useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(34, 255, 0, 0.08), transparent 80%)`;

  const handleSectionMouseMove = ({ currentTarget, clientX, clientY }: React.MouseEvent<HTMLElement>) => {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  };

  const handleSectionMouseLeave = () => {
    mouseX.set(-1000);
    mouseY.set(-1000);
  };

  // Filter projects based on active tab
  const filteredProjects =
    selectedCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  // Bento span calculation for visually balanced layout
  const getBentoClasses = (index: number) => {
    // 7/5 and 5/7 alternating spans for a striking Bento grid
    const pattern = index % 4;
    switch (pattern) {
      case 0:
        return 'lg:col-span-7 min-h-[420px]';
      case 1:
        return 'lg:col-span-5 min-h-[420px]';
      case 2:
        return 'lg:col-span-5 min-h-[420px]';
      case 3:
        return 'lg:col-span-7 min-h-[420px]';
      default:
        return 'lg:col-span-6 min-h-[420px]';
    }
  };

  return (
    <section
      id="work"
      onMouseMove={handleSectionMouseMove}
      onMouseLeave={handleSectionMouseLeave}
      className="relative py-24 px-6 max-w-7xl mx-auto border-t border-[#262626] overflow-hidden"
    >
      {/* Mouse-Tracking Subtle Green Spotlight Across Projects (behind and across cards) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{ background: spotlightBg }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
        style={{ background: spotlightBg }}
      />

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
        className="fixed pointer-events-none z-40 hidden md:flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#22FF00] text-[#0B0B0B] font-bold text-xs tracking-[-0.02em] shadow-[0_0_30px_rgba(34,255,0,0.6)] select-none"
      >
        <span>View Case Study</span>
        <ArrowUpRight className="w-3.5 h-3.5" />
      </motion.div>

      {/* Header & Category Filters */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
        <div className="space-y-3">
          <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.04em] text-white">
            Featured Works
          </h2>
          <p className="text-sm text-[#8E8E8E] max-w-lg leading-relaxed">
            A curated selection of high-precision brand systems, editorial layouts, and digital experiences engineered to convert.
          </p>
        </div>

        {/* Category Filter Tabs with Shared layoutId Active Pill */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-full bg-[#161616] border border-[#262626] backdrop-blur-sm self-start md:self-auto"
        >
          {CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`relative px-4 py-2 rounded-full text-xs font-semibold tracking-[-0.02em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22FF00] ${
                  isSelected ? 'text-[#0B0B0B]' : 'text-[#8E8E8E] hover:text-white'
                }`}
              >
                {/* Active Pill Indicator with layoutId */}
                {isSelected && (
                  <motion.div
                    layoutId="activeFilterPill"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#22FF00] shadow-[0_0_20px_rgba(34,255,0,0.4)]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bento Grid */}
      <div
        ref={gridContainerRef}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => {
            const bentoSpan = getBentoClasses(idx);
            return (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                onClick={() => setActiveProject(project)}
                onMouseEnter={() => setIsHoveringCard(true)}
                onMouseLeave={() => setIsHoveringCard(false)}
                className={`group relative rounded-3xl bg-[#161616] border border-[#262626] hover:border-[#22FF00]/50 transition-colors duration-500 overflow-hidden cursor-pointer flex flex-col justify-between ${bentoSpan}`}
              >
                {/* Background Image Container with Smooth Zoom */}
                <div className="absolute inset-0 overflow-hidden bg-[#111111]">
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    className="w-full h-full object-cover opacity-65 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700 ease-out"
                  />
                  {/* Gradients for obsidian immersion and typography contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/60 to-transparent opacity-95 group-hover:opacity-85 transition-opacity duration-500" />
                  <div className="absolute inset-0 bg-radial-at-t from-transparent via-[#0B0B0B]/40 to-[#0B0B0B]/90" />
                </div>

                {/* Card Top Meta Badges */}
                <div className="relative z-10 p-6 sm:p-8 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-[#0B0B0B]/85 backdrop-blur-md text-[#22FF00] border border-[#262626] group-hover:border-[#22FF00]/40 transition-colors">
                      {project.category}
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-[#0B0B0B]/85 backdrop-blur-md text-[#8E8E8E] border border-[#262626]">
                      {project.year}
                    </span>
                  </div>

                  <div className="w-10 h-10 rounded-full bg-[#0B0B0B]/85 backdrop-blur-md border border-[#262626] text-white flex items-center justify-center group-hover:bg-[#22FF00] group-hover:text-[#0B0B0B] group-hover:border-[#22FF00] transition-all duration-300 shadow-lg">
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>

                {/* Card Bottom Content */}
                <div className="relative z-10 p-6 sm:p-8 space-y-3">
                  {project.client && (
                    <div className="text-xs font-mono text-[#8E8E8E] tracking-wider uppercase">
                      {project.client}
                    </div>
                  )}

                  <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.04em] text-white group-hover:text-[#22FF00] transition-colors duration-300">
                    {project.title}
                  </h3>

                  <p className="text-sm text-[#A3A3A3] line-clamp-2 max-w-xl leading-relaxed">
                    {project.summary}
                  </p>

                  {/* Deliverables Pills */}
                  <div className="pt-2 flex flex-wrap gap-1.5">
                    {project.deliverables.slice(0, 3).map((item, dIdx) => (
                      <span
                        key={dIdx}
                        className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-[#0B0B0B]/80 text-[#8E8E8E] border border-[#262626] backdrop-blur-sm"
                      >
                        {item}
                      </span>
                    ))}
                    {project.deliverables.length > 3 && (
                      <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-[#0B0B0B]/80 text-[#22FF00] border border-[#262626]">
                        +{project.deliverables.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Case Study Slide-over Drawer */}
      <CaseStudyDrawer
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
