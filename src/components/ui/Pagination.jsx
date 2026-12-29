import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';
import { cn } from '../../utils/cn';

export function Pagination({ className = '', ...props }) {
  return (
    <nav
      role="navigation"
      aria-label="pagination"
      className={cn('mx-auto flex w-full justify-center', className)}
      {...props}
    />
  );
}

export function PaginationContent({ className = '', ...props }) {
  return (
    <ul
      className={cn('flex flex-row flex-wrap items-center gap-1.5', className)}
      {...props}
    />
  );
}

export function PaginationItem({ className = '', ...props }) {
  return <li className={cn('', className)} {...props} />;
}

export function PaginationLink({
  className = '',
  isActive = false,
  tone = 'light',
  size = 'icon',
  ...props
}) {
  const isDark = tone === 'dark';

  return (
    <button
      type="button"
      aria-current={isActive ? 'page' : undefined}
      className={cn(
        'inline-flex items-center justify-center rounded-full font-mono text-xs font-semibold transition-all duration-200 cursor-pointer disabled:pointer-events-none disabled:opacity-40',
        size === 'icon' ? 'h-9 w-9' : 'h-9 px-3.5 gap-1.5',
        isActive
          ? isDark
            ? 'bg-[#C8FF00] text-[#0B1912] shadow-sm'
            : 'bg-[#0B1912] text-[#C8FF00] shadow-sm'
          : isDark
            ? 'border border-[#F5F7F2]/15 bg-[#12271C] text-[#93A89C] hover:border-[#C8FF00]/40 hover:text-[#F5F7F2]'
            : 'border border-[#0B1912]/15 bg-white text-[#0B1912] hover:border-[#0B1912]/40 hover:bg-[#F5F7F2]',
        className
      )}
      {...props}
    />
  );
}

export function PaginationPrevious({ className = '', tone = 'light', ...props }) {
  return (
    <PaginationLink
      aria-label="Go to previous page"
      size="default"
      tone={tone}
      className={cn('pl-2.5 pr-3.5', className)}
      {...props}
    >
      <ChevronLeft className="h-4 w-4" />
      <span>Previous</span>
    </PaginationLink>
  );
}

export function PaginationNext({ className = '', tone = 'light', ...props }) {
  return (
    <PaginationLink
      aria-label="Go to next page"
      size="default"
      tone={tone}
      className={cn('pl-3.5 pr-2.5', className)}
      {...props}
    >
      <span>Next</span>
      <ChevronRight className="h-4 w-4" />
    </PaginationLink>
  );
}

export function PaginationEllipsis({ className = '', tone = 'light', ...props }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex h-9 w-9 items-center justify-center',
        tone === 'dark' ? 'text-[#93A89C]' : 'text-[#42594D]',
        className
      )}
      {...props}
    >
      <MoreHorizontal className="h-4 w-4" />
      <span className="sr-only">More pages</span>
    </span>
  );
}
