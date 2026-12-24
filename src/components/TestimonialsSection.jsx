import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { fadeInUp, staggerContainer, VIEWPORT_CONFIG } from '../animations/variants';
import { TESTIMONIALS } from '../data/testimonials';
import { SectionLabel } from './ui/SectionLabel';

export function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden bg-[#F5F7F2] py-24 text-[#0B1912] sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end"
        >
          <div>
            <SectionLabel tone="light">TESTIMONIALS</SectionLabel>
            <h2 className="mt-5 font-display text-3xl font-bold leading-[1.08] tracking-tight text-[#0B1912] sm:text-5xl">
              Experiences that{' '}
              <span className="text-[#185A38]">speak for themselves.</span>
            </h2>
          </div>
          <span className="inline-flex w-fit rounded-full border border-[#0B1912]/15 bg-white px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#42594D]">
            Demonstration Layout • Sample Content
          </span>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3"
        >
          {TESTIMONIALS.map((item) => (
            <motion.article
              key={item.id}
              variants={fadeInUp}
              className="flex flex-col justify-between rounded-3xl border border-[#0B1912]/12 bg-white p-7 shadow-[0_12px_36px_rgba(11,25,18,0.04)] transition-transform duration-300 hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1912] text-[#C8FF00]">
                    <Quote className="h-4 w-4" />
                  </span>
                  <span className="rounded-full bg-[#F5F7F2] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#42594D]">
                    Sample Review
                  </span>
                </div>

                <p className="mt-6 text-sm leading-relaxed text-[#0B1912]/85 sm:text-base">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-8 border-t border-[#0B1912]/10 pt-5">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#185A38] font-display text-xs font-bold text-[#C8FF00]">
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm font-bold text-[#0B1912]">
                      {item.clientName}
                    </p>
                    <p className="truncate text-xs text-[#42594D]">{item.company}</p>
                  </div>
                </div>
                <p className="mt-3 font-mono text-[11px] text-[#185A38]">
                  Project: {item.project}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
