import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '../../utils/cn';

const VARIANT_CLASSES = {
  lime: 'bg-[#C8FF00] text-[#0B1912] hover:bg-[#D8FF4D] border border-[#C8FF00]',
  forest: 'bg-[#0B1912] text-[#F5F7F2] hover:bg-[#185A38] border border-[#0B1912]',
  outlineLight:
    'bg-transparent text-[#F5F7F2] border border-[#F5F7F2]/25 hover:border-[#C8FF00] hover:text-[#C8FF00]',
  outlineDark:
    'bg-transparent text-[#0B1912] border border-[#0B1912]/25 hover:bg-[#0B1912] hover:text-[#F5F7F2]',
};

export function Button({
  children,
  variant = 'lime',
  to,
  href,
  onClick,
  type = 'button',
  showArrow = true,
  className = '',
  ...props
}) {
  const classes = cn(
    'group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold tracking-tight transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8FF00]',
    VARIANT_CLASSES[variant],
    className
  );

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...props}>
      {content}
    </button>
  );
}
