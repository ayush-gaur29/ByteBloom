import { motion } from 'framer-motion';
import { CheckCircle2, Layers, Rocket, Zap } from 'lucide-react';
import {
  EASE_PREMIUM,
  fadeInUp,
  heroLineReveal,
  heroTextStagger,
  staggerContainer,
  VIEWPORT_CONFIG,
} from '../animations/variants';
import { ContactSection } from '../components/ContactSection';
import { ServicesSection } from '../components/ServicesSection';
import { TechStackSection } from '../components/TechStackSection';
import { Button } from '../components/ui/Button';
import { PageHeroVisual } from '../components/ui/PageHeroVisual';
import { SectionLabel } from '../components/ui/SectionLabel';

const HERO_HIGHLIGHTS = [
  {
    icon: Layers,
    title: 'Design-First Craft',
    detail: 'Editorial UI systems built for clarity, trust, and brand memorability.',
  },
  {
    icon: Zap,
    title: 'Full-Stack Velocity',
    detail: 'Clean React, Next.js, and Node.js architecture shipped on predictable timelines.',
  },
  {
    icon: Rocket,
    title: 'Built to Convert',
    detail: 'Fast Core Web Vitals, mobile-first layouts, and frictionless user journeys.',
  },
];

const ENGAGEMENT_MODELS = [
  {
    badge: '01 // LAUNCH',
    title: 'Fixed-Scope Project',
    subtitle: 'Ideal for brand websites, landing pages, and MVPs.',
    points: [
      'Clear milestone roadmap & fixed pricing',
      'Custom UI/UX design + responsive build',
      'SEO fundamentals & launch deployment',
    ],
    cta: 'Scope Your Build',
    featured: false,
  },
  {
    badge: '02 // SCALE',
    title: 'Full-Stack Product Partner',
    subtitle: 'For SaaS platforms, e-commerce, and custom web apps.',
    points: [
      'End-to-end frontend, backend & database',
      'Interactive dashboards & payment flows',
      'Weekly sprint demos & direct collaboration',
    ],
    cta: 'Start a Partnership',
    featured: true,
  },
  {
    badge: '03 // CARE',
    title: 'Ongoing Growth & Support',
    subtitle: 'Continuous upgrades, speed tuning, and peace of mind.',
    points: [
      '24/7 uptime & security monitoring',
      'Monthly UI/feature iterations',
      'Priority engineering support',
    ],
    cta: 'Explore Retainers',
    featured: false,
  },
];

export function ServicesPage() {
  return (
    <>
      {/* Animated Services Marketing Hero */}
      <section className="relative overflow-hidden border-b border-[#0B1912]/10 bg-[#F5F7F2] pt-32 pb-20 text-[#0B1912] sm:pt-40 sm:pb-24">
        <div className="bg-grid-light pointer-events-none absolute inset-0 opacity-60" />

        {/* Subtle ambient animated glow */}
        <motion.div
          aria-hidden="true"
          animate={{
            scale: [1, 1.08, 1],
            opacity: [0.35, 0.55, 0.35],
          }}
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
              <SectionLabel tone="light">CAPABILITIES &amp; SERVICES</SectionLabel>
            </motion.div>

            <motion.h1
              variants={heroLineReveal}
              className="mt-6 font-display text-4xl font-bold leading-[1.04] tracking-tight text-[#0B1912] sm:text-6xl lg:text-[4rem]"
            >
              Everything your business needs to{' '}
              <span className="inline-block rounded-xl bg-[#0B1912] px-3 py-0.5 text-[#C8FF00] shadow-[0_10px_25px_rgba(11,25,18,0.18)]">
                grow online.
              </span>
            </motion.h1>

            <motion.p
              variants={heroLineReveal}
              className="mt-6 max-w-2xl text-base leading-relaxed text-[#42594D] sm:text-lg"
            >
              We partner with ambitious founders and growing brands to design, engineer,
              and launch high-converting websites, e-commerce stores, and custom web
              applications—crafted with precision and motion.
            </motion.p>

            <motion.div
              variants={heroLineReveal}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Button to="/contact" variant="forest">
                Start a Project
              </Button>
              <Button to="/work" variant="outlineDark">
                Explore Our Work
              </Button>
            </motion.div>
            </motion.div>

            <div className="lg:col-span-5">
              <PageHeroVisual variant="services" />
            </div>
          </div>

          {/* Animated 3-Pillar Value Strip */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3"
          >
            {HERO_HIGHLIGHTS.map((item) => {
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

      {/* Main Attraction: Interactive & Animated Services Showcase */}
      <ServicesSection />

      {/* Engagement Models for Freelancing Clients */}
      <section className="relative overflow-hidden bg-[#F5F7F2] py-20 text-[#0B1912] sm:py-24">
        <div className="bg-grid-light pointer-events-none absolute inset-0 opacity-45" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
          >
            <div>
              <SectionLabel tone="light">ENGAGEMENT MODELS</SectionLabel>
              <h2 className="mt-5 max-w-2xl font-display text-3xl font-bold leading-[1.08] tracking-tight text-[#0B1912] sm:text-4xl">
                Flexible ways to{' '}
                <span className="inline-block rounded-lg bg-[#0B1912] px-2.5 py-0.5 text-[#C8FF00]">
                  work together.
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#42594D] sm:text-base">
              Whether you need a high-converting launch site or a long-term engineering
              partner, choose the model that fits your stage.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3"
          >
            {ENGAGEMENT_MODELS.map((model) => (
              <motion.div
                key={model.title}
                variants={fadeInUp}
                whileHover={{ y: -5, transition: { duration: 0.25, ease: EASE_PREMIUM } }}
                className={
                  model.featured
                    ? 'flex flex-col justify-between rounded-3xl border border-[#C8FF00]/40 bg-[#0B1912] p-7 text-[#F5F7F2] shadow-[0_20px_50px_rgba(11,25,18,0.18)]'
                    : 'flex flex-col justify-between rounded-3xl border border-[#0B1912]/10 bg-white p-7 text-[#0B1912] shadow-[0_10px_30px_rgba(11,25,18,0.04)]'
                }
              >
                <div>
                  <span
                    className={
                      model.featured
                        ? 'inline-block rounded-full border border-[#C8FF00]/30 bg-[#C8FF00]/10 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#C8FF00]'
                        : 'inline-block rounded-full border border-[#0B1912]/10 bg-[#ECF0E6] px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#185A38]'
                    }
                  >
                    {model.badge}
                  </span>

                  <h3 className="mt-5 font-display text-2xl font-bold">{model.title}</h3>
                  <p
                    className={
                      model.featured
                        ? 'mt-2 text-sm text-[#93A89C]'
                        : 'mt-2 text-sm text-[#42594D]'
                    }
                  >
                    {model.subtitle}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {model.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm">
                        <CheckCircle2
                          className={
                            model.featured
                              ? 'mt-0.5 h-4 w-4 shrink-0 text-[#C8FF00]'
                              : 'mt-0.5 h-4 w-4 shrink-0 text-[#185A38]'
                          }
                        />
                        <span className={model.featured ? 'text-[#F5F7F2]/90' : 'text-[#0B1912]'}>
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <Button
                    to="/contact"
                    variant={model.featured ? 'lime' : 'forest'}
                    className="w-full justify-center"
                  >
                    {model.cta}
                  </Button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Streamlined Interactive Tech Stack */}
      <TechStackSection />

      {/* Existing Contact Section */}
      <ContactSection />
    </>
  );
}
