import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { EASE_PREMIUM, fadeInUp, VIEWPORT_CONFIG } from '../animations/variants';
import { cn } from '../utils/cn';
import { SectionLabel } from './ui/SectionLabel';

const FAQS = [
  {
    id: 'timeline',
    question: 'How long does it typically take to design and launch a website?',
    answer:
      'Most marketing websites and landing pages ship in 2 to 4 weeks from kickoff. Custom web applications, e-commerce platforms, or multi-role portals typically take 4 to 8 weeks depending on scope and integrations.',
  },
  {
    id: 'pricing',
    question: 'How do you structure pricing for freelancing projects?',
    answer:
      'We offer transparent fixed-scope project pricing for well-defined builds (websites, MVPs, storefronts) and flexible monthly retainers for ongoing product engineering, UI iterations, and maintenance.',
  },
  {
    id: 'process',
    question: 'How will we collaborate and track progress during the build?',
    answer:
      'You work directly with the engineers and designers building your product. We share weekly sprint demos with live staging links so you can review, test, and give feedback at every milestone.',
  },
  {
    id: 'tech',
    question: 'What technologies do you use, and will my site be mobile-friendly?',
    answer:
      'We build with modern React, Next.js, Tailwind CSS, Node.js, and scalable databases. Every project is mobile-first, responsive across all screen sizes, and optimized for Core Web Vitals and technical SEO.',
  },
  {
    id: 'support',
    question: 'Do you provide post-launch support and maintenance?',
    answer:
      'Yes. After launch, we offer continuous care plans covering uptime monitoring, security updates, performance tuning, and new feature additions as your business grows.',
  },
  {
    id: 'worldwide',
    question: 'Do you work with clients outside India?',
    answer:
      'Yes—ByteBloom Studio is remote-first and partners with founders, startups, and businesses worldwide across US, UK, Europe, Middle East, and APAC time zones.',
  },
];

export function FaqSection() {
  const [openId, setOpenId] = useState(FAQS[0].id);

  return (
    <section
      id="faqs"
      className="relative overflow-hidden bg-[#F5F7F2] py-20 text-[#0B1912] sm:py-28"
    >
      <div className="bg-grid-light pointer-events-none absolute inset-0 opacity-50" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Header */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="lg:col-span-5"
          >
            <SectionLabel tone="light">FREQUENTLY ASKED QUESTIONS</SectionLabel>
            <h2 className="mt-5 font-display text-3xl font-bold leading-[1.08] tracking-tight text-[#0B1912] sm:text-5xl">
              Clear answers before{' '}
              <span className="inline-block rounded-lg bg-[#0B1912] px-2.5 py-0.5 text-[#C8FF00]">
                we start.
              </span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#42594D] sm:text-base">
              Everything you need to know about our workflow, timelines, pricing,
              and how we collaborate with clients worldwide.
            </p>
          </motion.div>

          {/* Right Interactive Accordion */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="space-y-3 lg:col-span-7"
          >
            {FAQS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={cn(
                    'overflow-hidden rounded-2xl border transition-colors duration-300',
                    isOpen
                      ? 'border-[#0B1912] bg-white shadow-[0_14px_36px_rgba(11,25,18,0.06)]'
                      : 'border-[#0B1912]/12 bg-white/80 hover:border-[#185A38]/40'
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                  >
                    <span className="font-display text-base font-bold text-[#0B1912] sm:text-lg">
                      {item.question}
                    </span>
                    <span
                      className={cn(
                        'flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300',
                        isOpen
                          ? 'rotate-45 bg-[#0B1912] text-[#C8FF00]'
                          : 'bg-[#ECF0E6] text-[#0B1912]'
                      )}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: EASE_PREMIUM }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-[#0B1912]/8 px-6 pb-5 pt-4 text-sm leading-relaxed text-[#42594D] sm:text-base">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
