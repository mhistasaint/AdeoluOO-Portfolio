import { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, DollarSign, Award, Clock } from 'lucide-react';

interface MetricItem {
  id: string;
  label: string;
  value: string;
  valueHighlight?: {
    prefix?: string;
    neon: string;
    suffix?: string;
  };
  description: string;
  icon: typeof Layers;
}

const metrics: MetricItem[] = [
  {
    id: 'projects-handled',
    label: 'PROJECTS HANDLED',
    value: '100+',
    valueHighlight: {
      neon: '100+',
    },
    description: 'Delivered for clients & brands',
    icon: Layers,
  },
  {
    id: 'earnings',
    label: 'EARNINGS',
    value: '$2k+',
    valueHighlight: {
      prefix: '$',
      neon: '2',
      suffix: 'k+',
    },
    description: 'Total client engagement & commission volume',
    icon: DollarSign,
  },
  {
    id: 'trusted-brands',
    label: 'TRUSTED BRANDS',
    value: '10+',
    valueHighlight: {
      neon: '10+',
    },
    description: 'Collaborated across music, technology & design spaces',
    icon: Award,
  },
  {
    id: 'years-experience',
    label: 'YEARS OF EXPERIENCE',
    value: '6+',
    valueHighlight: {
      neon: '6+',
    },
    description: 'Crafting layout-driven visual systems & code',
    icon: Clock,
  },
];

export default function MetricsStrip() {
  const [activeMetricIndex, setActiveMetricIndex] = useState<number>(0);

  return (
    <section className="py-10 sm:py-16 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto">
      {/* ================= DESKTOP 4-COLUMN CARDS (lg:grid) ================= */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="hidden lg:grid lg:grid-cols-4 gap-5"
      >
        {metrics.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-fill)]/40 transition-all duration-300 flex flex-col justify-between min-h-[175px] group shadow-sm hover:shadow-md"
            >
              {/* Top row: Label + Muted icon badge */}
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono font-semibold tracking-wider text-[var(--text-secondary)] uppercase line-clamp-1">
                  {item.label}
                </span>
                <div className="w-8 h-8 rounded-full bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-muted)] group-hover:text-[var(--accent-text)] group-hover:border-[var(--accent-fill)]/40 transition-colors shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
              </div>

              {/* Big Stat Value */}
              <div className="my-3 text-4xl lg:text-5xl font-extrabold tracking-[-0.04em]">
                {item.valueHighlight ? (
                  <>
                    {item.valueHighlight.prefix && (
                      <span className="text-[var(--text-primary)]">{item.valueHighlight.prefix}</span>
                    )}
                    <span className="text-[var(--accent-text)]">
                      {item.valueHighlight.neon}
                    </span>
                    {item.valueHighlight.suffix && (
                      <span className="text-[var(--text-primary)]">{item.valueHighlight.suffix}</span>
                    )}
                  </>
                ) : (
                  <span className="text-[var(--accent-text)]">{item.value}</span>
                )}
              </div>

              {/* Description */}
              <p className="text-xs text-[var(--text-secondary)] font-medium leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          );
        })}
      </motion.div>

      {/* ================= MOBILE & TABLET STACKED HORIZONTAL BANDS (< 1024px) ================= */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="lg:hidden flex flex-col rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)] divide-y divide-[var(--border-subtle)] shadow-sm"
      >
        {metrics.map((item, index) => {
          const isActive = activeMetricIndex === index;

          return (
            <div
              key={item.id}
              onClick={() => setActiveMetricIndex(index)}
              className={`px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between gap-3 sm:gap-4 transition-all duration-300 cursor-pointer select-none ${
                isActive
                  ? 'bg-[#0E2414] dark:bg-[#0E2414] [html.light_&]:bg-[#E3F5E9] border-l-4 border-l-[#22FF00] dark:border-l-[#22FF00] [html.light_&]:border-l-[#15803D]'
                  : 'bg-transparent border-l-4 border-l-transparent hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              {/* Left Side: Label & Standout Green Figure */}
              <div className="flex flex-col items-start gap-0.5 min-w-0">
                <span className="text-[9px] sm:text-[10px] font-mono font-bold tracking-wider text-[var(--text-secondary)] uppercase truncate">
                  {item.label}
                </span>
                <span className="text-2xl sm:text-3xl font-black tracking-tight text-[#22FF00] dark:text-[#22FF00] [html.light_&]:text-[#15803D] leading-none">
                  {item.value}
                </span>
              </div>

              {/* Right Side: Concise 1-2 line supporting description */}
              <p className="text-[11px] sm:text-xs leading-snug text-right text-[var(--text-secondary)] max-w-[165px] sm:max-w-[220px]">
                {item.description}
              </p>
            </div>
          );
        })}
      </motion.div>
    </section>
  );
}
