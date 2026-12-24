import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Layers, X } from 'lucide-react';
import { fadeInUp, VIEWPORT_CONFIG } from '../animations/variants';
import { PROJECTS } from '../data/projects';
import { cn } from '../utils/cn';
import { ProjectMockup } from './ProjectMockup';
import { Button } from './ui/Button';
import { SectionLabel } from './ui/SectionLabel';

export function PortfolioSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  const featuredProject = PROJECTS.find((p) => p.featured) || PROJECTS[0];
  const remainingProjects = PROJECTS.filter((p) => p.id !== featuredProject.id);

  return (
    <section
      id="work"
      className="relative overflow-hidden bg-[#F5F7F2] py-24 text-[#0B1912] sm:py-32"
    >
      <div className="bg-grid-light pointer-events-none absolute inset-0 opacity-50" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <SectionLabel tone="light">SELECTED PROJECTS</SectionLabel>
            <h2 className="mt-5 max-w-2xl font-display text-3xl font-bold leading-[1.08] tracking-tight text-[#0B1912] sm:text-5xl">
              Good ideas deserve{' '}
              <span className="underline decoration-[#C8FF00] decoration-4 underline-offset-8">
                great execution.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#42594D] sm:text-base">
            Explore our industry demonstration concepts showcasing how ByteBloom
            Studio architects storefronts, web applications, and digital platforms.
          </p>
        </motion.div>

        {/* Featured Project */}
        <motion.article
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="group mt-14 grid items-center gap-8 rounded-3xl border border-[#0B1912]/12 bg-white p-6 shadow-[0_20px_50px_rgba(11,25,18,0.06)] lg:grid-cols-12 lg:p-10"
        >
          <div className="lg:col-span-7">
            <ProjectMockup
              type={featuredProject.mockupType}
              title={featuredProject.title}
            />
          </div>

          <div className="lg:col-span-5 lg:pl-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#0B1912] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#C8FF00]">
                Featured Concept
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

            <div className="mt-7">
              <Button
                variant="forest"
                onClick={() => setSelectedProject(featuredProject)}
              >
                View Project
              </Button>
            </div>
          </div>
        </motion.article>

        {/* Alternating Editorial Project Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {remainingProjects.map((project, index) => (
            <motion.article
              key={project.id}
              variants={fadeInUp}
              custom={index * 0.05}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className={cn(
                'group flex flex-col justify-between rounded-3xl border border-[#0B1912]/12 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#185A38]/40 hover:shadow-[0_20px_50px_rgba(11,25,18,0.08)] sm:p-7',
                index % 3 === 0 ? 'md:translate-y-0' : ''
              )}
            >
              <div>
                <ProjectMockup type={project.mockupType} title={project.title} />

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

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0B1912] transition-colors hover:text-[#185A38] cursor-pointer"
                >
                  <span>View Project</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </motion.article>
          ))}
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
                <span className="text-xs text-[#93A89C]">
                  Conceptual showcase — ready for your custom project.
                </span>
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
