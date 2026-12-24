import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, VIEWPORT_CONFIG } from '../animations/variants';
import { PROCESS_STEPS } from '../data/process';
import { SectionLabel } from './ui/SectionLabel';

export function ProcessSection() {
  return (
    <section
      id="process"
      className="relative overflow-hidden bg-[#F5F7F2] py-24 text-[#0B1912] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="max-w-2xl"
        >
          <SectionLabel tone="light">OUR PROCESS</SectionLabel>
          <h2 className="mt-5 font-display text-3xl font-bold leading-[1.08] tracking-tight text-[#0B1912] sm:text-5xl">
            From the first idea to the{' '}
            <span className="text-[#185A38]">final experience.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#42594D]">
            A structured, transparent workflow engineered to move smoothly from
            early strategy to production launch and continuous growth.
          </p>
        </motion.div>

        {/* Timeline Grid (Horizontal progression on desktop, vertical on mobile) */}
        <div className="relative mt-16">
          {/* Connecting Line (Desktop) */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ originX: 0 }}
            aria-hidden="true"
            className="absolute left-0 right-0 top-7 hidden h-[2px] bg-[#0B1912]/15 lg:block"
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-6 lg:gap-5"
          >
            {PROCESS_STEPS.map((item) => (
              <motion.div
                key={item.step}
                variants={fadeInUp}
                className="group relative flex gap-5 border-l-2 border-[#0B1912]/15 pl-6 lg:flex-col lg:gap-0 lg:border-l-0 lg:pl-0"
              >
                {/* Step Marker */}
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#0B1912]/15 bg-[#0B1912] font-mono text-sm font-bold text-[#C8FF00] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#185A38]">
                  {item.step}
                </div>

                <div className="lg:mt-6">
                  <h3 className="font-display text-xl font-bold text-[#0B1912]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-[#0B1912]/85">
                    {item.description}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#42594D]">
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
