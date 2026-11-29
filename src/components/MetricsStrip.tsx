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
  return (
    <section className="py-10 sm:py-16 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5"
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
              className="p-3 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-fill)]/40 transition-all duration-300 flex flex-col justify-between min-h-[120px] sm:min-h-[160px] md:min-h-[175px] group shadow-sm hover:shadow-md"
            >
              {/* Top row: Label + Muted icon badge */}
              <div className="flex items-center justify-between gap-1.5 sm:gap-2">
                <span className="text-[9px] sm:text-[11px] font-mono font-semibold tracking-wider text-[var(--text-secondary)] uppercase line-clamp-1">
                  {item.label}
                </span>
                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-muted)] group-hover:text-[var(--accent-text)] group-hover:border-[var(--accent-fill)]/40 transition-colors shrink-0">
                  <Icon className="w-3 h-3 sm:w-4 sm:h-4" />
                </div>
              </div>

              {/* Big Stat Value */}
              <div className="my-1 sm:my-3 text-xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-[-0.04em]">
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
              <p className="text-[10px] sm:text-xs text-[var(--text-secondary)] font-medium leading-tight sm:leading-relaxed line-clamp-2 sm:line-clamp-none">
                {item.description}
              </p>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
