import { motion } from 'framer-motion';
import { EASE_PREMIUM } from '../animations/variants';

export function ServiceVisualPreview({ type }) {
  if (type === 'ui-system') {
    return (
      <div className="mt-6 rounded-xl border border-[#F5F7F2]/10 bg-[#0B1912]/80 p-4">
        <div className="flex items-center justify-between font-mono text-[10px] text-[#93A89C]">
          <span>GRID SYSTEM // 12-COL</span>
          <motion.span
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            className="text-[#C8FF00]"
          >
            AA CONTRAST
          </motion.span>
        </div>
        <div className="mt-3 grid grid-cols-4 gap-2">
          <motion.div
            initial={{ opacity: 0.7, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: EASE_PREMIUM }}
            className="col-span-2 h-10 rounded-lg bg-[#185A38]/70 p-2"
          >
            <motion.div
              animate={{ width: ['48px', '64px', '48px'] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              className="h-2 rounded bg-[#C8FF00]"
            />
            <div className="mt-1.5 h-1.5 w-16 rounded bg-[#F5F7F2]/30" />
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="h-10 rounded-lg border border-[#F5F7F2]/15 bg-[#12271C] transition-colors group-hover:border-[#C8FF00]/30"
          />
          <motion.div
            animate={{
              borderColor: [
                'rgba(200,255,0,0.25)',
                'rgba(200,255,0,0.65)',
                'rgba(200,255,0,0.25)',
              ],
            }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            className="h-10 rounded-lg border bg-[#C8FF00]/10"
          />
        </div>
      </div>
    );
  }

  if (type === 'code-node') {
    return (
      <div className="mt-6 rounded-xl border border-[#F5F7F2]/10 bg-[#0B1912]/80 p-3.5 font-mono text-[10px] text-[#93A89C]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#C8FF00]">
            <motion.span
              animate={{ scale: [1, 1.5, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="h-1.5 w-1.5 rounded-full bg-[#C8FF00]"
            />
            <span>POST /api/v1/deploy</span>
          </div>
          <span className="rounded bg-[#185A38]/50 px-1.5 py-0.5 text-[9px] text-[#C8FF00]">
            14ms
          </span>
        </div>
        <p className="mt-1.5 text-[#F5F7F2]/80">status: 200 OK • edge-cached</p>
      </div>
    );
  }

  if (type === 'commerce') {
    return (
      <div className="mt-6 flex items-center justify-between rounded-xl border border-[#F5F7F2]/10 bg-[#0B1912]/80 p-3.5">
        <div className="flex items-center gap-3">
          <motion.div
            animate={{ rotate: [0, 3, 0, -3, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#185A38]"
          >
            <span className="h-3 w-3 rounded-sm bg-[#C8FF00]/80" />
          </motion.div>
          <div>
            <div className="h-2 w-20 rounded bg-[#F5F7F2]/75" />
            <div className="mt-1.5 h-1.5 w-12 rounded bg-[#93A89C]/50" />
          </div>
        </div>
        <motion.span
          whileHover={{ scale: 1.06 }}
          animate={{
            boxShadow: [
              '0 0 0 0 rgba(200,255,0,0)',
              '0 0 0 5px rgba(200,255,0,0.18)',
              '0 0 0 0 rgba(200,255,0,0)',
            ],
          }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          className="rounded-full bg-[#C8FF00] px-2.5 py-1 text-[10px] font-bold text-[#0B1912]"
        >
          Checkout
        </motion.span>
      </div>
    );
  }

  if (type === 'dashboard') {
    const bars = [40, 65, 52, 85, 70, 95, 88];
    return (
      <div className="mt-6 rounded-xl border border-[#F5F7F2]/10 bg-[#0B1912]/80 p-4">
        <div className="mb-2 flex items-center justify-between font-mono text-[9px] text-[#93A89C]">
          <span>LIVE METRICS</span>
          <span className="text-[#C8FF00]">+38.4%</span>
        </div>
        <div className="flex h-12 items-end gap-1.5">
          {bars.map((h, i) => (
            <motion.div
              key={i}
              initial={{ scaleY: 0.2, opacity: 0.5 }}
              whileInView={{ scaleY: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: i * 0.06,
                ease: EASE_PREMIUM,
              }}
              style={{ height: `${h}%`, originY: 1 }}
              className={
                i === 5
                  ? 'flex-1 rounded-t bg-[#C8FF00]'
                  : 'flex-1 rounded-t bg-[#185A38] transition-colors duration-300 group-hover:bg-[#246E48]'
              }
            />
          ))}
        </div>
      </div>
    );
  }

  if (type === 'mobile-app') {
    return (
      <div className="mt-6 flex items-center justify-between rounded-xl border border-[#F5F7F2]/10 bg-[#0B1912]/80 p-3.5">
        <div className="flex items-center gap-3">
          <motion.div
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-10 w-6 flex-col items-center justify-between rounded-md border border-[#C8FF00]/50 bg-[#12271C] p-1"
          >
            <span className="h-0.5 w-2 rounded-full bg-[#C8FF00]" />
            <span className="h-1.5 w-3 rounded-sm bg-[#185A38]" />
          </motion.div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#93A89C]">
              iOS &amp; Android
            </p>
            <p className="font-mono text-xs font-semibold text-[#C8FF00]">
              Native-Grade UI
            </p>
          </div>
        </div>
        <span className="rounded-md border border-[#C8FF00]/30 px-2 py-1 font-mono text-[10px] text-[#C8FF00]">
          APP
        </span>
      </div>
    );
  }

  if (type === 'analytics') {
    return (
      <div className="mt-6 rounded-xl border border-[#F5F7F2]/10 bg-[#0B1912]/80 p-3.5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-[#93A89C]">
              Core Web Vitals
            </p>
            <p className="mt-0.5 font-mono text-xs font-semibold text-[#C8FF00]">
              LCP • CLS • INP Optimized
            </p>
          </div>
          <span className="rounded-md border border-[#C8FF00]/30 px-2 py-1 font-mono text-[10px] text-[#C8FF00]">
            99+
          </span>
        </div>
        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#12271C]">
          <motion.div
            initial={{ width: '0%' }}
            whileInView={{ width: '96%' }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: EASE_PREMIUM }}
            className="h-full rounded-full bg-[#C8FF00]"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="mt-6 flex items-center justify-between rounded-xl border border-[#F5F7F2]/10 bg-[#0B1912]/80 p-3.5">
      <div className="flex items-center gap-2.5">
        <span className="relative flex h-2.5 w-2.5">
          <motion.span
            animate={{ scale: [1, 2.2, 1], opacity: [0.75, 0, 0.75] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inline-flex h-full w-full rounded-full bg-[#C8FF00]"
          />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#C8FF00]" />
        </span>
        <span className="font-mono text-[11px] text-[#F5F7F2]">
          System Health: Active
        </span>
      </div>
      <span className="font-mono text-[10px] text-[#93A89C]">99.9% Uptime</span>
    </div>
  );
}
