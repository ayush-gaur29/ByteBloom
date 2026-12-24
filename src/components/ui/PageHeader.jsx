import { motion } from 'framer-motion';
import { EASE_PREMIUM } from '../../animations/variants';
import { SectionLabel } from './SectionLabel';

export function PageHeader({ label, title, highlight, description }) {
  return (
    <section className="relative overflow-hidden border-b border-[#0B1912]/10 bg-[#F5F7F2] pt-36 pb-16 text-[#0B1912] sm:pt-44 sm:pb-20">
      <div className="bg-grid-light pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE_PREMIUM }}
          className="max-w-3xl"
        >
          <SectionLabel tone="light">{label}</SectionLabel>
          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-[#0B1912] sm:text-6xl">
            {title}{' '}
            {highlight && (
              <span className="inline-block rounded-xl bg-[#0B1912] px-3 py-0.5 text-[#C8FF00]">
                {highlight}
              </span>
            )}
          </h1>
          {description && (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#42594D] sm:text-lg">
              {description}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
