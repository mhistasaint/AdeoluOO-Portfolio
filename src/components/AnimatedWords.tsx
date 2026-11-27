import { motion, useReducedMotion } from 'framer-motion';

export const WORD_SPRING = { type: 'spring', stiffness: 100, damping: 20 } as const;

interface AnimatedWordsProps {
  text: string;
  /** Delay (s) before the first word starts. */
  delay?: number;
  /** Delay (s) between consecutive words. */
  stagger?: number;
  className?: string;
}

/**
 * Splits text into words and springs each one in sequentially.
 * Visual-only (aria-hidden): the caller must render the full string for
 * assistive tech (e.g. an sr-only span) so screen readers don't read word fragments.
 */
export default function AnimatedWords({
  text,
  delay = 0,
  stagger = 0.05,
  className,
}: AnimatedWordsProps) {
  const reduceMotion = useReducedMotion();
  const words = text.split(' ');

  return (
    <span aria-hidden className={className}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`}>
          <motion.span
            className="inline-block will-change-transform"
            initial={reduceMotion ? false : { opacity: 0, y: '0.55em' }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...WORD_SPRING, delay: delay + i * stagger }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 && ' '}
        </span>
      ))}
    </span>
  );
}
