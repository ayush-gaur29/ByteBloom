import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { EASE_PREMIUM, fadeInUp, VIEWPORT_CONFIG } from '../animations/variants';
import { PROCESS_STEPS } from '../data/process';
import { cn } from '../utils/cn';
import { Button } from './ui/Button';
import { SectionLabel } from './ui/SectionLabel';

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = PROCESS_STEPS[activeIndex];
  const progressPercent = (activeIndex / (PROCESS_STEPS.length - 1)) * 100;

  return (
    <section
      id="process"
      className="relative overflow-hidden bg-[#ECF0E6] py-20 text-[#0B1912] sm:py-28"
    >
      <div className="bg-grid-light pointer-events-none absolute inset-0 opacity-50" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <SectionLabel tone="light">SIX-STAGE WORKFLOW</SectionLabel>
            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.08] tracking-tight text-[#0B1912] sm:text-5xl">
              How every project{' '}
              <span className="inline-block rounded-lg bg-[#0B1912] px-2.5 py-0.5 text-[#C8FF00]">
                comes to life.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
              disabled={activeIndex === 0}
              aria-label="Previous stage"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0B1912]/15 bg-white text-[#0B1912] transition-colors hover:bg-[#0B1912] hover:text-[#C8FF00] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <span className="font-mono text-xs font-semibold text-[#42594D]">
              Stage {activeStep.step} / 0{PROCESS_STEPS.length}
            </span>
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => Math.min(PROCESS_STEPS.length - 1, prev + 1))
              }
              disabled={activeIndex === PROCESS_STEPS.length - 1}
              aria-label="Next stage"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0B1912]/15 bg-white text-[#0B1912] transition-colors hover:bg-[#0B1912] hover:text-[#C8FF00] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>

        {/* Interactive Stage Selector Track */}
        <div className="relative mt-14">
          {/* Animated Progress Line (Desktop) */}
          <div
            aria-hidden="true"
            className="absolute left-7 right-7 top-7 hidden h-[2px] bg-[#0B1912]/12 lg:block"
          >
            <motion.div
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.45, ease: EASE_PREMIUM }}
              className="h-full bg-[#185A38]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
            {PROCESS_STEPS.map((item, idx) => {
              const isActive = idx === activeIndex;
              const isCompleted = idx < activeIndex;

              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    'group relative flex flex-col items-start rounded-2xl border p-4 text-left transition-all duration-300 cursor-pointer',
                    isActive
                      ? 'border-[#0B1912] bg-[#0B1912] text-[#F5F7F2] shadow-[0_16px_36px_rgba(11,25,18,0.16)]'
                      : 'border-[#0B1912]/10 bg-white/85 text-[#0B1912] hover:-translate-y-0.5 hover:border-[#185A38]/40'
                  )}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={cn(
                        'relative z-10 flex h-10 w-10 items-center justify-center rounded-xl font-mono text-xs font-bold transition-colors',
                        isActive
                          ? 'bg-[#C8FF00] text-[#0B1912]'
                          : isCompleted
                            ? 'bg-[#185A38] text-[#C8FF00]'
                            : 'bg-[#ECF0E6] text-[#0B1912]'
                      )}
                    >
                      {item.step}
                    </span>
                    {isCompleted && (
                      <CheckCircle2 className="h-4 w-4 text-[#185A38]" />
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-base font-bold sm:text-lg">
                    {item.title}
                  </h3>
                  <p
                    className={cn(
                      'mt-1 line-clamp-2 text-xs leading-relaxed',
                      isActive ? 'text-[#93A89C]' : 'text-[#42594D]'
                    )}
                  >
                    {item.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Stage Spotlight Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep.step}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: EASE_PREMIUM }}
            className="mt-8 grid items-center gap-8 rounded-3xl border border-[#0B1912]/12 bg-white p-7 shadow-[0_18px_45px_rgba(11,25,18,0.06)] sm:p-10 lg:grid-cols-12"
          >
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-[#0B1912] px-3 py-1 font-mono text-xs font-bold text-[#C8FF00]">
                  STAGE {activeStep.step}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#185A38]/25 bg-[#ECF0E6] px-3 py-1 font-mono text-xs font-semibold text-[#185A38]">
                  <Clock className="h-3.5 w-3.5" />
                  Timeline: {activeStep.timeline}
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-[#0B1912] sm:text-4xl">
                {activeStep.title}
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#42594D] sm:text-base">
                {activeStep.detail}
              </p>

              <div className="mt-6">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#185A38]">
                  Key Deliverables
                </p>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-3">
                  {activeStep.deliverables.map((deliverable) => (
                    <li
                      key={deliverable}
                      className="flex items-start gap-2 rounded-xl border border-[#0B1912]/10 bg-[#F5F7F2] px-3.5 py-2.5 text-xs font-medium text-[#0B1912]"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#185A38]" />
                      <span>{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col items-start gap-4 border-t border-[#0B1912]/10 pt-6 lg:col-span-4 lg:items-end lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div className="w-full rounded-2xl bg-[#F5F7F2] p-4 font-mono text-xs text-[#42594D]">
                <div className="flex items-center justify-between">
                  <span>JOURNEY PROGRESS</span>
                  <span className="font-bold text-[#185A38]">
                    {Math.round(((activeIndex + 1) / PROCESS_STEPS.length) * 100)}%
                  </span>
                </div>
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#0B1912]/10">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: `${((activeIndex + 1) / PROCESS_STEPS.length) * 100}%`,
                    }}
                    transition={{ duration: 0.4, ease: EASE_PREMIUM }}
                    className="h-full rounded-full bg-[#0B1912]"
                  />
                </div>
              </div>

              <Button to="/contact" variant="forest" className="w-full justify-center lg:w-auto">
                Start Your Project
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
