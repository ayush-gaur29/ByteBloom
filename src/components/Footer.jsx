import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { NAV_LINKS, STUDIO_INFO } from '../data/navigation';
import { SERVICES } from '../data/services';
import { BrandLogo } from './ui/BrandLogo';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#F5F7F2]/10 bg-[#0B1912] pt-16 pb-10 text-[#F5F7F2]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 pb-14 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandLogo theme="dark" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#93A89C]">
              ByteBloom Studio is an independent creative technology and
              full-stack web development agency crafting digital experiences that
              help ambitious businesses grow.
            </p>
            <p className="mt-4 font-mono text-xs text-[#C8FF00]">
              {STUDIO_INFO.location}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#C8FF00]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#93A89C]">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <Link
                    to={link.path}
                    className="transition-colors hover:text-[#F5F7F2]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#C8FF00]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#93A89C]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to="/services"
                    className="transition-colors hover:text-[#F5F7F2]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#C8FF00]">
              Connect
            </h3>
            <div className="mt-4 space-y-2.5 text-sm text-[#93A89C]">
              <p>{STUDIO_INFO.emailPlaceholder}</p>
              <p>{STUDIO_INFO.whatsappPlaceholder}</p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {STUDIO_INFO.socials.map((social) => (
                <Link
                  key={social.label}
                  to={social.path}
                  className="rounded-full border border-[#F5F7F2]/12 bg-[#12271C] px-3 py-1 text-xs text-[#F5F7F2]/85 transition-colors hover:border-[#C8FF00] hover:text-[#C8FF00]"
                >
                  {social.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[#F5F7F2]/10 pt-8 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-[#93A89C]">
            <p>© {CURRENT_YEAR} ByteBloom Studio. All rights reserved.</p>
            <Link
              to="/privacy-policy"
              className="underline decoration-[#F5F7F2]/30 underline-offset-4 transition-colors hover:text-[#C8FF00]"
            >
              Privacy Policy
            </Link>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-2 rounded-full border border-[#F5F7F2]/15 bg-[#12271C] px-4 py-2 text-xs font-semibold text-[#F5F7F2] transition-all hover:border-[#C8FF00] hover:text-[#C8FF00] cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
