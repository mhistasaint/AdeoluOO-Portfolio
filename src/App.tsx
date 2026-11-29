import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import GlobalSpotlight from './components/GlobalSpotlight';
import Header from './components/Header';
import Hero from './components/Hero';
import MetricsStrip from './components/MetricsStrip';
import ServicesSection from './components/ServicesSection';
import ProjectGrid from './components/ProjectGrid';
import AboutExperience from './components/AboutExperience';
import ToolsStack from './components/ToolsStack';
import TestimonialsSection from './components/TestimonialsSection';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

import { ThemeProvider } from './context/ThemeContext';

export default function App() {
  // Initialize Lenis Smooth Scrolling (skipped for users who prefer reduced motion)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      anchors: { offset: -96 },
    });

    return () => lenis.destroy();
  }, []);

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="never">
        <div className="relative min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] font-sans selection:bg-[var(--accent-fill)] selection:text-[var(--bg-primary)] transition-colors duration-300">
          <GlobalSpotlight />
          <Header />
          <Hero />
          <MetricsStrip />
          <ServicesSection />
          <ProjectGrid />
          <AboutExperience />
          <ToolsStack />
          <TestimonialsSection />
          <FaqSection />
          <ContactSection />
          <Footer />
        </div>
      </MotionConfig>
    </ThemeProvider>
  );
}
