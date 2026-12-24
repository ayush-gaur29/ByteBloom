import { motion } from 'framer-motion';
import { drawPath, fadeInUp, staggerContainer, VIEWPORT_CONFIG } from '../animations/variants';
import { STUDIO_PRINCIPLES } from '../data/studio';
import { SectionLabel } from './ui/SectionLabel';

export function StudioIntroSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#F5F7F2] py-24 text-[#0B1912] sm:py-32"
    >
      <div className="bg-grid-light pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
          {/* Left Editorial Statement + Custom Abstract SVG Composition */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="lg:col-span-6"
          >
            <SectionLabel tone="light">WHO WE ARE</SectionLabel>

            <h2 className="mt-6 font-display text-3xl font-bold leading-[1.08] tracking-tight text-[#0B1912] sm:text-5xl">
              Creative thinking.
              <br />
              Technical precision.
              <br />
              <span className="inline-block rounded-lg bg-[#0B1912] px-3 py-1 text-[#C8FF00] mt-1">
                Digital growth.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#42594D] sm:text-lg">
              ByteBloom Studio brings design and development together to create
              meaningful digital solutions for modern businesses.
            </p>

            {/* Custom Architectural SVG Composition */}
            <div className="mt-10 overflow-hidden rounded-2xl border border-[#0B1912]/12 bg-[#0B1912] p-6 text-[#F5F7F2]">
              <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-[#93A89C]">
                <span>STUDIO MATRIX // 01</span>
                <span className="text-[#C8FF00]">DESIGN × CODE</span>
              </div>
              <svg
                viewBox="0 0 480 180"
                fill="none"
                aria-hidden="true"
                className="mt-4 w-full"
              >
                <motion.path
                  variants={drawPath}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_CONFIG}
                  d="M20 150 C90 150, 110 40, 190 40 C270 40, 270 140, 350 140 C410 140, 430 60, 460 30"
                  stroke="#C8FF00"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <motion.path
                  variants={drawPath}
                  custom={0.2}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_CONFIG}
                  d="M20 110 C110 110, 150 90, 240 90 C330 90, 370 45, 460 45"
                  stroke="#185A38"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                />
                <circle cx="190" cy="40" r="5" fill="#C8FF00" />
                <circle cx="350" cy="140" r="5" fill="#F5F7F2" />
                <circle cx="460" cy="30" r="6" fill="#C8FF00" />
              </svg>
            </div>
          </motion.div>

          {/* Right Editorial Principles List (Non-card editorial rows) */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="lg:col-span-6 lg:pl-8"
          >
            <div className="divide-y divide-[#0B1912]/12 border-y border-[#0B1912]/12">
              {STUDIO_PRINCIPLES.map((principle) => (
                <motion.div
                  key={principle.id}
                  variants={fadeInUp}
                  className="group py-8 transition-colors first:pt-6 last:pb-6"
                >
                  <div className="flex items-start gap-5 sm:gap-7">
                    <span className="font-mono text-sm font-semibold text-[#185A38] transition-colors group-hover:text-[#0B1912]">
                      /{principle.number}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-bold tracking-tight text-[#0B1912] transition-transform duration-300 group-hover:translate-x-1 sm:text-[1.75rem]">
                        {principle.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#42594D] sm:text-base">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
