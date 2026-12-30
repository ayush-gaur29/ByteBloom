import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  EASE_PREMIUM,
  fadeInUp,
  staggerContainer,
  VIEWPORT_CONFIG,
} from '../animations/variants';
import { TEAM_MEMBERS } from '../data/studio';
import { SectionLabel } from './ui/SectionLabel';

export function TeamSection() {
  return (
    <section
      id="team"
      className="relative overflow-hidden border-t border-[#0B1912]/10 bg-[#ECF0E6] py-24 text-[#0B1912] sm:py-28"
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
            <SectionLabel tone="light">THE PEOPLE BEHIND BYTEBLOOM</SectionLabel>
            <h2 className="mt-5 max-w-2xl font-display text-3xl font-bold leading-[1.08] tracking-tight text-[#0B1912] sm:text-5xl">
              Meet the{' '}
              <span className="inline-block rounded-lg bg-[#0B1912] px-2.5 py-0.5 text-[#C8FF00]">
                team
              </span>{' '}
              building your product.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#42594D] sm:text-base">
            You work directly with the developers and designers crafting your
            website, web application, and search strategy.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {TEAM_MEMBERS.map((member) => (
            <motion.article
              key={member.id}
              variants={fadeInUp}
              whileHover={{
                y: -4,
                transition: { duration: 0.25, ease: EASE_PREMIUM },
              }}
              className="group flex flex-col justify-between rounded-3xl border border-[#0B1912]/12 bg-white p-7 shadow-[0_12px_36px_rgba(11,25,18,0.05)] transition-colors hover:border-[#185A38]/40 sm:p-8"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#0B1912] font-display text-lg font-bold text-[#C8FF00] transition-colors duration-300 group-hover:bg-[#185A38]">
                      {member.initials}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#0B1912] sm:text-2xl">
                        {member.name}
                      </h3>
                      <p className="mt-0.5 text-sm font-semibold text-[#185A38]">
                        {member.role}
                      </p>
                    </div>
                  </div>

                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on LinkedIn`}
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#0B1912]/15 bg-[#F5F7F2] text-[#0B1912] transition-all duration-300 hover:border-[#0B1912] hover:bg-[#C8FF00]"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#42594D]">
                  {member.focus}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#0B1912]/10 pt-5">
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B1912] transition-colors hover:text-[#185A38]"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                  <span>LinkedIn Profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
