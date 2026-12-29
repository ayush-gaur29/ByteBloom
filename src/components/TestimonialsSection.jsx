import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { EASE_PREMIUM, fadeInUp, VIEWPORT_CONFIG } from '../animations/variants';
import { TESTIMONIALS } from '../data/testimonials';
import { cn } from '../utils/cn';
import { SectionLabel } from './ui/SectionLabel';

const SWIPE_THRESHOLD = 60;

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const total = TESTIMONIALS.length;

  const goTo = (nextIndex, dir) => {
    setDirection(dir);
    setActiveIndex(((nextIndex % total) + total) % total);
  };

  const handleNext = () => goTo(activeIndex + 1, 1);
  const handlePrev = () => goTo(activeIndex - 1, -1);

  const handleDragEnd = (_event, info) => {
    if (info.offset.x < -SWIPE_THRESHOLD || info.velocity.x < -300) {
      handleNext();
    } else if (info.offset.x > SWIPE_THRESHOLD || info.velocity.x > 300) {
      handlePrev();
    }
  };

  const current = TESTIMONIALS[activeIndex];
  const nextPreview = TESTIMONIALS[(activeIndex + 1) % total];

  return (
    <section className="relative overflow-hidden bg-[#F5F7F2] py-24 text-[#0B1912] sm:py-32">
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
            <SectionLabel tone="light">TESTIMONIALS</SectionLabel>
            <h2 className="mt-5 font-display text-3xl font-bold leading-[1.08] tracking-tight text-[#0B1912] sm:text-5xl">
              Experiences that{' '}
              <span className="text-[#185A38]">speak for themselves.</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#0B1912]/15 bg-white text-[#0B1912] transition-colors hover:bg-[#0B1912] hover:text-[#C8FF00] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <span className="font-mono text-xs font-semibold text-[#42594D]">
              0{activeIndex + 1} / 0{total}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#0B1912]/15 bg-white text-[#0B1912] transition-colors hover:bg-[#0B1912] hover:text-[#C8FF00] cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>

        {/* Swipable Card Deck */}
        <div className="relative mt-14 mx-auto max-w-4xl">
          {/* Peeking Next Card Behind */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 -bottom-3 top-4 hidden rounded-3xl border border-[#0B1912]/10 bg-[#ECF0E6]/90 p-8 opacity-80 sm:block"
          >
            <p className="line-clamp-2 text-sm text-[#42594D]/60">
              &ldquo;{nextPreview.quote}&rdquo;
            </p>
          </div>

          {/* Active Draggable / Swipable Card */}
          <div className="relative min-h-[290px] sm:min-h-[270px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.article
                key={current.id}
                custom={direction}
                variants={{
                  enter: (dir) => ({
                    x: dir > 0 ? 90 : -90,
                    opacity: 0,
                    scale: 0.96,
                    rotate: dir > 0 ? 2 : -2,
                  }),
                  center: {
                    x: 0,
                    opacity: 1,
                    scale: 1,
                    rotate: 0,
                  },
                  exit: (dir) => ({
                    x: dir > 0 ? -110 : 110,
                    opacity: 0,
                    scale: 0.95,
                    rotate: dir > 0 ? -2 : 2,
                  }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.38, ease: EASE_PREMIUM }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.45}
                onDragEnd={handleDragEnd}
                whileDrag={{ scale: 0.985, cursor: 'grabbing' }}
                className="relative z-10 flex cursor-grab flex-col justify-between rounded-3xl border border-[#0B1912]/12 bg-white p-7 shadow-[0_20px_55px_rgba(11,25,18,0.08)] select-none sm:p-10"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1912] text-[#C8FF00]">
                      <Quote className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-[#F5F7F2] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#42594D]">
                      Drag or Swipe →
                    </span>
                  </div>

                  <p className="mt-6 text-base leading-relaxed text-[#0B1912]/90 sm:text-xl">
                    &ldquo;{current.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-8 flex flex-col justify-between gap-4 border-t border-[#0B1912]/10 pt-5 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-3.5">
                    {current.avatar ? (
                      <img
                        src={current.avatar}
                        alt={current.clientName}
                        className="h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-[#185A38]/25"
                      />
                    ) : (
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#185A38] font-display text-xs font-bold text-[#C8FF00]">
                        {current.initials}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-bold text-[#0B1912] sm:text-base">
                        {current.clientName}
                      </p>
                      <p className="truncate text-xs text-[#42594D]">{current.company}</p>
                    </div>
                  </div>
                  <p className="font-mono text-[11px] text-[#185A38]">
                    Project: {current.project}
                  </p>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          {/* Dot Indicators */}
          <div className="mt-8 flex items-center justify-center gap-2">
            {TESTIMONIALS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`View testimonial ${idx + 1}`}
                  onClick={() => goTo(idx, idx >= activeIndex ? 1 : -1)}
                  className={cn(
                    'h-2.5 rounded-full transition-all duration-300 cursor-pointer',
                    isActive
                      ? 'w-8 bg-[#0B1912]'
                      : 'w-2.5 bg-[#0B1912]/20 hover:bg-[#185A38]/50'
                  )}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
