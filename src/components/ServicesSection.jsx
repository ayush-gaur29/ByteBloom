import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Code2,
  Layers,
  LayoutDashboard,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  TrendingUp,
} from 'lucide-react';
import { fadeInUp, staggerContainer, VIEWPORT_CONFIG } from '../animations/variants';
import { SERVICES } from '../data/services';
import { cn } from '../utils/cn';
import { ServiceVisualPreview } from './ServiceVisualPreview';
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

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#ECF0E6] py-24 text-[#0B1912] sm:py-32"
    >
      <div className="bg-grid-light pointer-events-none absolute inset-0 opacity-50" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <SectionLabel tone="light">CAPABILITIES &amp; SERVICES</SectionLabel>
            <h2 className="mt-5 max-w-2xl font-display text-3xl font-bold leading-[1.08] tracking-tight text-[#0B1912] sm:text-5xl">
              Everything your business needs to{' '}
              <span className="inline-block rounded-lg bg-[#0B1912] px-2.5 py-0.5 text-[#C8FF00]">
                grow online.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#42594D] sm:text-base">
            From expressive brand websites to custom business platforms, each
            engagement combines thoughtful design with resilient engineering.
          </p>
        </motion.div>

        {/* Light Bento Grid with Dark Visual Previews */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-12"
        >
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.iconName] || Layers;

            return (
              <motion.article
                key={service.id}
                variants={fadeInUp}
                className={cn(
                  'group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#0B1912]/10 bg-white p-6 shadow-[0_10px_30px_rgba(11,25,18,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#185A38]/40 hover:shadow-[0_18px_45px_rgba(11,25,18,0.08)] sm:p-8',
                  service.layoutClass
                )}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1912] text-[#C8FF00] transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#185A38]">
                      <Icon className="h-5 w-5" />
                    </span>

                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-semibold text-[#42594D]">
                        {service.number}
                      </span>
                      <Link
                        to="/contact"
                        aria-label={`Inquire about ${service.title}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#0B1912]/15 text-[#0B1912]/70 transition-all duration-300 group-hover:border-[#0B1912] group-hover:bg-[#C8FF00] group-hover:text-[#0B1912]"
                      >
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold text-[#0B1912] sm:text-2xl">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#42594D]">
                    {service.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {service.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#0B1912]/10 bg-[#F5F7F2] px-3 py-1 text-[11px] font-medium text-[#0B1912]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Intentional Touch of Dark inside each Light Card */}
                <ServiceVisualPreview type={service.visualType} />
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
