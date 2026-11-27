import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  brand: string;
  projectType: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: 'testimonial-1',
    quote:
      'Adeolu transformed our fragmented product identity into an institutional powerhouse. The typography and layout precision gave our platform an immediate aura of trust that directly accelerated our $240M TVL milestone.',
    author: 'Viktor Lindqvist',
    role: 'Co-Founder & Head of Product',
    brand: 'Krypton Labs GmbH',
    projectType: 'Brand Identity System',
    rating: 5,
  },
  {
    id: 'testimonial-2',
    quote:
      'Working with Adeolu is an exercise in absolute clarity. His understanding of editorial grids and brutalist materiality created a monograph that sold out within days. An unmatched eye for tactile layout design.',
    author: 'Elena Rostova',
    role: 'Executive Curator & Publisher',
    brand: 'Atelier Brutaliste',
    projectType: 'Editorial & Monograph Print',
    rating: 5,
  },
  {
    id: 'testimonial-3',
    quote:
      'No fluff, zero generic templates. Adeolu distilled our complex autonomous AI workflows into a razor-sharp, zero-latency visual design system. The execution was on time, fearless, and globally premium.',
    author: 'Marcus Chen',
    role: 'Chief Technology Officer',
    brand: 'Synthetix AI Systems',
    projectType: 'Visual Strategy & Interface',
    rating: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto border-t border-[#262626]">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="space-y-16"
      >
        {/* Section Header */}
        <div className="space-y-4">
          <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.04em] text-white">
            Client Words &amp; Impact
          </h2>
          <p className="text-sm text-[#8E8E8E] max-w-2xl leading-relaxed">
            Direct feedback from founders, publication directors, and technology executives who trusted the studio with their visual authority.
          </p>
        </div>

        {/* 3-Column Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              className="p-8 rounded-3xl bg-[#161616] border border-[#262626] hover:border-[#22FF00]/40 transition-all duration-300 flex flex-col justify-between space-y-6 group shadow-xl relative overflow-hidden"
            >
              {/* Top Row: Neon Quote Mark & Star Rating */}
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-2xl bg-[#111111] border border-[#262626] flex items-center justify-center text-[#22FF00] group-hover:scale-110 transition-transform shadow-md">
                  <Quote className="w-5 h-5 fill-[#22FF00]/10" />
                </div>
                <div className="flex items-center gap-1 text-[#22FF00]">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#22FF00]" />
                  ))}
                </div>
              </div>

              {/* Quote Content */}
              <p className="text-sm text-[#F5F5F5] leading-relaxed font-normal italic">
                &ldquo;{item.quote}&rdquo;
              </p>

              {/* Author Info & Project Type */}
              <div className="pt-4 border-t border-[#262626] space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#22FF00] px-2.5 py-0.5 rounded bg-[#111111] border border-[#262626]">
                    {item.projectType}
                  </span>
                </div>

                <div className="space-y-0.5">
                  <div className="text-sm font-bold text-white tracking-tight">
                    {item.author}
                  </div>
                  <div className="text-xs text-[#8E8E8E]">
                    {item.role} • <span className="text-[#A3A3A3]">{item.brand}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
