import { useState } from 'react';

export function ProjectMockup({ type, title, screenshot, url }) {
  const [isPortrait, setIsPortrait] = useState(false);
  const domain = url ? url.replace(/^https?:\/\//, '').split('/')[0] : '';

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#0B1912]/12 bg-[#0B1912] p-3.5 sm:p-5">
      {/* Desktop Window */}
      <div className="overflow-hidden rounded-xl border border-[#F5F7F2]/12 bg-[#12271C] shadow-xl transition-transform duration-500 group-hover:scale-[1.02]">
        <div className="flex items-center justify-between gap-3 border-b border-[#F5F7F2]/10 bg-[#0B1912] px-3.5 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#F5F7F2]/25" />
            <span className="h-2 w-2 rounded-full bg-[#F5F7F2]/25" />
            <span className="h-2 w-2 rounded-full bg-[#C8FF00]" />
          </div>
          {domain ? (
            <span className="truncate rounded-full bg-[#12271C] px-2.5 py-0.5 font-mono text-[10px] text-[#93A89C]">
              {domain}
            </span>
          ) : (
            <span className="h-2 w-8 rounded-full bg-[#185A38]" />
          )}
        </div>

        {/* Real Front-Page Screenshot or Fallback Wireframe */}
        {screenshot ? (
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B1912]">
            <img
              src={screenshot}
              alt={`${title || 'Project'} front page preview`}
              loading="lazy"
              onLoad={(e) => {
                setIsPortrait(e.currentTarget.naturalHeight > e.currentTarget.naturalWidth);
              }}
              className={
                isPortrait
                  ? 'h-full w-full object-contain py-2 transition-transform duration-700 group-hover:scale-105'
                  : 'h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105'
              }
            />
          </div>
        ) : (
          <div className="p-4 sm:p-5">
          {type === 'ecommerce' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-lg bg-[#0B1912] p-3">
                <div>
                  <div className="h-2 w-24 rounded bg-[#C8FF00]" />
                  <div className="mt-2 h-1.5 w-36 rounded bg-[#F5F7F2]/40" />
                </div>
                <span className="rounded-full bg-[#C8FF00] px-2.5 py-1 text-[9px] font-bold text-[#0B1912]">
                  SHOP NOW
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="rounded-lg border border-[#F5F7F2]/10 bg-[#0B1912]/80 p-2.5"
                  >
                    <div className="h-14 rounded bg-[#185A38]/70" />
                    <div className="mt-2 h-1.5 w-12 rounded bg-[#F5F7F2]/70" />
                    <div className="mt-1 h-1.5 w-8 rounded bg-[#C8FF00]/80" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {type === 'realestate' && (
            <div className="grid grid-cols-5 gap-3">
              <div className="col-span-3 space-y-2">
                <div className="h-20 rounded-lg bg-[#185A38]/80 p-2.5">
                  <span className="rounded bg-[#C8FF00] px-1.5 py-0.5 text-[8px] font-bold text-[#0B1912]">
                    FEATURED
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="h-10 rounded bg-[#0B1912]/80" />
                  <div className="h-10 rounded bg-[#0B1912]/80" />
                </div>
              </div>
              <div className="col-span-2 rounded-lg border border-[#C8FF00]/25 bg-[#0B1912]/90 p-2.5">
                <div className="h-full rounded border border-dashed border-[#185A38]" />
              </div>
            </div>
          )}

          {type === 'healthcare' && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between rounded-lg border border-[#F5F7F2]/10 bg-[#0B1912]/85 p-3">
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-full bg-[#C8FF00]/20 ring-1 ring-[#C8FF00]" />
                  <div>
                    <div className="h-2 w-24 rounded bg-[#F5F7F2]/80" />
                    <div className="mt-1.5 h-1.5 w-16 rounded bg-[#93A89C]" />
                  </div>
                </div>
                <span className="rounded-md bg-[#185A38] px-2 py-1 text-[9px] text-[#F5F7F2]">
                  Book Slot
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {['09:30', '11:00', '14:15'].map((slot) => (
                  <div
                    key={slot}
                    className="rounded-md border border-[#F5F7F2]/10 bg-[#0B1912] py-2 text-center font-mono text-[10px] text-[#C8FF00]"
                  >
                    {slot}
                  </div>
                ))}
              </div>
            </div>
          )}

          {(type === 'saas' || type === 'construction') && (
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-2">
                {[1, 2, 3].map((k) => (
                  <div key={k} className="rounded-lg bg-[#0B1912] p-2.5">
                    <div className="h-1.5 w-10 rounded bg-[#93A89C]/60" />
                    <div className="mt-2 h-3 w-12 rounded bg-[#C8FF00]/80" />
                  </div>
                ))}
              </div>
              <div className="flex h-16 items-end gap-1.5 rounded-lg bg-[#0B1912] p-2.5">
                {[38, 60, 48, 82, 74, 96, 68, 90].map((v, i) => (
                  <div
                    key={i}
                    style={{ height: `${v}%` }}
                    className={
                      i === 5
                        ? 'flex-1 rounded-t bg-[#C8FF00]'
                        : 'flex-1 rounded-t bg-[#185A38]'
                    }
                  />
                ))}
              </div>
            </div>
          )}

          {(type === 'services' || type === 'platform') && (
            <div className="space-y-2.5">
              <div className="rounded-lg bg-[#0B1912] p-3">
                <div className="h-2.5 w-32 rounded bg-[#F5F7F2]/85" />
                <div className="mt-2 h-1.5 w-44 rounded bg-[#93A89C]/60" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="h-14 rounded-lg border border-[#C8FF00]/25 bg-[#185A38]/40 p-2.5">
                  <div className="h-2 w-14 rounded bg-[#C8FF00]" />
                </div>
                <div className="h-14 rounded-lg border border-[#F5F7F2]/10 bg-[#0B1912]/80 p-2.5">
                  <div className="h-2 w-14 rounded bg-[#F5F7F2]/60" />
                </div>
              </div>
            </div>
          )}
          </div>
        )}
      </div>

      {/* Layered Mobile Preview Badge */}
      <div className="mt-3 flex items-center justify-between text-[10px] font-mono text-[#93A89C]">
        <span>RESPONSIVE DESKTOP + MOBILE UI</span>
        <span className="text-[#C8FF00]">{url ? 'LIVE PROJECT' : 'DEMO CONCEPT'}</span>
      </div>
    </div>
  );
}
