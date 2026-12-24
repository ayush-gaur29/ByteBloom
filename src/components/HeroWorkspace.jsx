import { motion } from 'framer-motion';
import { Activity, Code2, Globe, Layers } from 'lucide-react';
import { EASE_PREMIUM } from '../animations/variants';
import { useMouseParallax } from '../hooks/useMouseParallax';

export function HeroWorkspace() {
  const parallax = useMouseParallax(16);

  return (
    <div className="relative mx-auto flex w-full max-w-[540px] items-center justify-center py-6 lg:py-0">
      {/* Sculptural Atmospheric Aura (Ref 2 organic depth in ByteBloom palette) */}
      <div
        aria-hidden="true"
        style={{
          transform: `translate3d(${parallax.x * 0.25}px, ${parallax.y * 0.25}px, 0)`,
        }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center transition-transform duration-300 ease-out"
      >
        <div className="h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle_at_35%_35%,rgba(200,255,0,0.28),rgba(24,90,56,0.55)_45%,rgba(11,25,18,0)_75%)] blur-2xl sm:h-[430px] sm:w-[430px]" />
      </div>

      {/* Architectural Wireframe Rings & Crosshairs (Ref 2) */}
      <svg
        viewBox="0 0 500 500"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute h-[112%] w-[112%] opacity-65"
      >
        <circle
          cx="250"
          cy="250"
          r="205"
          stroke="#F5F7F2"
          strokeOpacity="0.12"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle
          cx="250"
          cy="250"
          r="150"
          stroke="#C8FF00"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        {/* Plus crosshairs */}
        <path d="M250 32V48M242 40H258" stroke="#C8FF00" strokeWidth="1.2" />
        <path d="M250 452V468M242 460H258" stroke="#F5F7F2" strokeOpacity="0.4" strokeWidth="1.2" />
        <path d="M40 250H56M48 242V258" stroke="#F5F7F2" strokeOpacity="0.4" strokeWidth="1.2" />
        <path d="M444 250H460M452 242V258" stroke="#C8FF00" strokeWidth="1.2" />
      </svg>

      {/* Layered Sculptural + Interactive Workspace Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.2, ease: EASE_PREMIUM }}
        style={{
          transform: `translate3d(${parallax.x * 0.45}px, ${parallax.y * 0.45}px, 0)`,
        }}
        className="relative z-10 w-full transition-transform duration-200 ease-out"
      >
        {/* Main Glassmorphic Browser Frame */}
        <div className="overflow-hidden rounded-2xl border border-[#F5F7F2]/16 bg-[#12271C]/88 shadow-[0_32px_90px_rgba(0,0,0,0.65)] backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-[#F5F7F2]/10 bg-[#0B1912]/90 px-4 py-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#F5F7F2]/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#F5F7F2]/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#C8FF00]" />
            </div>
            <div className="flex items-center gap-2 rounded-full border border-[#F5F7F2]/10 bg-[#12271C] px-3 py-1 text-[10px] font-medium tracking-wider text-[#93A89C]">
              <Globe className="h-3 w-3 text-[#C8FF00]" />
              <span>bytebloom.studio / core</span>
            </div>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#C8FF00]">
              Live
            </span>
          </div>

          <div className="p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#93A89C]">
                  System Architecture
                </p>
                <h3 className="mt-1 font-display text-base font-bold text-[#F5F7F2] sm:text-lg">
                  Modular Web &amp; App Engine
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C8FF00]/15 px-3 py-1 text-[11px] font-semibold text-[#C8FF00]">
                <Activity className="h-3.5 w-3.5" />
                Active
              </span>
            </div>

            {/* Interactive-looking Telemetry Bars */}
            <div className="mt-5 rounded-xl border border-[#F5F7F2]/10 bg-[#0B1912]/80 p-4">
              <div className="mb-3 flex items-center justify-between text-[11px] text-[#93A89C]">
                <span>Design × Engineering Output</span>
                <span className="font-mono text-[#C8FF00]">v2.6</span>
              </div>
              <div className="flex h-20 items-end gap-2">
                {[38, 56, 46, 74, 62, 86, 78, 96, 88, 100].map((height, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.4 + idx * 0.05,
                      ease: EASE_PREMIUM,
                    }}
                    style={{ height: `${height}%`, originY: 1 }}
                    className={
                      idx >= 8
                        ? 'flex-1 rounded-t-sm bg-[#C8FF00]'
                        : 'flex-1 rounded-t-sm bg-[#185A38] transition-colors hover:bg-[#C8FF00]/75'
                    }
                  />
                ))}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2.5">
              {[
                { label: 'UI/UX', value: 'Editorial' },
                { label: 'Stack', value: 'Full-Stack' },
                { label: 'Speed', value: 'Optimized' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-[#F5F7F2]/10 bg-[#0B1912]/70 p-2.5"
                >
                  <p className="font-mono text-[9px] uppercase tracking-wider text-[#93A89C]">
                    {item.label}
                  </p>
                  <p className="mt-0.5 font-display text-xs font-semibold text-[#F5F7F2]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating Code Snippet (Bottom-Right overlap) */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            transform: `translate3d(${-parallax.x * 0.35}px, ${-parallax.y * 0.35}px, 0)`,
          }}
          className="mt-3 rounded-xl border border-[#C8FF00]/30 bg-[#0B1912]/95 p-3.5 shadow-2xl backdrop-blur-xl sm:absolute sm:-bottom-7 sm:-right-6 sm:mt-0 sm:w-56"
        >
          <div className="mb-1.5 flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-mono text-[10px] font-semibold text-[#C8FF00]">
              <Code2 className="h-3 w-3" />
              bloom.config.js
            </span>
            <Layers className="h-3 w-3 text-[#93A89C]" />
          </div>
          <pre className="font-mono text-[10px] leading-relaxed text-[#93A89C]">
            <code>
              <span className="text-[#C8FF00]">export</span> const studio = {'{'}
              {'\n'}  craft: <span className="text-[#F5F7F2]">&quot;Precision&quot;</span>,
              {'\n'}  bloom: <span className="text-[#C8FF00]">true</span>
              {'\n'}
              {'}'};
            </code>
          </pre>
        </motion.div>
      </motion.div>
    </div>
  );
}
