import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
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
import { EASE_PREMIUM, fadeInUp, VIEWPORT_CONFIG } from '../animations/variants';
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

const FILTER_TABS = [
  { id: 'all', label: 'All Services' },
  { id: 'design-web', label: 'Design & Web' },
  { id: 'platforms', label: 'Platforms & Apps' },
  { id: 'growth', label: 'Growth & Care' },
];

const SERVICE_GROUP_MAP = {
  'ui-ux': 'design-web',
  fullstack: 'design-web',
  ecommerce: 'design-web',
  'custom-apps': 'platforms',
  'mobile-apps': 'platforms',
  seo: 'growth',
  maintenance: 'growth',
};

export function ServicesSection() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredServices =
    activeFilter === 'all'
      ? SERVICES
      : SERVICES.filter((service) => SERVICE_GROUP_MAP[service.id] === activeFilter);

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#ECF0E6] py-20 text-[#0B1912] sm:py-28"
    >
      <div className="bg-grid-light pointer-events-none absolute inset-0 opacity-50" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Interactive Filter Bar */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <SectionLabel tone="light">CORE OFFERINGS</SectionLabel>
            <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold leading-[1.08] tracking-tight text-[#0B1912] sm:text-5xl">
              Tailored solutions for{' '}
              <span className="inline-block rounded-lg bg-[#0B1912] px-2.5 py-0.5 text-[#C8FF00]">
                every stage.
              </span>
            </h2>
          </div>

          {/* Interactive Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter services by category"
            className="flex flex-wrap gap-2"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={cn(
                    'relative rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors cursor-pointer',
                    isActive
                      ? 'text-[#C8FF00]'
                      : 'border border-[#0B1912]/12 bg-white/80 text-[#42594D] hover:border-[#0B1912]/30 hover:text-[#0B1912]'
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="servicesFilterPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#0B1912]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Animated Bento Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, index) => {
              const Icon = ICON_MAP[service.iconName] || Layers;

              return (
                <motion.article
                  key={service.id}
                  layout
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.05,
                    ease: EASE_PREMIUM,
                  }}
                  whileHover={{
                    y: -6,
                    transition: { duration: 0.25, ease: EASE_PREMIUM },
                  }}
                  className={cn(
                    'group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#0B1912]/10 bg-white p-6 shadow-[0_10px_30px_rgba(11,25,18,0.04)] transition-colors duration-300 hover:border-[#185A38]/45 hover:shadow-[0_22px_50px_rgba(11,25,18,0.09)] sm:p-8',
                    activeFilter === 'all' ? service.layoutClass : 'lg:col-span-4'
                  )}
                >
                  {/* Subtle hover top accent line */}
                  <span className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-[#185A38] via-[#C8FF00] to-[#185A38] transition-transform duration-500 group-hover:scale-x-100" />

                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1912] text-[#C8FF00] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#185A38] group-hover:shadow-[0_8px_20px_rgba(24,90,56,0.28)]">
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
                          className="rounded-full border border-[#0B1912]/10 bg-[#F5F7F2] px-3 py-1 text-[11px] font-medium text-[#0B1912] transition-colors group-hover:border-[#185A38]/25 group-hover:bg-[#ECF0E6]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Animated Dark Visual Preview */}
                  <ServiceVisualPreview type={service.visualType} />
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
