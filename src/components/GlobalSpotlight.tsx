import { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

export default function GlobalSpotlight() {
  const { theme } = useTheme();
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  // Smooth, organic trailing physics
  const springConfig = { damping: 28, stiffness: 300, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const darkSpotlightBg = useMotionTemplate`radial-gradient(550px circle at ${smoothX}px ${smoothY}px, rgba(34, 197, 94, 0.16) 0%, rgba(34, 197, 94, 0.06) 35%, transparent 75%)`;
  const lightSpotlightBg = useMotionTemplate`radial-gradient(550px circle at ${smoothX}px ${smoothY}px, rgba(21, 128, 61, 0.08) 0%, rgba(21, 128, 61, 0.03) 35%, transparent 75%)`;

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      aria-hidden="true"
      className={`fixed inset-0 pointer-events-none z-[70] overflow-hidden transition-all duration-300 ${
        theme === 'light' ? 'mix-blend-multiply' : 'mix-blend-screen'
      }`}
      style={{ background: theme === 'light' ? lightSpotlightBg : darkSpotlightBg }}
    />
  );
}
