export function ServiceVisualPreview({ type }) {
  if (type === 'ui-system') {
    return (
      <div className="mt-6 rounded-xl border border-[#F5F7F2]/10 bg-[#0B1912]/70 p-4">
        <div className="flex items-center justify-between text-[10px] font-mono text-[#93A89C]">
          <span>GRID SYSTEM // 12-COL</span>
          <span className="text-[#C8FF00]">AA CONTRAST</span>
        </div>
        <div className="mt-3 grid grid-cols-4 gap-2">
          <div className="col-span-2 h-10 rounded-lg bg-[#185A38]/60 p-2">
            <div className="h-2 w-12 rounded bg-[#C8FF00]" />
            <div className="mt-1.5 h-1.5 w-16 rounded bg-[#F5F7F2]/30" />
          </div>
          <div className="h-10 rounded-lg border border-[#F5F7F2]/15 bg-[#12271C]" />
          <div className="h-10 rounded-lg border border-[#C8FF00]/30 bg-[#C8FF00]/10" />
        </div>
      </div>
    );
  }

  if (type === 'code-node') {
    return (
      <div className="mt-6 rounded-xl border border-[#F5F7F2]/10 bg-[#0B1912]/70 p-3.5 font-mono text-[10px] text-[#93A89C]">
        <div className="flex items-center gap-2 text-[#C8FF00]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C8FF00]" />
          <span>POST /api/v1/deploy</span>
        </div>
        <p className="mt-1.5 text-[#F5F7F2]/80">status: 200 OK • edge-cached</p>
      </div>
    );
  }

  if (type === 'commerce') {
    return (
      <div className="mt-6 flex items-center justify-between rounded-xl border border-[#F5F7F2]/10 bg-[#0B1912]/70 p-3.5">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-[#185A38]" />
          <div>
            <div className="h-2 w-20 rounded bg-[#F5F7F2]/70" />
            <div className="mt-1.5 h-1.5 w-12 rounded bg-[#93A89C]/50" />
          </div>
        </div>
        <span className="rounded-full bg-[#C8FF00] px-2.5 py-1 text-[10px] font-bold text-[#0B1912]">
          Checkout
        </span>
      </div>
    );
  }

  if (type === 'dashboard') {
    return (
      <div className="mt-6 rounded-xl border border-[#F5F7F2]/10 bg-[#0B1912]/70 p-4">
        <div className="flex items-end gap-1.5 h-12">
          {[40, 65, 52, 85, 70, 95, 88].map((h, i) => (
            <div
              key={i}
              style={{ height: `${h}%` }}
              className={
                i === 5
                  ? 'flex-1 rounded-t bg-[#C8FF00]'
                  : 'flex-1 rounded-t bg-[#185A38]'
              }
            />
          ))}
        </div>
      </div>
    );
  }

  if (type === 'mobile-app') {
    return (
      <div className="mt-6 flex items-center justify-between rounded-xl border border-[#F5F7F2]/10 bg-[#0B1912]/70 p-3.5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-6 flex-col items-center justify-between rounded-md border border-[#C8FF00]/50 bg-[#12271C] p-1">
            <span className="h-0.5 w-2 rounded-full bg-[#C8FF00]" />
            <span className="h-1.5 w-3 rounded-sm bg-[#185A38]" />
          </div>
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
      <div className="mt-6 flex items-center justify-between rounded-xl border border-[#F5F7F2]/10 bg-[#0B1912]/70 p-3.5">
        <div>
          <p className="text-[10px] uppercase tracking-wider text-[#93A89C]">
            Core Web Vitals
          </p>
          <p className="mt-0.5 font-mono text-xs font-semibold text-[#C8FF00]">
            LCP • CLS • INP Optimized
          </p>
        </div>
        <span className="rounded-md border border-[#C8FF00]/30 px-2 py-1 font-mono text-[10px] text-[#C8FF00]">
          SEO+
        </span>
      </div>
    );
  }

  return (
    <div className="mt-6 flex items-center justify-between rounded-xl border border-[#F5F7F2]/10 bg-[#0B1912]/70 p-3.5">
      <div className="flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full bg-[#C8FF00]" />
        <span className="font-mono text-[11px] text-[#F5F7F2]">
          System Health: Active
        </span>
      </div>
      <span className="text-[10px] font-mono text-[#93A89C]">Continuous Care</span>
    </div>
  );
}
