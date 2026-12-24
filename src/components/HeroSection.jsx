import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Plus } from 'lucide-react';
import heroFigureImg from '../assets/hero-figure.jpg';
import { EASE_PREMIUM, heroLineReveal, heroTextStagger } from '../animations/variants';
import { useMouseParallax } from '../hooks/useMouseParallax';

export function HeroSection() {
  const parallax = useMouseParallax(12);

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[linear-gradient(135deg,#E7EAE4_0%,#F5F7F2_48%,#FFFFFF_100%)] pt-24 pb-10 text-[#0B1912] sm:pt-28 sm:pb-12"
    >
      {/* Top Corner Architectural Letters (Exact Reference 2 Framing) */}
      <div className="pointer-events-none absolute inset-x-6 top-24 z-20 hidden justify-between font-mono text-sm font-semibold tracking-[0.2em] text-[#0B1912]/75 sm:inset-x-10 lg:flex">
        <div className="flex flex-col leading-tight">
          <span>B</span>
          <span>B</span>
        </div>
        <div className="flex flex-col items-end leading-tight">
          <span>0</span>
          <span>1</span>
        </div>
      </div>

      {/* Full-Viewport Background Image */}
      <motion.div
        initial={{ opacity: 0, scale: 1.03 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: EASE_PREMIUM }}
        style={{
          transform: `translate3d(${parallax.x * 0.25}px, ${parallax.y * 0.25}px, 0) scale(1.03)`,
        }}
        className="pointer-events-none absolute inset-0 z-0 transition-transform duration-200 ease-out"
      >
        <img
          src={heroFigureImg}
          alt="ByteBloom Studio futuristic white and neon-lime digital sculpture"
          className="h-full w-full select-none object-cover object-center"
        />
        {/* Mobile-only readability scrim so text stays crisp over the helmet */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(245,247,242,0.78)_0%,rgba(245,247,242,0.52)_48%,rgba(245,247,242,0.88)_100%)] lg:hidden"
        />
      </motion.div>

      {/* Main Poster Canvas */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 sm:px-6 lg:px-8">
        <div className="relative flex min-h-[460px] flex-col items-start justify-center py-4 sm:py-6 lg:min-h-[600px] lg:items-center">

          {/* Overlapping Left-to-Center Massive Display Headline (Like "BRAND +" in Reference 2) */}
          <motion.div
            variants={heroTextStagger}
            initial="hidden"
            animate="visible"
            className="relative z-20 w-full text-left lg:pointer-events-none lg:absolute lg:left-0 lg:top-[22%] lg:mt-0 lg:max-w-xl lg:-translate-x-8 xl:-translate-x-14 2xl:-translate-x-20"
          >
            <motion.div
              variants={heroLineReveal}
              className="flex items-start gap-2"
            >
              <h1 className="font-display text-[2.15rem] font-bold uppercase leading-[0.96] tracking-tight text-[#0B1912] sm:text-5xl lg:text-[3.75rem]">
                We turn{' '}
                <span className="bg-[#C8FF00] px-2 text-[#0B1912]">
                  bold ideas
                </span>
                <br />
                into digital
                <br />
                experiences.
              </h1>
              <Plus
                className="mt-1 hidden h-6 w-6 shrink-0 text-[#0B1912]/60 sm:block"
                strokeWidth={1.5}
              />
            </motion.div>
          </motion.div>

          {/* Center-Overlaid Accent Word (Like "DESIGN" over neck in Reference 2) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.7, ease: EASE_PREMIUM }}
            className="pointer-events-none relative z-20 mt-3 lg:mt-0 lg:absolute lg:left-[19%] lg:top-[59%] xl:left-[20%]"
          >
            <span className="font-display text-base font-bold italic tracking-[0.18em] text-[#0B1912] bg-[#C8FF00] px-3 py-0.5 shadow-sm sm:text-xl">
              THAT BLOOM
            </span>
          </motion.div>

          {/* Middle-Right Editorial Block (Like "ADVANTAGES" + micro-copy in Reference 2) */}
          <motion.div
            variants={heroTextStagger}
            initial="hidden"
            animate="visible"
            className="relative z-20 mt-6 w-full rounded-2xl border border-[#0B1912]/10 bg-[#F5F7F2]/88 p-5 shadow-sm backdrop-blur-md lg:absolute lg:right-0 lg:top-[50%] lg:mt-0 lg:max-w-[340px] lg:self-end lg:translate-x-10 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-none xl:translate-x-16 2xl:translate-x-24"
          >
            {/* Pixel-square accent (Reference 2) */}
            <div className="mb-3 flex justify-end gap-1" aria-hidden="true">
              <span className="h-1.5 w-1.5 bg-[#0B1912]" />
              <span className="h-1.5 w-1.5 translate-y-1.5 bg-[#0B1912]" />
              <span className="h-1.5 w-1.5 bg-[#C8FF00]" />
            </div>

            <motion.div variants={heroLineReveal} className="text-left lg:text-right">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#185A38]">
                DIGITAL DESIGN • DEVELOPMENT
              </p>
              <h2 className="mt-1 inline-block border-b-2 border-[#0B1912] pb-0.5 font-display text-lg font-bold uppercase tracking-wide text-[#0B1912]">
                BYTEBLOOM STUDIO
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-[#42594D] sm:text-sm">
                From beautiful websites to powerful web applications, we design
                and develop digital experiences that help businesses move forward.
              </p>
            </motion.div>

            {/* CTAs */}
            <motion.div
              variants={heroLineReveal}
              className="mt-5 flex flex-wrap items-center gap-3 lg:justify-end"
            >
              <Link
                to="/work"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#0B1912] py-2 pl-5 pr-2 text-xs font-bold tracking-tight text-[#F5F7F2] transition-all duration-300 hover:bg-[#185A38]"
              >
                <span>Explore Our Work</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#C8FF00] text-[#0B1912] transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>

              <Link
                to="/contact"
                className="group inline-flex items-center gap-1.5 rounded-full border border-[#0B1912]/25 bg-white/85 px-5 py-2.5 text-xs font-semibold text-[#0B1912] backdrop-blur-sm transition-all duration-300 hover:border-[#0B1912] hover:bg-[#C8FF00]"
              >
                <span>Let&apos;s Build Something</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom-Left "INTRO" + Horizontal Hairline Rule + Brand Stamp (Exact Reference 2 Bottom) */}
      <div className="relative z-20 mx-auto mt-6 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="w-full max-w-md">
            <p className="font-display text-3xl font-semibold tracking-[0.18em] text-[#0B1912] sm:text-4xl">
              BLOOM
            </p>
            <div className="h-[1.5px] w-full bg-[#0B1912]" />
            <div className="mt-2.5 flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#42594D]">
              <span className="inline-block h-2.5 w-2.5 rounded-sm bg-[#0B1912]" />
              <span>BYTEBLOOM STUDIO × DIGITAL GROWTH</span>
            </div>
          </div>

          <a
            href="#about"
            className="inline-flex items-center gap-2 self-start font-mono text-xs font-semibold uppercase tracking-widest text-[#42594D] transition-colors hover:text-[#0B1912] sm:self-end"
          >
            <span>Scroll</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
