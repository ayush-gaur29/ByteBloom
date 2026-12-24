import { motion } from 'framer-motion';
import { drawPath, fadeInUp, staggerContainer, VIEWPORT_CONFIG } from '../animations/variants';
import { WHY_PILLARS } from '../data/whyByteBloom';
import { SectionLabel } from './ui/SectionLabel';

export function WhyByteBloomSection() {
  return (
    <section
      id="why-bytebloom"
      className="relative overflow-hidden bg-[#C8FF00] py-24 text-[#0B1912] sm:py-32"
    >
      <div className="bg-grid-light pointer-events-none absolute inset-0 opacity-45" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Editorial Intro + Animated Connection Graphic */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="lg:col-span-5 lg:sticky lg:top-28"
          >
            <SectionLabel tone="lime">WHY BYTEBLOOM</SectionLabel>

            <h2 className="mt-5 font-display text-3xl font-bold leading-[1.06] tracking-tight text-[#0B1912] sm:text-5xl">
              Not just beautiful.
              <br />
              Built to perform.
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#0B1912]/80">
              We bridge creative direction with production-grade software
              engineering so every pixel is backed by speed, clarity, and
              long-term maintainability.
            </p>

            {/* Animated Connection Diagram: Creativity -> Technology -> Growth */}
            <div className="mt-8 rounded-3xl bg-[#0B1912] p-6 text-[#F5F7F2] shadow-2xl">
              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-[#93A89C]">
                <span>SYNERGY MODEL</span>
                <span className="text-[#C8FF00]">CONNECTED</span>
              </div>

              <svg
                viewBox="0 0 360 120"
                fill="none"
                aria-hidden="true"
                className="mt-4 w-full"
              >
                <motion.path
                  variants={drawPath}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_CONFIG}
                  d="M44 60 C95 20, 130 20, 180 60 C230 100, 265 100, 316 60"
                  stroke="#C8FF00"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="44" cy="60" r="10" fill="#185A38" stroke="#C8FF00" strokeWidth="2" />
                <circle cx="180" cy="60" r="10" fill="#185A38" stroke="#C8FF00" strokeWidth="2" />
                <circle cx="316" cy="60" r="10" fill="#C8FF00" />
              </svg>

              <div className="mt-2 grid grid-cols-3 text-center text-[11px] font-semibold">
                <span className="text-[#F5F7F2]">Creativity</span>
                <span className="text-[#C8FF00]">Technology</span>
                <span className="text-[#F5F7F2]">Business Growth</span>
              </div>
            </div>
          </motion.div>

          {/* Right Contrasting Dark-Green Pillars */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="grid gap-4 sm:grid-cols-2 lg:col-span-7"
          >
            {WHY_PILLARS.map((pillar, idx) => (
              <motion.article
                key={pillar.id}
                variants={fadeInUp}
                className={
                  idx === WHY_PILLARS.length - 1
                    ? 'rounded-2xl bg-[#0B1912] p-6 text-[#F5F7F2] sm:col-span-2'
                    : 'rounded-2xl bg-[#185A38] p-6 text-[#F5F7F2] transition-transform duration-300 hover:-translate-y-1'
                }
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#C8FF00]">
                    {pillar.index}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#C8FF00]" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#F5F7F2]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#F5F7F2]/80">
                  {pillar.description}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
