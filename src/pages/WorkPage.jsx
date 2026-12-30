import { motion } from 'framer-motion';
import { Globe, Layers, MonitorSmartphone } from 'lucide-react';
import {
  EASE_PREMIUM,
  fadeInUp,
  heroLineReveal,
  heroTextStagger,
  staggerContainer,
} from '../animations/variants';
import { ClientsSection } from '../components/ClientsSection';
import { ContactBanner } from '../components/ContactBanner';
import { PortfolioSection } from '../components/PortfolioSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { Button } from '../components/ui/Button';
import { PageHeroVisual } from '../components/ui/PageHeroVisual';
import { SectionLabel } from '../components/ui/SectionLabel';

const WORK_HIGHLIGHTS = [
  {
    icon: Layers,
    title: 'Category-Wise Showcase',
    detail: 'Organized across Websites, Mobile App UI, and UI Design—spanning sports coaching, clean energy, construction, EdTech, and AI SaaS.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Responsive Experience',
    detail: 'Every project is engineered for fluid layouts across desktop, tablet, and mobile.',
  },
  {
    icon: Globe,
    title: 'Outcome-Driven Builds',
    detail: 'Fast load speeds, intuitive navigation, and clear conversion journeys.',
  },
];

export function WorkPage() {
  return (
    <>
      {/* Animated Work Marketing Hero */}
      <section className="relative overflow-hidden border-b border-[#0B1912]/10 bg-[#F5F7F2] pt-32 pb-20 text-[#0B1912] sm:pt-40 sm:pb-24">
        <div className="bg-grid-light pointer-events-none absolute inset-0 opacity-60" />

        <motion.div
          aria-hidden="true"
          animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#C8FF00]/30 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <motion.div
              variants={heroTextStagger}
              initial="hidden"
              animate="visible"
              className="lg:col-span-7"
            >
            <motion.div variants={heroLineReveal}>
              <SectionLabel tone="light">SELECTED WORK &amp; CONCEPTS</SectionLabel>
            </motion.div>

            <motion.h1
              variants={heroLineReveal}
              className="mt-6 font-display text-4xl font-bold leading-[1.04] tracking-tight text-[#0B1912] sm:text-6xl lg:text-[4rem]"
            >
              Good ideas deserve{' '}
              <span className="inline-block rounded-xl bg-[#0B1912] px-3 py-0.5 text-[#C8FF00] shadow-[0_10px_25px_rgba(11,25,18,0.18)]">
                great execution.
              </span>
            </motion.h1>

            <motion.p
              variants={heroLineReveal}
              className="mt-6 max-w-2xl text-base leading-relaxed text-[#42594D] sm:text-lg"
            >
              Explore how ByteBloom Studio designs and builds digital products across
              industries—combining sharp interfaces with scalable, production-ready code.
            </motion.p>

            <motion.div
              variants={heroLineReveal}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Button to="/contact" variant="forest">
                Start a Project
              </Button>
              <Button to="/services" variant="outlineDark">
                Explore Services
              </Button>
            </motion.div>
            </motion.div>

            <div className="lg:col-span-5">
              <PageHeroVisual variant="work" />
            </div>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3"
          >
            {WORK_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  variants={fadeInUp}
                  whileHover={{ y: -4, transition: { duration: 0.25, ease: EASE_PREMIUM } }}
                  className="group rounded-2xl border border-[#0B1912]/10 bg-white/85 p-5 shadow-[0_8px_24px_rgba(11,25,18,0.04)] backdrop-blur-sm transition-colors hover:border-[#185A38]/40"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1912] text-[#C8FF00] transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#185A38]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h2 className="font-display text-base font-bold text-[#0B1912]">
                      {item.title}
                    </h2>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#42594D]">
                    {item.detail}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <PortfolioSection />
      <ClientsSection />
      <TestimonialsSection />
      <ContactBanner />
    </>
  );
}
