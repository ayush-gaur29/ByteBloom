import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EASE_PREMIUM } from '../../animations/variants';
import servicesHeroShowcase from '../../assets/services-hero-showcase.png';
import workHeroShowcase from '../../assets/work-hero-showcase.png';
import { useMouseParallax } from '../../hooks/useMouseParallax';

export function PageHeroVisual({ variant = 'services' }) {
  const offset = useMouseParallax(14);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.85, delay: 0.12, ease: EASE_PREMIUM }}
      className="relative mx-auto flex h-72 w-full max-w-md items-center justify-center sm:h-80 lg:h-96 lg:max-w-none"
      style={{ perspective: 1200 }}
    >
      {/* Soft ambient emerald + lime radial aura */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.12, 1], opacity: [0.4, 0.65, 0.4] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute h-64 w-64 rounded-full bg-gradient-to-tr from-[#185A38]/30 via-[#C8FF00]/35 to-transparent blur-3xl"
      />

      {/* Interactive 3D Mouse-Tracked Stage */}
      <motion.div
        animate={{
          rotateY: offset.x * 0.9,
          rotateX: -offset.y * 0.9,
        }}
        transition={{ type: 'spring', stiffness: 100, damping: 18 }}
        style={{ transformStyle: 'preserve-3d' }}
        className={
          variant === 'work' || variant === 'services' || variant === 'process'
            ? 'relative flex w-full items-center justify-center'
            : 'relative flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72'
        }
      >
        {variant === 'services' && <Services3DAbstract />}
        {variant === 'work' && <Work3DAbstract />}
        {variant === 'process' && <Process3DAbstract />}
        {variant === 'about' && <About3DAbstract />}
        {variant === 'contact' && <Contact3DAbstract />}
      </motion.div>
    </motion.div>
  );
}

/** Showcase Image for Services Page Hero */
function Services3DAbstract() {
  return (
    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      className="relative flex h-full w-full items-center justify-center"
    >
      <img
        src={servicesHeroShowcase}
        alt="ByteBloom Studio web development, cloud sync, and engineering services"
        className="h-auto w-full max-w-[400px] object-contain mix-blend-multiply drop-shadow-[0_20px_35px_rgba(11,25,18,0.16)]"
      />
    </motion.div>
  );
}

/** Showcase Image for Work Page Hero */
function Work3DAbstract() {
  return (
    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      className="relative flex h-full w-full items-center justify-center"
    >
      <img
        src={workHeroShowcase}
        alt="ByteBloom Studio responsive website and mobile showcase"
        className="h-auto w-full max-w-[440px] object-contain drop-shadow-[0_24px_45px_rgba(11,25,18,0.22)]"
      />
    </motion.div>
  );
}

/** 5-Stage 60fps Motion Graphics Sequence for Process Page Hero */
function Process3DAbstract() {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStage((prev) => (prev + 1) % 5);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const stageLabels = [
    '01 • Idea Generation',
    '02 • Planning & Wireframes',
    '03 • UI/UX Design',
    '04 • Development',
    '05 • Final Implementation',
  ];

  return (
    <div className="relative w-full max-w-[440px] overflow-hidden rounded-3xl border border-[#0B1912]/15 bg-[#0B1912] p-5 text-[#F5F7F2] shadow-[0_28px_65px_rgba(11,25,18,0.28)]">
      <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-55" />

      {/* Top Stage Indicator Bar */}
      <div className="relative z-10 flex items-center justify-between gap-2 pb-4">
        <span className="font-mono text-[11px] font-semibold text-[#C8FF00]">
          {stageLabels[stage]}
        </span>
        <div className="flex items-center gap-1.5">
          {stageLabels.map((label, idx) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              onClick={() => setStage(idx)}
              className={
                idx === stage
                  ? 'h-1.5 w-5 rounded-full bg-[#C8FF00] transition-all cursor-pointer'
                  : 'h-1.5 w-1.5 rounded-full bg-[#F5F7F2]/25 transition-all hover:bg-[#F5F7F2]/50 cursor-pointer'
              }
            />
          ))}
        </div>
      </div>

      {/* 60fps Vector Stage Viewport */}
      <div className="relative z-10 flex h-56 items-center justify-center overflow-hidden rounded-2xl border border-[#F5F7F2]/10 bg-[#101C17] p-4 sm:h-60">
        <AnimatePresence mode="wait">
          {stage === 0 && (
            <motion.svg
              key="stage-idea"
              viewBox="0 0 320 200"
              className="h-full w-full"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.45, ease: EASE_PREMIUM }}
            >
              {/* Glowing radial behind lightbulb */}
              <motion.circle
                cx="160"
                cy="92"
                r="52"
                fill="rgba(200,255,0,0.16)"
                animate={{ r: [48, 58, 48], opacity: [0.5, 0.9, 0.5] }}
                transition={{ duration: 2.2, repeat: Infinity }}
              />
              {/* Lightbulb */}
              <path
                d="M160 44 C136 44, 120 62, 120 84 C120 100, 132 110, 138 122 L182 122 C188 110, 200 100, 200 84 C200 62, 184 44, 160 44 Z"
                fill="#12271C"
                stroke="#C8FF00"
                strokeWidth="3"
              />
              <rect x="142" y="126" width="36" height="8" rx="4" fill="#C8FF00" />
              <rect x="147" y="138" width="26" height="7" rx="3.5" fill="#185A38" />
              <motion.path
                d="M148 86 L156 74 L164 86 L172 74"
                stroke="#C8FF00"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.4, repeat: Infinity }}
              />
              {/* Floating creative idea elements */}
              <motion.rect
                x="44"
                y="46"
                width="36"
                height="26"
                rx="6"
                fill="#0B1912"
                stroke="#185A38"
                strokeWidth="2"
                animate={{ y: [46, 38, 46] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              />
              <motion.circle
                cx="256"
                cy="62"
                r="14"
                fill="#0B1912"
                stroke="#C8FF00"
                strokeWidth="2"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 2.2, repeat: Infinity }}
              />
              <motion.path
                d="M236 138 L272 138 L254 112 Z"
                fill="#185A38"
                stroke="#C8FF00"
                strokeWidth="2"
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 2.6, repeat: Infinity }}
              />
            </motion.svg>
          )}

          {stage === 1 && (
            <motion.svg
              key="stage-plan"
              viewBox="0 0 320 200"
              className="h-full w-full"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: EASE_PREMIUM }}
            >
              {/* Wireframe Browser Frame */}
              <rect x="36" y="20" width="248" height="160" rx="14" fill="#0B1912" stroke="#185A38" strokeWidth="2" />
              <line x1="36" y1="44" x2="284" y2="44" stroke="#185A38" strokeWidth="1.5" />
              <circle cx="52" cy="32" r="3.5" fill="#C8FF00" />
              <circle cx="64" cy="32" r="3.5" fill="#185A38" />
              {/* Structured Layout Blocks */}
              <motion.rect
                x="52"
                y="56"
                width="136"
                height="48"
                rx="8"
                fill="#12271C"
                stroke="#C8FF00"
                strokeWidth="1.8"
                strokeDasharray="5 4"
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4 }}
              />
              <motion.rect
                x="198"
                y="56"
                width="70"
                height="48"
                rx="8"
                fill="#185A38"
                fillOpacity="0.45"
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.15 }}
              />
              {[0, 1, 2].map((col) => (
                <motion.rect
                  key={col}
                  x={52 + col * 74}
                  y="116"
                  width="68"
                  height="48"
                  rx="8"
                  fill="#12271C"
                  stroke="#185A38"
                  strokeWidth="1.5"
                  initial={{ y: 126, opacity: 0 }}
                  animate={{ y: 116, opacity: 1 }}
                  transition={{ duration: 0.35, delay: 0.25 + col * 0.1 }}
                />
              ))}
            </motion.svg>
          )}

          {stage === 2 && (
            <motion.svg
              key="stage-ui"
              viewBox="0 0 320 200"
              className="h-full w-full"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.45, ease: EASE_PREMIUM }}
            >
              {/* Design Canvas */}
              <rect x="84" y="22" width="202" height="156" rx="14" fill="#0B1912" stroke="#185A38" strokeWidth="2" />
              {/* Typography Aa Card */}
              <motion.g
                initial={{ x: -10, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                <rect x="100" y="38" width="66" height="58" rx="10" fill="#C8FF00" />
                <text x="115" y="76" fill="#0B1912" fontSize="26" fontWeight="bold" fontFamily="sans-serif">
                  Aa
                </text>
              </motion.g>
              {/* Color Palette Swatches */}
              {['#0B1912', '#185A38', '#C8FF00', '#F5F7F2'].map((hex, i) => (
                <motion.rect
                  key={hex}
                  x={180 + (i % 2) * 44}
                  y={38 + Math.floor(i / 2) * 32}
                  width="36"
                  height="24"
                  rx="6"
                  fill={hex}
                  stroke="#F5F7F2"
                  strokeOpacity="0.25"
                  initial={{ scale: 0.7 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.08 }}
                />
              ))}
              {/* UI Button Component */}
              <motion.rect
                x="100"
                y="116"
                width="168"
                height="42"
                rx="10"
                fill="#12271C"
                stroke="#C8FF00"
                strokeWidth="1.5"
                animate={{ y: [116, 112, 116] }}
                transition={{ duration: 2.2, repeat: Infinity }}
              />
              <rect x="114" y="130" width="76" height="14" rx="7" fill="#C8FF00" />
              {/* Designer Character Silhouette */}
              <circle cx="48" cy="72" r="14" fill="#F5F7F2" />
              <path d="M26 168 L34 102 C36 92, 60 92, 62 102 L70 168 Z" fill="#C8FF00" />
              <motion.line
                x1="58"
                y1="108"
                x2="96"
                y2="82"
                stroke="#F5F7F2"
                strokeWidth="6"
                strokeLinecap="round"
                animate={{ y2: [82, 72, 82] }}
                transition={{ duration: 1.8, repeat: Infinity }}
              />
            </motion.svg>
          )}

          {stage === 3 && (
            <motion.svg
              key="stage-dev"
              viewBox="0 0 320 200"
              className="h-full w-full"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.45, ease: EASE_PREMIUM }}
            >
              {/* Code Editor Window */}
              <rect x="34" y="20" width="252" height="160" rx="14" fill="#0B1912" stroke="#185A38" strokeWidth="2" />
              <text x="50" y="44" fill="#C8FF00" fontSize="13" fontWeight="bold" fontFamily="monospace">
                &lt;/&gt; App.jsx
              </text>
              {[
                { w: 140, c: '#C8FF00', y: 64 },
                { w: 190, c: '#F5F7F2', y: 84 },
                { w: 110, c: '#185A38', y: 104 },
                { w: 170, c: '#C8FF00', y: 124 },
                { w: 130, c: '#93A89C', y: 144 },
              ].map((line, i) => (
                <motion.rect
                  key={line.y}
                  x="50"
                  y={line.y}
                  height="8"
                  rx="4"
                  fill={line.c}
                  initial={{ width: 0 }}
                  animate={{ width: line.w }}
                  transition={{ duration: 0.45, delay: i * 0.12, ease: EASE_PREMIUM }}
                />
              ))}
              {/* Live Connected Node */}
              <motion.circle
                cx="256"
                cy="144"
                r="10"
                fill="#C8FF00"
                animate={{ scale: [1, 1.25, 1] }}
                transition={{ duration: 1.4, repeat: Infinity }}
              />
            </motion.svg>
          )}

          {stage === 4 && (
            <motion.svg
              key="stage-launch"
              viewBox="0 0 320 200"
              className="h-full w-full"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.45, ease: EASE_PREMIUM }}
            >
              {/* Desktop Monitor */}
              <rect x="30" y="22" width="198" height="128" rx="12" fill="#0B1912" stroke="#C8FF00" strokeWidth="2.5" />
              <rect x="114" y="150" width="30" height="18" fill="#185A38" />
              <rect x="94" y="168" width="70" height="7" rx="3.5" fill="#C8FF00" />
              {/* Rendered Website UI inside Monitor */}
              <rect x="44" y="38" width="84" height="16" rx="4" fill="#C8FF00" />
              <rect x="44" y="62" width="110" height="8" rx="4" fill="#F5F7F2" fillOpacity="0.8" />
              <rect x="44" y="76" width="88" height="8" rx="4" fill="#93A89C" fillOpacity="0.6" />
              <rect x="44" y="96" width="60" height="22" rx="11" fill="#185A38" />
              <rect x="164" y="38" width="48" height="96" rx="8" fill="#12271C" stroke="#185A38" strokeWidth="1.5" />

              {/* Companion Smartphone */}
              <motion.g
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.15 }}
              >
                <rect x="214" y="54" width="72" height="122" rx="14" fill="#0B1912" stroke="#C8FF00" strokeWidth="2.5" />
                <rect x="226" y="72" width="48" height="22" rx="6" fill="#C8FF00" />
                <rect x="226" y="102" width="48" height="28" rx="6" fill="#185A38" />
                <rect x="226" y="138" width="48" height="20" rx="6" fill="#12271C" />
              </motion.g>
            </motion.svg>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/** 3D Counter-Rotating Gyroscopic Studio Core for About */
function About3DAbstract() {
  return (
    <div className="relative flex h-full w-full items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
      <motion.div
        animate={{ rotateX: [0, 360], rotateY: [0, 180] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
        style={{ transformStyle: 'preserve-3d' }}
        className="absolute h-56 w-56 rounded-full border-2 border-[#0B1912]/35"
      />
      <motion.div
        animate={{ rotateY: [0, 360], rotateZ: [0, 180] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
        style={{ transformStyle: 'preserve-3d' }}
        className="absolute h-44 w-44 rounded-full border-2 border-[#185A38]/75"
      />
      <motion.div
        animate={{ rotateX: [45, 405], rotateZ: [0, -360] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
        style={{ transformStyle: 'preserve-3d' }}
        className="absolute h-32 w-32 rounded-full border-2 border-[#C8FF00] shadow-[0_0_24px_rgba(200,255,0,0.3)]"
      />

      {/* Glowing Core Diamond */}
      <motion.div
        animate={{ rotate: [0, 90, 180, 270, 360], scale: [0.9, 1.08, 0.9] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="h-12 w-12 rounded-xl bg-[#0B1912] ring-2 ring-[#C8FF00] shadow-[0_0_30px_rgba(200,255,0,0.5)]"
      />
    </div>
  );
}

/** Animated Transparent Telephone Visual for Contact Page Hero */
function Contact3DAbstract() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      {/* Expanding Call Signal Waves */}
      {[0, 1, 2].map((wave) => (
        <motion.div
          key={wave}
          initial={{ scale: 0.55, opacity: 0.7 }}
          animate={{ scale: 1.45, opacity: 0 }}
          transition={{
            duration: 2.8,
            delay: wave * 0.9,
            repeat: Infinity,
            ease: 'easeOut',
          }}
          className="pointer-events-none absolute h-52 w-52 rounded-full border-2 border-[#C8FF00]/75"
        />
      ))}

      {/* Floating Telephone SVG (100% Transparent Background) */}
      <motion.svg
        viewBox="0 0 260 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 h-60 w-60 drop-shadow-[0_22px_35px_rgba(11,25,18,0.22)] sm:h-68 sm:w-68"
        aria-label="Animated ByteBloom Studio telephone"
      >
        {/* Coiled Cord */}
        <motion.path
          d="M66 136 C42 146, 40 166, 62 172 C42 180, 44 198, 72 198"
          stroke="#185A38"
          strokeWidth="6"
          strokeLinecap="round"
          animate={{ pathLength: [0.92, 1, 0.92] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Telephone Base Body */}
        <path
          d="M64 128 C64 114, 76 104, 92 104 L168 104 C184 104, 196 114, 196 128 L206 184 C208 196, 198 206, 184 206 L76 206 C62 206, 52 196, 54 184 Z"
          fill="#0B1912"
          stroke="#185A38"
          strokeWidth="3"
        />

        {/* Base Top Highlight */}
        <rect x="84" y="100" width="92" height="10" rx="5" fill="#185A38" />

        {/* Glowing Center Dial / Keypad Ring */}
        <circle
          cx="130"
          cy="158"
          r="32"
          fill="#12271C"
          stroke="#C8FF00"
          strokeWidth="2.5"
        />
        <motion.circle
          cx="130"
          cy="158"
          r="21"
          fill="#0B1912"
          stroke="#185A38"
          strokeWidth="2"
          animate={{ rotate: [0, 20, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Dial Dots */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const dx = 130 + Math.cos(rad) * 24;
          const dy = 158 + Math.sin(rad) * 24;
          return (
            <circle
              key={deg}
              cx={dx}
              cy={dy}
              r="2.6"
              fill={deg % 90 === 0 ? '#C8FF00' : '#93A89C'}
            />
          );
        })}

        {/* Center Lime Core */}
        <motion.circle
          cx="130"
          cy="158"
          r="7"
          fill="#C8FF00"
          animate={{ scale: [1, 1.25, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Cradle Pillars */}
        <rect x="86" y="88" width="14" height="18" rx="4" fill="#0B1912" stroke="#185A38" strokeWidth="2" />
        <rect x="160" y="88" width="14" height="18" rx="4" fill="#0B1912" stroke="#185A38" strokeWidth="2" />

        {/* Ringing Handset Receiver */}
        <motion.g
          style={{ originX: '130px', originY: '76px' }}
          animate={{
            y: [0, -7, -2, -7, 0],
            rotate: [0, -5, 5, -4, 4, 0],
          }}
          transition={{
            duration: 1.6,
            repeat: Infinity,
            repeatDelay: 1.4,
            ease: 'easeInOut',
          }}
        >
          <path
            d="M48 78 C46 52, 84 42, 130 42 C176 42, 214 52, 212 78 C211 90, 198 96, 184 94 C172 92, 168 82, 164 76 C154 70, 106 70, 96 76 C92 82, 88 92, 76 94 C62 96, 49 90, 48 78 Z"
            fill="#0B1912"
            stroke="#C8FF00"
            strokeWidth="3"
          />
          {/* Handset Accent Strip */}
          <path
            d="M92 54 C115 49, 145 49, 168 54"
            stroke="#C8FF00"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Left & Right Earpiece Cushions */}
          <rect x="54" y="78" width="28" height="10" rx="5" fill="#185A38" />
          <rect x="178" y="78" width="28" height="10" rx="5" fill="#185A38" />
        </motion.g>

        {/* Ringing Sound Arcs Above Handset */}
        <motion.path
          d="M52 44 C58 34, 68 28, 78 26"
          stroke="#C8FF00"
          strokeWidth="3"
          strokeLinecap="round"
          animate={{ opacity: [0, 1, 0], scale: [0.92, 1.06, 0.92] }}
          transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 1.4 }}
        />
        <motion.path
          d="M208 44 C202 34, 192 28, 182 26"
          stroke="#C8FF00"
          strokeWidth="3"
          strokeLinecap="round"
          animate={{ opacity: [0, 1, 0], scale: [0.92, 1.06, 0.92] }}
          transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 1.4 }}
        />
      </motion.svg>
    </div>
  );
}
