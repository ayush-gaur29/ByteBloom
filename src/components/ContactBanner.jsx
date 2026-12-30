import { motion } from 'framer-motion';
import { fadeInUp, VIEWPORT_CONFIG } from '../animations/variants';
import { Button } from './ui/Button';
import { SectionLabel } from './ui/SectionLabel';

export function ContactBanner() {
  return (
    <section className="relative overflow-hidden bg-[#ECF0E6] py-16 text-[#0B1912] sm:py-20">
      <div className="bg-grid-light pointer-events-none absolute inset-0 opacity-50" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="flex flex-col justify-between gap-8 rounded-3xl border border-[#0B1912]/12 bg-[#C8FF00] p-8 shadow-[0_20px_50px_rgba(11,25,18,0.08)] sm:p-12 lg:flex-row lg:items-center"
        >
          <div className="max-w-2xl">
            <SectionLabel tone="lime">START A CONVERSATION</SectionLabel>
            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.06] tracking-tight text-[#0B1912] sm:text-4xl">
              Have an idea? Let&apos;s make it bloom.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#0B1912]/80 sm:text-base">
              Whether you need a website, a mobile app UI, or a complete digital
              solution, share your brief and let&apos;s build something meaningful.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <Button to="/contact" variant="forest">
              Start a Project
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
