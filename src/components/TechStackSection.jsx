import { useState } from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, VIEWPORT_CONFIG } from '../animations/variants';
import { TECH_CATEGORIES } from '../data/techStack';
import { cn } from '../utils/cn';
import { SectionLabel } from './ui/SectionLabel';

export function TechStackSection() {
  const [activeCategory, setActiveCategory] = useState('all');

  const visibleCategories =
    activeCategory === 'all'
      ? TECH_CATEGORIES
      : TECH_CATEGORIES.filter((cat) => cat.id === activeCategory);

  return (
    <section
      id="tech"
      className="relative overflow-hidden bg-[#0B1912] py-24 text-[#F5F7F2] sm:py-32"
    >
      <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-75" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
        >
          <div>
            <SectionLabel tone="dark">TECHNOLOGY ECOSYSTEM</SectionLabel>
            <h2 className="mt-5 max-w-2xl font-display text-3xl font-bold leading-[1.08] tracking-tight text-[#F5F7F2] sm:text-5xl">
              Built with technologies that{' '}
              <span className="text-[#C8FF00]">move ideas forward.</span>
            </h2>
          </div>

          {/* Interactive Category Filter */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className={cn(
                'rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all cursor-pointer',
                activeCategory === 'all'
                  ? 'bg-[#C8FF00] text-[#0B1912]'
                  : 'border border-[#F5F7F2]/15 bg-[#12271C] text-[#93A89C] hover:text-[#F5F7F2]'
              )}
            >
              All Stack
            </button>
            {TECH_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                className={cn(
                  'rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all cursor-pointer',
                  activeCategory === category.id
                    ? 'bg-[#C8FF00] text-[#0B1912]'
                    : 'border border-[#F5F7F2]/15 bg-[#12271C] text-[#93A89C] hover:text-[#F5F7F2]'
                )}
              >
                {category.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Connected Technology Ecosystem */}
        <div className="mt-14 space-y-6">
          {visibleCategories.map((category) => (
            <motion.div
              key={category.id}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="rounded-3xl border border-[#F5F7F2]/10 bg-[#12271C]/65 p-6 backdrop-blur-md sm:p-8"
            >
              <div className="flex flex-col justify-between gap-2 border-b border-[#F5F7F2]/10 pb-5 sm:flex-row sm:items-center">
                <h3 className="font-display text-xl font-bold text-[#C8FF00]">
                  {category.label}
                </h3>
                <p className="text-xs text-[#93A89C] sm:text-sm">
                  {category.description}
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
                {category.items.map((tech) => (
                  <div
                    key={tech.name}
                    className="group flex items-center gap-3.5 rounded-2xl border border-[#F5F7F2]/10 bg-[#0B1912]/90 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C8FF00]/50"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C8FF00]/25 bg-[#12271C] font-mono text-xs font-bold text-[#C8FF00] transition-colors group-hover:bg-[#C8FF00] group-hover:text-[#0B1912]">
                      {tech.code}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-semibold text-[#F5F7F2]">
                        {tech.name}
                      </p>
                      <p className="truncate text-[11px] text-[#93A89C]">
                        {tech.tag}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
