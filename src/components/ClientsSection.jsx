import { motion } from 'framer-motion';
import { fadeInUp, VIEWPORT_CONFIG } from '../animations/variants';
import { CLIENT_PLACEHOLDERS } from '../data/clients';
import { SectionLabel } from './ui/SectionLabel';

export function ClientsSection() {
  const marqueeItems = [...CLIENT_PLACEHOLDERS, ...CLIENT_PLACEHOLDERS];

  return (
    <section className="relative overflow-hidden bg-[#ECF0E6] py-20 text-[#0B1912] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <SectionLabel tone="light">CLIENTS &amp; COLLABORATIONS</SectionLabel>
            <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#0B1912] sm:text-4xl">
              Growing together with{' '}
              <span className="text-[#185A38]">ambitious businesses.</span>
            </h2>
          </div>
          <p className="font-mono text-xs uppercase tracking-wider text-[#42594D]">
            Placeholder partner slots — ready for live client identities
          </p>
        </motion.div>
      </div>

      {/* Subtle Horizontal Logo Marquee */}
      <div className="relative mt-12 overflow-hidden border-y border-[#0B1912]/10 bg-white/75 py-6">
        <div className="animate-marquee gap-6 px-3">
          {marqueeItems.map((client, idx) => (
            <div
              key={`${client.id}-${idx}`}
              className="flex min-w-[230px] items-center justify-between gap-4 rounded-2xl border border-[#0B1912]/10 bg-white px-5 py-4 shadow-sm"
            >
              <div>
                <p className="font-display text-sm font-bold text-[#0B1912]">
                  {client.name}
                </p>
                <p className="mt-0.5 text-[11px] text-[#42594D]">
                  {client.sector}
                </p>
              </div>
              <span className="rounded-lg bg-[#0B1912] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#C8FF00]">
                {client.code}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
