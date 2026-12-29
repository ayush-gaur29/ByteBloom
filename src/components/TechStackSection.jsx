import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EASE_PREMIUM, fadeInUp, VIEWPORT_CONFIG } from '../animations/variants';
import { TECH_CATEGORIES } from '../data/techStack';
import { cn } from '../utils/cn';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from './ui/Pagination';
import { SectionLabel } from './ui/SectionLabel';

const TECH_PER_PAGE = 12;

export function TechStackSection() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);

  const visibleItems =
    activeCategory === 'all'
      ? TECH_CATEGORIES.flatMap((cat) =>
          cat.items.map((item) => ({ ...item, categoryLabel: cat.label }))
        )
      : TECH_CATEGORIES.filter((cat) => cat.id === activeCategory).flatMap((cat) =>
          cat.items.map((item) => ({ ...item, categoryLabel: cat.label }))
        );

  const totalPages = Math.ceil(visibleItems.length / TECH_PER_PAGE);
  const safePage = Math.min(currentPage, Math.max(1, totalPages));
  const paginatedItems = visibleItems.slice(
    (safePage - 1) * TECH_PER_PAGE,
    safePage * TECH_PER_PAGE
  );

  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId);
    setCurrentPage(1);
  };

  const activeCategoryMeta = TECH_CATEGORIES.find((cat) => cat.id === activeCategory);

  return (
    <section
      id="tech"
      className="relative overflow-hidden bg-[#0B1912] py-20 text-[#F5F7F2] sm:py-24"
    >
      <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-75" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <SectionLabel tone="dark">TECHNOLOGY ECOSYSTEM</SectionLabel>
            <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold leading-[1.08] tracking-tight text-[#F5F7F2] sm:text-4xl">
              Built with technologies that{' '}
              <span className="text-[#C8FF00]">move ideas forward.</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm text-[#93A89C]">
              {activeCategoryMeta
                ? activeCategoryMeta.description
                : 'A modern, battle-tested stack chosen for speed, maintainability, and scale.'}
            </p>
          </div>

          {/* Interactive Category Filter */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleCategoryChange('all')}
              className={cn(
                'relative rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors cursor-pointer',
                activeCategory === 'all'
                  ? 'text-[#0B1912]'
                  : 'border border-[#F5F7F2]/15 bg-[#12271C] text-[#93A89C] hover:text-[#F5F7F2]'
              )}
            >
              {activeCategory === 'all' && (
                <motion.span
                  layoutId="techFilterPill"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[#C8FF00]"
                />
              )}
              <span className="relative z-10">All Stack</span>
            </button>
            {TECH_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => handleCategoryChange(category.id)}
                  className={cn(
                    'relative rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors cursor-pointer',
                    isActive
                      ? 'text-[#0B1912]'
                      : 'border border-[#F5F7F2]/15 bg-[#12271C] text-[#93A89C] hover:text-[#F5F7F2]'
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="techFilterPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#C8FF00]"
                    />
                  )}
                  <span className="relative z-10">{category.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Streamlined Animated Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
        >
          <AnimatePresence mode="popLayout">
            {paginatedItems.map((tech, index) => (
              <motion.div
                key={`${tech.categoryLabel}-${tech.name}`}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{
                  duration: 0.3,
                  delay: Math.min(index * 0.02, 0.25),
                  ease: EASE_PREMIUM,
                }}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className="group flex items-center gap-3 rounded-2xl border border-[#F5F7F2]/10 bg-[#12271C]/75 p-3.5 backdrop-blur-sm transition-colors duration-300 hover:border-[#C8FF00]/50 hover:bg-[#12271C]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#C8FF00]/25 bg-[#0B1912] font-mono text-[11px] font-bold text-[#C8FF00] transition-colors group-hover:bg-[#C8FF00] group-hover:text-[#0B1912]">
                  {tech.code}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-display text-xs font-semibold text-[#F5F7F2] sm:text-sm">
                    {tech.name}
                  </p>
                  <p className="truncate text-[10px] text-[#93A89C]">{tech.tag}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {totalPages > 1 && (
          <Pagination className="mt-10">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  tone="dark"
                  disabled={safePage <= 1}
                  onClick={() => setCurrentPage(safePage - 1)}
                />
              </PaginationItem>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <PaginationItem key={page}>
                  <PaginationLink
                    tone="dark"
                    isActive={page === safePage}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </PaginationLink>
                </PaginationItem>
              ))}

              <PaginationItem>
                <PaginationNext
                  tone="dark"
                  disabled={safePage >= totalPages}
                  onClick={() => setCurrentPage(safePage + 1)}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        )}
      </div>
    </section>
  );
}
