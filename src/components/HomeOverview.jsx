import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Layers,
  LayoutDashboard,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  TrendingUp,
} from 'lucide-react';
import {
  EASE_PREMIUM,
  fadeInUp,
  staggerContainer,
  VIEWPORT_CONFIG,
} from '../animations/variants';
import { PROCESS_STEPS } from '../data/process';
import { PROJECTS } from '../data/projects';
import { SERVICES } from '../data/services';
import { STUDIO_PRINCIPLES } from '../data/studio';
import { WHY_PILLARS } from '../data/whyByteBloom';
import { cn } from '../utils/cn';
import { ProjectMockup } from './ProjectMockup';
import { Button } from './ui/Button';
import { SectionLabel } from './ui/SectionLabel';

const ICON_MAP = {
  Layers,
  Code2,
  ShoppingBag,
  LayoutDashboard,
  Smartphone,
  TrendingUp,
  ShieldCheck,
};

export function HomeOverview() {
  const [activeServiceIdx, setActiveServiceIdx] = useState(2);
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);
  const [activeWhyIdx, setActiveWhyIdx] = useState(4);
  const [completedStepIdx, setCompletedStepIdx] = useState(-1);

  const processRef = useRef(null);
  const processInView = useInView(processRef, { once: true, amount: 0.35 });

  useEffect(() => {
    if (!processInView) return undefined;
    const timer = setInterval(() => {
      setCompletedStepIdx((prev) => {
        if (prev >= PROCESS_STEPS.length - 1) {
          clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, 380);
    return () => clearInterval(timer);
  }, [processInView]);

  const previewProjects = PROJECTS.slice(0, 5);
  const whyPreview = WHY_PILLARS.slice(0, 5);

  const handlePrevService = () => {
    setActiveServiceIdx((prev) => (prev - 1 + SERVICES.length) % SERVICES.length);
  };

  const handleNextService = () => {
    setActiveServiceIdx((prev) => (prev + 1) % SERVICES.length);
  };

  const getRelativeOffset = (index, active, total) => {
    let diff = index - active;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <>
      {/* 1. Studio Overview (Reference 2 Layout: Editorial Split + 1 Top Card + 2 Contrast Bottom Cards) */}
      <section
        id="about"
        className="overflow-hidden border-t border-[#0B1912]/10 bg-white py-24 text-[#0B1912] sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Large Heading — Slides in from left */}
            <motion.div
              initial={{ opacity: 0, x: -48 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.75, ease: EASE_PREMIUM }}
              className="lg:col-span-5"
            >
              <SectionLabel tone="light">WHO WE ARE</SectionLabel>
              <h2 className="mt-5 font-display text-3xl font-bold leading-[1.08] tracking-tight text-[#0B1912] sm:text-5xl">
                Creative thinking.
                <br />
                Technical precision.
                <br />
                <span className="text-[#185A38]">Digital growth.</span>
              </h2>
              <div className="mt-7">
                <Button to="/about" variant="outlineDark">
                  About ByteBloom
                </Button>
              </div>
            </motion.div>

            {/* Right Asymmetric Card Stack — Slides in from right */}
            <div className="space-y-4 lg:col-span-7">
              {/* Top Soft White Card */}
              <motion.div
                initial={{ opacity: 0, x: 48 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.75, delay: 0.08, ease: EASE_PREMIUM }}
                whileHover={{ y: -3 }}
                className="rounded-2xl border border-[#0B1912]/10 bg-[#F5F7F2] p-7 shadow-sm"
              >
                <p className="text-base leading-relaxed text-[#42594D] sm:text-lg">
                  ByteBloom Studio brings design and development together to
                  create meaningful digital solutions for modern businesses.
                </p>
              </motion.div>

              {/* Bottom Two Cards: Left Dark + Right Crisp Outlined White */}
              <div className="grid gap-4 sm:grid-cols-2">
                <motion.div
                  initial={{ opacity: 0, x: -32, y: 16 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.75, delay: 0.16, ease: EASE_PREMIUM }}
                  whileHover={{ y: -4 }}
                  className="rounded-2xl bg-[#0B1912] p-7 text-[#F5F7F2] shadow-lg"
                >
                  <span className="font-mono text-xs font-bold text-[#C8FF00]">
                    /{STUDIO_PRINCIPLES[0].number}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#F5F7F2]">
                    {STUDIO_PRINCIPLES[0].title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#93A89C]">
                    {STUDIO_PRINCIPLES[0].description}
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 48 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.75, delay: 0.24, ease: EASE_PREMIUM }}
                  whileHover={{ y: -4 }}
                  className="flex flex-col justify-between rounded-2xl border border-[#0B1912] bg-white p-7 text-[#0B1912]"
                >
                  <div>
                    <span className="font-mono text-xs font-bold text-[#185A38]">
                      /{STUDIO_PRINCIPLES[1].number} &amp; /{STUDIO_PRINCIPLES[2].number}
                    </span>
                    <h3 className="mt-2 font-display text-sm font-bold uppercase tracking-wide text-[#0B1912]">
                      {STUDIO_PRINCIPLES[1].title} {STUDIO_PRINCIPLES[2].title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#42594D]">
                      {STUDIO_PRINCIPLES[1].description}
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Services Fan Carousel (Reference 1 Layout: Header + Arrows + 5-Card Stepped Deck) */}
      <section className="overflow-hidden bg-[#F5F7F2] py-24 text-[#0B1912] sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
          >
            <div className="max-w-xl">
              <SectionLabel tone="light">CAPABILITIES &amp; SERVICES</SectionLabel>
              <h2 className="mt-4 font-display text-3xl font-bold leading-[1.08] tracking-tight text-[#0B1912] sm:text-5xl">
                Everything your business needs to grow online.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#42594D] sm:text-base">
                From expressive brand websites to custom business platforms,
                each engagement combines thoughtful design with resilient
                engineering.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrevService}
                aria-label="Previous service"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0B1912]/15 bg-white text-[#0B1912] transition-all hover:bg-[#C8FF00] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNextService}
                aria-label="Next service"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0B1912]/15 bg-white text-[#0B1912] transition-all hover:bg-[#C8FF00] cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
              <Button to="/services" variant="outlineDark" className="py-2.5 text-xs">
                Explore Services
              </Button>
            </div>
          </motion.div>

          {/* 5-Card Stepped Interactive Deck */}
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:flex lg:items-center lg:justify-center lg:gap-4">
            {SERVICES.map((service, idx) => {
              const offset = getRelativeOffset(idx, activeServiceIdx, SERVICES.length);
              const isCenter = offset === 0;
              const isVisibleDesktop = Math.abs(offset) <= 2;
              const Icon = ICON_MAP[service.iconName] || Layers;

              return (
                <motion.div
                  key={service.id}
                  layout
                  onClick={() => setActiveServiceIdx(idx)}
                  animate={{
                    scale: isCenter ? 1.04 : Math.abs(offset) === 1 ? 0.94 : 0.88,
                    opacity: isCenter ? 1 : Math.abs(offset) === 1 ? 0.9 : 0.65,
                  }}
                  transition={{ duration: 0.45, ease: EASE_PREMIUM }}
                  style={{
                    order: offset + 10,
                  }}
                  className={cn(
                    'cursor-pointer rounded-3xl p-6 transition-colors duration-300 lg:w-56 xl:w-60',
                    !isVisibleDesktop && 'lg:hidden',
                    isCenter
                      ? 'z-20 min-h-[340px] border border-[#C8FF00]/40 bg-[#0B1912] text-[#F5F7F2] shadow-[0_28px_65px_rgba(11,25,18,0.28)] lg:w-72 xl:w-80'
                      : 'z-10 min-h-[290px] border border-[#0B1912]/12 bg-[#12271C] text-[#F5F7F2] hover:bg-[#0B1912]'
                  )}
                >
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={cn(
                            'rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider',
                            isCenter
                              ? 'bg-[#C8FF00] text-[#0B1912]'
                              : 'border border-[#F5F7F2]/15 bg-[#0B1912]/60 text-[#C8FF00]'
                          )}
                        >
                          {service.number}
                        </span>
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C8FF00] text-[#0B1912]">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>

                      <div className="mt-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#C8FF00]/25 bg-[#0B1912] text-[#C8FF00]">
                        <Icon className="h-6 w-6" />
                      </div>

                      <h3 className="mt-5 font-display text-lg font-bold text-[#F5F7F2] sm:text-xl">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#93A89C] sm:text-sm">
                        {service.description}
                      </p>
                    </div>

                    {isCenter && (
                      <div className="mt-6 flex items-center justify-between border-t border-[#F5F7F2]/12 pt-4">
                        <span className="font-mono text-[10px] text-[#C8FF00]">
                          {service.highlights[0]}
                        </span>
                        <Link
                          to="/services"
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#F5F7F2] hover:text-[#C8FF00]"
                        >
                          <span>Explore</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Selected Work Stacked Deck + Interactive List (Reference 3 Layout) */}
      <section className="bg-white py-24 text-[#0B1912] sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Stacked Card Deck */}
            <div className="relative mx-auto w-full max-w-lg lg:col-span-6">
              {/* Background Stacked Layer Cards */}
              <div
                aria-hidden="true"
                className="absolute -left-3 top-4 h-[92%] w-full -rotate-3 rounded-3xl border border-[#0B1912]/10 bg-[#185A38]/20"
              />
              <div
                aria-hidden="true"
                className="absolute -right-3 top-3 h-[94%] w-full rotate-2 rounded-3xl border border-[#0B1912]/10 bg-[#C8FF00]/40"
              />

              {/* Active Project Card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={previewProjects[activeProjectIdx].id}
                  initial={{ opacity: 0, y: 14, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: EASE_PREMIUM }}
                  className="relative z-10 rounded-3xl border border-[#0B1912]/12 bg-white p-4 shadow-[0_24px_60px_rgba(11,25,18,0.12)] sm:p-5"
                >
                  <ProjectMockup
                    type={previewProjects[activeProjectIdx].mockupType}
                    title={previewProjects[activeProjectIdx].title}
                    screenshot={previewProjects[activeProjectIdx].screenshot}
                    url={previewProjects[activeProjectIdx].url}
                  />
                  <div className="mt-4 flex items-center justify-between gap-3 px-1">
                    <div>
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#185A38]">
                        {previewProjects[activeProjectIdx].industry} •{' '}
                        {previewProjects[activeProjectIdx].badge} •{' '}
                        {previewProjects[activeProjectIdx].year}
                      </span>
                      <p className="font-display text-base font-bold text-[#0B1912]">
                        {previewProjects[activeProjectIdx].title}
                      </p>
                    </div>
                    <Button to="/work" variant="forest" className="px-4 py-2 text-xs">
                      View
                    </Button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Interactive Project List */}
            <div className="lg:col-span-6">
              <SectionLabel tone="light">SELECTED WORK</SectionLabel>
              <h2 className="mt-4 font-display text-3xl font-bold leading-[1.08] tracking-tight text-[#0B1912] sm:text-5xl">
                Good ideas deserve great execution.
              </h2>

              <div className="mt-8 space-y-2">
                {previewProjects.map((project, idx) => {
                  const isActive = idx === activeProjectIdx;
                  return (
                    <motion.button
                      key={project.id}
                      type="button"
                      onClick={() => setActiveProjectIdx(idx)}
                      onMouseEnter={() => setActiveProjectIdx(idx)}
                      whileHover={{ x: 4 }}
                      className={cn(
                        'w-full rounded-2xl p-4 text-left transition-all duration-200 cursor-pointer',
                        isActive
                          ? 'border border-[#0B1912]/15 bg-[#ECF0E6] shadow-sm'
                          : 'border border-transparent hover:bg-[#F5F7F2]'
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-sm font-bold text-[#0B1912] sm:text-base">
                          {project.title}
                        </h3>
                        <div className="flex items-center gap-1.5">
                          <span className="rounded-full border border-[#0B1912]/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#185A38]">
                            {project.year}
                          </span>
                          <span className="rounded-full bg-[#0B1912] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#C8FF00]">
                            {project.industry}
                          </span>
                        </div>
                      </div>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#42594D] sm:text-sm">
                        {project.summary}
                      </p>
                    </motion.button>
                  );
                })}
              </div>

              <div className="mt-7">
                <Button to="/work" variant="outlineDark">
                  View All Projects
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Process — Numbered Circles (Reference 4 Layout) */}
      <section className="bg-[#F5F7F2] py-24 text-[#0B1912] sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="text-center"
          >
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#0B1912] sm:text-5xl">
              From the first idea to the final experience.
            </h2>
            <div className="mt-4 flex items-center justify-center gap-4">
              <span className="h-[1.5px] w-10 bg-[#0B1912]" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#42594D]">
                6 SIMPLE STEPS
              </span>
              <span className="h-[1.5px] w-10 bg-[#0B1912]" />
            </div>
          </motion.div>

          <div
            ref={processRef}
            className="mt-14 grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6"
          >
            {PROCESS_STEPS.map((item, idx) => {
              const isDone = idx <= completedStepIdx;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE_PREMIUM }}
                  whileHover={{ y: -6 }}
                  className="group flex flex-col items-center text-center"
                >
                  <motion.div
                    animate={{
                      scale: isDone ? [1, 1.1, 1] : 1,
                      backgroundColor: isDone ? '#C8FF00' : '#FFFFFF',
                    }}
                    transition={{ duration: 0.4, ease: EASE_PREMIUM }}
                    className="relative flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#0B1912] font-display text-xl font-bold text-[#0B1912]"
                  >
                    <span>{item.step}</span>
                    <AnimatePresence>
                      {isDone && (
                        <motion.span
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                          className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#0B1912] text-[#C8FF00] shadow-sm"
                        >
                          <Check className="h-3.5 w-3.5" strokeWidth={3} />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.div>
                  <h3 className="mt-5 font-display text-base font-bold text-[#0B1912]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#42594D]">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-12 flex justify-center">
            <Button to="/process" variant="outlineDark">
              Explore Full Process
            </Button>
          </div>
        </div>
      </section>

      {/* 5. Why ByteBloom + Contact CTA (Reference 5 Layout: Left Heading + Right Checkmark Stack) */}
      <section className="bg-white py-24 text-[#0B1912] sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Editorial Block */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="lg:col-span-5"
            >
              <SectionLabel tone="light">WHY BYTEBLOOM</SectionLabel>
              <h2 className="mt-5 font-display text-3xl font-bold leading-[1.08] tracking-tight text-[#0B1912] sm:text-5xl">
                Not just beautiful.
                <br />
                Built to perform.
              </h2>
              <div className="mt-5 h-[3px] w-16 bg-[#185A38]" />
              <p className="mt-5 text-sm leading-relaxed text-[#42594D] sm:text-base">
                Whether you need a website, a web application or a complete
                digital solution, let&apos;s build something meaningful together.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button to="/contact" variant="forest">
                  Start a Project
                </Button>
                <Button to="/about" variant="outlineDark">
                  Learn More
                </Button>
              </div>
            </motion.div>

            {/* Right Interactive Checkmark List */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="space-y-3 lg:col-span-7"
            >
              {whyPreview.map((pillar, idx) => {
                const isHighlighted = idx === activeWhyIdx;
                return (
                  <motion.button
                    key={pillar.id}
                    type="button"
                    variants={fadeInUp}
                    onClick={() => setActiveWhyIdx(idx)}
                    onMouseEnter={() => setActiveWhyIdx(idx)}
                    whileHover={{ x: 4 }}
                    className={cn(
                      'flex w-full items-center gap-4 rounded-2xl p-4 text-left transition-all duration-200 cursor-pointer sm:p-5',
                      isHighlighted
                        ? 'border border-[#185A38] bg-[#F5F7F2] shadow-sm'
                        : 'border border-[#0B1912]/10 bg-white hover:border-[#0B1912]/25'
                    )}
                  >
                    <span
                      className={cn(
                        'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors',
                        isHighlighted
                          ? 'bg-[#0B1912] text-[#C8FF00]'
                          : 'bg-[#ECF0E6] text-[#0B1912]'
                      )}
                    >
                      <Check className="h-4 w-4" strokeWidth={2.5} />
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold text-[#0B1912] sm:text-base">
                        {pillar.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#42594D]">
                        {pillar.description}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
