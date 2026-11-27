import { useRef, type ReactNode, type PointerEvent } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';

interface MagneticButtonProps {
  href: string;
  children: ReactNode;
  className?: string;
  /** Portion of the cursor offset the button follows (0–1). */
  strength?: number;
  /** Extra px around the button that still "pulls" the cursor. */
  field?: number;
}

/**
 * CTA that is pulled toward the cursor and springs back on leave.
 * Only reacts to a real mouse (not touch/pen) and is disabled for reduced motion.
 */
export default function MagneticButton({
  href,
  children,
  className = '',
  strength = 0.35,
  field = 24,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springCfg = { stiffness: 180, damping: 14, mass: 0.25 };
  const sx = useSpring(x, springCfg);
  const sy = useSpring(y, springCfg);
  // Content drifts slightly further than the shell for a sense of depth.
  const cx = useTransform(sx, (v) => v * 0.35);
  const cy = useTransform(sy, (v) => v * 0.35);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType !== 'mouse' || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className="inline-block"
      style={{ padding: field, margin: -field }}
    >
      <motion.a
        href={href}
        style={{ x: sx, y: sy }}
        whileTap={reduceMotion ? undefined : { scale: 0.97 }}
        className={className}
      >
        <motion.span style={{ x: cx, y: cy }} className="inline-flex items-center gap-3">
          {children}
        </motion.span>
      </motion.a>
    </div>
  );
}
