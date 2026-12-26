import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, STUDIO_INFO } from '../data/navigation';
import { useScrollPosition } from '../hooks/useScrollPosition';
import { BrandLogo } from './ui/BrandLogo';
import { Button } from './ui/Button';
import { cn } from '../utils/cn';

export function Navbar() {
  const { scrolled } = useScrollPosition(36);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled ? 'py-3' : 'py-5'
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary Navigation"
          className={cn(
            'flex items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 sm:px-6',
            scrolled
              ? 'border border-[#0B1912]/12 bg-[#F5F7F2]/92 shadow-[0_10px_35px_rgba(11,25,18,0.08)] backdrop-blur-xl'
              : 'border border-[#0B1912]/10 bg-[#F5F7F2]/75 backdrop-blur-md'
          )}
        >
          <BrandLogo theme="light" />

          {/* Desktop Links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <NavLink
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    cn(
                      'relative px-3.5 py-2 text-xs font-semibold tracking-wide transition-colors duration-200',
                      isActive
                        ? 'text-[#0B1912]'
                        : 'text-[#42594D] hover:text-[#0B1912]'
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{link.label}</span>
                      {isActive && (
                        <motion.span
                          layoutId="navActiveDot"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          className="absolute inset-x-3.5 -bottom-0.5 h-[2.5px] rounded-full bg-[#185A38]"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Desktop CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:block">
              <Button
                href={`mailto:${STUDIO_INFO.emailPlaceholder}`}
                variant="forest"
                className="px-5 py-2.5 text-xs"
              >
                Let&apos;s Talk
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0B1912]/15 bg-white text-[#0B1912] transition-colors hover:border-[#185A38] hover:text-[#185A38] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 overflow-hidden rounded-3xl border border-[#0B1912]/12 bg-[#F5F7F2]/98 p-6 shadow-2xl backdrop-blur-xl lg:hidden"
            >
              <ul className="flex flex-col gap-2">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <NavLink
                      to={link.path}
                      end={link.path === '/'}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        cn(
                          'flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition-colors',
                          isActive
                            ? 'bg-[#C8FF00] text-[#0B1912]'
                            : 'text-[#0B1912]/80 hover:bg-white hover:text-[#0B1912]'
                        )
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span>{link.label}</span>
                          {isActive && (
                            <span className="h-2 w-2 rounded-full bg-[#0B1912]" />
                          )}
                        </>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>
              <div className="mt-5 border-t border-[#0B1912]/10 pt-5">
                <Button
                  href={`mailto:${STUDIO_INFO.emailPlaceholder}`}
                  variant="forest"
                  onClick={() => setMobileOpen(false)}
                  className="w-full justify-center"
                >
                  Let&apos;s Talk
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
