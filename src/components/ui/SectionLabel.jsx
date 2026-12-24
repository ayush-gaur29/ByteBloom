import { cn } from '../../utils/cn';

export function SectionLabel({ children, tone = 'dark', className = '' }) {
  const styles = {
    dark: 'text-[#C8FF00] border-[#C8FF00]/25 bg-[#C8FF00]/8',
    light: 'text-[#185A38] border-[#185A38]/20 bg-[#185A38]/8',
    lime: 'text-[#0B1912] border-[#0B1912]/20 bg-[#0B1912]/8',
  };

  const dotStyles = {
    dark: 'bg-[#C8FF00]',
    light: 'bg-[#185A38]',
    lime: 'bg-[#0B1912]',
  };

  return (
    <div
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em]',
        styles[tone],
        className
      )}
    >
      <span className={cn('h-1.5 w-1.5 rounded-full', dotStyles[tone])} />
      <span>{children}</span>
    </div>
  );
}
