import { Link } from 'react-router-dom';
import bytebloomLogo from '../../assets/bytebloom-logo.png';
import { cn } from '../../utils/cn';

export function BrandLogo({ theme = 'dark', className = '' }) {
  const isLightSurface = theme === 'light';

  return (
    <Link
      to="/"
      aria-label="ByteBloom Studio Home"
      className={cn(
        'group inline-flex items-center gap-2.5 focus:outline-none',
        className
      )}
    >
      <span className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-[#C8FF00]/30 bg-[#0B1912] p-1.5 transition-transform duration-300 group-hover:scale-105">
        <img
          src={bytebloomLogo}
          alt="ByteBloom Studio Emblem"
          className="h-full w-full object-contain"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display text-base font-bold tracking-tight sm:text-lg',
            isLightSurface ? 'text-[#0B1912]' : 'text-[#F5F7F2]'
          )}
        >
          ByteBloom
          <span className="text-[#C8FF00]">.</span>
        </span>
        <span
          className={cn(
            'text-[10px] font-medium uppercase tracking-[0.22em]',
            isLightSurface ? 'text-[#185A38]' : 'text-[#93A89C]'
          )}
        >
          Studio
        </span>
      </span>
    </Link>
  );
}
