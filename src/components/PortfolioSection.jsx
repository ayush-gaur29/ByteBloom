import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Layers, X } from 'lucide-react';
import { EASE_PREMIUM, fadeInUp, VIEWPORT_CONFIG } from '../animations/variants';
import { PROJECTS } from '../data/projects';
import { cn } from '../utils/cn';
import { ProjectMockup } from './ProjectMockup';
import { Button } from './ui/Button';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from './ui/Pagination';
import { SectionLabel } from './ui/SectionLabel';

const ITEMS_PER_PAGE = 4;

export function PortfolioSection() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const gridRef = useRef(null);

  const categories = ['All', ...Array.from(new Set(PROJECTS.map((p) => p.industry)))];

  const featuredProject = PROJECTS.find((p) => p.featured) || PROJECTS[0];
  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS.filter((p) => p.id !== featuredProject.id)
      : PROJECTS.filter((p) => p.industry === activeCategory);

  const totalPages = Math.ceil(filteredProjects.length / ITEMS_PER_PAGE);
  const safePage = Math.min(currentPage, Math.max(1, totalPages));
  const paginatedProjects = filteredProjects.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    if (gridRef.current) {
      gridRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="work"
      className="relative overflow-hidden bg-[#ECF0E6] py-20 text-[#0B1912] sm:py-28"
    >
      <div className="bg-grid-light pointer-events-none absolute inset-0 opacity-50" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Category Filter Bar */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <SectionLabel tone="light">PORTFOLIO ARCHIVE</SectionLabel>
            <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold leading-[1.08] tracking-tight text-[#0B1912] sm:text-5xl">
              Crafted across{' '}
              <span className="inline-block rounded-lg bg-[#0B1912] px-2.5 py-0.5 text-[#C8FF00]">
                industries.
              </span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category)}
                  className={cn(
                    'relative rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors cursor-pointer',
                    isActive
                      ? 'text-[#C8FF00]'
                      : 'border border-[#0B1912]/12 bg-white/80 text-[#42594D] hover:border-[#0B1912]/30 hover:text-[#0B1912]'
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="workFilterPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#0B1912]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Featured Project (shown when All is active) */}
        {activeCategory === 'All' && (
          <motion.article
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            whileHover={{ y: -4, transition: { duration: 0.25, ease: EASE_PREMIUM } }}
            className="group mt-12 grid items-center gap-8 rounded-3xl border border-[#0B1912]/12 bg-white p-6 shadow-[0_20px_50px_rgba(11,25,18,0.06)] lg:grid-cols-12 lg:p-10"
          >
          <div className="lg:col-span-7">
            <ProjectMockup
              type={featuredProject.mockupType}
              title={featuredProject.title}
              screenshot={featuredProject.screenshot}
              url={featuredProject.url}
            />
          </div>

          <div className="lg:col-span-5 lg:pl-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#0B1912] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#C8FF00]">
                Featured • {featuredProject.year}
              </span>
              <span className="rounded-full border border-[#0B1912]/15 px-3 py-1 text-[11px] font-semibold text-[#185A38]">
                {featuredProject.industry}
              </span>
              <span className="rounded-full bg-[#F5F7F2] px-3 py-1 text-[11px] font-medium text-[#42594D]">
                {featuredProject.badge}
              </span>
            </div>

            <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#0B1912] sm:text-3xl">
              {featuredProject.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#42594D] sm:text-base">
              {featuredProject.summary}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {featuredProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-[#0B1912]/10 bg-[#F5F7F2] px-2.5 py-1 font-mono text-[11px] text-[#0B1912]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button
                variant="forest"
                onClick={() => setSelectedProject(featuredProject)}
              >
                View Details
              </Button>
              {featuredProject.url && (
                <Button
                  href={featuredProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outlineDark"
                >
                  Live Site
                </Button>
              )}
            </div>
          </div>
          </motion.article>
        )}

        {/* Animated Filtered Project Grid */}
        <div ref={gridRef} className="scroll-mt-28">
          <motion.div layout className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {paginatedProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.04,
                  ease: EASE_PREMIUM,
                }}
                whileHover={{
                  y: -5,
                  transition: { duration: 0.25, ease: EASE_PREMIUM },
                }}
                className={cn(
                  'group flex flex-col justify-between rounded-3xl border border-[#0B1912]/12 bg-white p-6 transition-colors duration-300 hover:border-[#185A38]/40 hover:shadow-[0_20px_50px_rgba(11,25,18,0.08)] sm:p-7'
                )}
              >
              <div>
                <ProjectMockup
                  type={project.mockupType}
                  title={project.title}
                  screenshot={project.screenshot}
                  url={project.url}
                />

                <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#185A38]/10 px-3 py-1 text-[11px] font-semibold text-[#185A38]">
                      {project.industry}
                    </span>
                    <span className="rounded-full border border-[#0B1912]/10 px-2.5 py-1 text-[10px] font-medium text-[#42594D]">
                      {project.badge}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[#42594D]">
                    {project.year}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-[#0B1912] sm:text-2xl">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#42594D]">
                  {project.summary}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#0B1912]/10 pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-[#F5F7F2] px-2.5 py-1 font-mono text-[10px] text-[#0B1912]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-[#0B1912]/15 bg-[#F5F7F2] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0B1912] transition-colors hover:border-[#0B1912] hover:bg-[#C8FF00]"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0B1912] transition-colors hover:text-[#185A38] cursor-pointer"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {totalPages > 1 && (
          <Pagination className="mt-12">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  disabled={safePage <= 1}
                  onClick={() => handlePageChange(safePage - 1)}
                />
              </PaginationItem>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <PaginationItem key={page}>
                  <PaginationLink
                    isActive={page === safePage}
                    onClick={() => handlePageChange(page)}
                  >
                    {page}
                  </PaginationLink>
                </PaginationItem>
              ))}

              <PaginationItem>
                <PaginationNext
                  disabled={safePage >= totalPages}
                  onClick={() => handlePageChange(safePage + 1)}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        )}
        </div>
      </div>

      {/* Interactive Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1912]/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#F5F7F2]/15 bg-[#0B1912] p-6 text-[#F5F7F2] shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F5F7F2]/15 text-[#F5F7F2] transition-colors hover:border-[#C8FF00] hover:text-[#C8FF00] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-wrap items-center gap-2 pr-10">
                <span className="rounded-full bg-[#C8FF00] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0B1912]">
                  {selectedProject.year}
                </span>
                <span className="rounded-full border border-[#F5F7F2]/15 px-3 py-1 text-[11px] font-medium text-[#F5F7F2]">
                  {selectedProject.badge}
                </span>
                <span className="rounded-full border border-[#F5F7F2]/15 px-3 py-1 text-[11px] font-medium text-[#93A89C]">
                  {selectedProject.industry}
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-[#F5F7F2] sm:text-3xl">
                {selectedProject.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#93A89C] sm:text-base">
                {selectedProject.summary}
              </p>

              <div className="mt-6">
                <ProjectMockup
                  type={selectedProject.mockupType}
                  title={selectedProject.title}
                  screenshot={selectedProject.screenshot}
                  url={selectedProject.url}
                />
              </div>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C8FF00]">
                    <Layers className="h-3.5 w-3.5" />
                    Scope &amp; Deliverables
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-[#F5F7F2]/85">
                    {selectedProject.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#C8FF00]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#C8FF00]">
                    Technology Architecture
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-[#F5F7F2]/12 bg-[#12271C] px-3 py-1.5 font-mono text-xs text-[#F5F7F2]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#F5F7F2]/10 pt-5">
                {selectedProject.url ? (
                  <Button
                    href={selectedProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outlineLight"
                  >
                    Visit Live Site
                  </Button>
                ) : (
                  <span className="text-xs text-[#93A89C]">
                    Conceptual showcase — ready for your custom project.
                  </span>
                )}
                <Button
                  to="/contact"
                  variant="lime"
                  onClick={() => setSelectedProject(null)}
                >
                  Build Something Similar
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
