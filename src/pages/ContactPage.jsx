import { motion } from 'framer-motion';
import { Globe, Mail, MessageSquare } from 'lucide-react';
import {
  EASE_PREMIUM,
  fadeInUp,
  heroLineReveal,
  heroTextStagger,
  staggerContainer,
} from '../animations/variants';
import { ContactSection } from '../components/ContactSection';
import { PageHeroVisual } from '../components/ui/PageHeroVisual';
import { SectionLabel } from '../components/ui/SectionLabel';
import { STUDIO_INFO } from '../data/navigation';

export function ContactPage() {
  return (
    <>
      {/* Animated Contact Hero */}
      <section className="relative overflow-hidden border-b border-[#0B1912]/10 bg-[#F5F7F2] pt-32 pb-16 text-[#0B1912] sm:pt-40 sm:pb-20">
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
              <SectionLabel tone="light">GET IN TOUCH</SectionLabel>
            </motion.div>

            <motion.h1
              variants={heroLineReveal}
              className="mt-6 font-display text-4xl font-bold leading-[1.04] tracking-tight text-[#0B1912] sm:text-6xl lg:text-[4rem]"
            >
              Let&apos;s build something{' '}
              <span className="inline-block rounded-xl bg-[#0B1912] px-3 py-0.5 text-[#C8FF00] shadow-[0_10px_25px_rgba(11,25,18,0.18)]">
                remarkable.
              </span>
            </motion.h1>

            <motion.p
              variants={heroLineReveal}
              className="mt-6 max-w-2xl text-base leading-relaxed text-[#42594D] sm:text-lg"
            >
              Share your project goals below or reach out directly via email or
              WhatsApp. We respond quickly with clear next steps.
            </motion.p>
            </motion.div>

            <div className="lg:col-span-5">
              <PageHeroVisual variant="contact" />
            </div>
          </div>

          {/* Direct Contact Channels */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3"
          >
            <motion.a
              variants={fadeInUp}
              whileHover={{ y: -4, transition: { duration: 0.25, ease: EASE_PREMIUM } }}
              href={`mailto:${STUDIO_INFO.emailPlaceholder}`}
              className="group rounded-2xl border border-[#0B1912]/10 bg-white/85 p-5 shadow-[0_8px_24px_rgba(11,25,18,0.04)] backdrop-blur-sm transition-colors hover:border-[#185A38]/40"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1912] text-[#C8FF00] transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#185A38]">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#42594D]">
                    Email Us
                  </p>
                  <p className="font-display text-sm font-bold text-[#0B1912]">
                    {STUDIO_INFO.emailPlaceholder}
                  </p>
                </div>
              </div>
            </motion.a>

            <motion.a
              variants={fadeInUp}
              whileHover={{ y: -4, transition: { duration: 0.25, ease: EASE_PREMIUM } }}
              href={`https://wa.me/${STUDIO_INFO.whatsappPlaceholder.replace(/[^\d]/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-[#0B1912]/10 bg-white/85 p-5 shadow-[0_8px_24px_rgba(11,25,18,0.04)] backdrop-blur-sm transition-colors hover:border-[#185A38]/40"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1912] text-[#C8FF00] transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#185A38]">
                  <MessageSquare className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#42594D]">
                    WhatsApp / Call
                  </p>
                  <p className="font-display text-sm font-bold text-[#0B1912]">
                    {STUDIO_INFO.whatsappPlaceholder}
                  </p>
                </div>
              </div>
            </motion.a>

            <motion.div
              variants={fadeInUp}
              whileHover={{ y: -4, transition: { duration: 0.25, ease: EASE_PREMIUM } }}
              className="group rounded-2xl border border-[#0B1912]/10 bg-white/85 p-5 shadow-[0_8px_24px_rgba(11,25,18,0.04)] backdrop-blur-sm transition-colors hover:border-[#185A38]/40"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1912] text-[#C8FF00] transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#185A38]">
                  <Globe className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#42594D]">
                    Availability
                  </p>
                  <p className="font-display text-sm font-bold text-[#0B1912]">
                    {STUDIO_INFO.location}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
