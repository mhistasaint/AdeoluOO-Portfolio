import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import GlobalSpotlight from './components/GlobalSpotlight';
import Header from './components/Header';
import Hero from './components/Hero';
import MetricsStrip from './components/MetricsStrip';
import ProjectGrid from './components/ProjectGrid';
import AboutExperience from './components/AboutExperience';
import ToolsStack from './components/ToolsStack';
import TestimonialsSection from './components/TestimonialsSection';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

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
    <MotionConfig reducedMotion="never">
      <div className="relative min-h-screen bg-[#0B0B0B] text-[#FFFFFF] font-sans selection:bg-[#22FF00] selection:text-[#0B0B0B]">
        <GlobalSpotlight />
        <Header />
        <Hero />
        <MetricsStrip />
        <ProjectGrid />
        <AboutExperience />
        <ToolsStack />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
        <Footer />
      </div>
    </MotionConfig>
  );
}
