import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiPhone, FiMapPin } from 'react-icons/fi';
import { FaInstagram, FaYoutube, FaFacebookF } from 'react-icons/fa';
import { NAV_LINKS } from '@/data/navigation';
import { BUSINESS } from '@/data/business';
import { cn } from '@/utils/cn';

const socialLinks = [
  {
    label: 'Instagram',
    href: BUSINESS.social.instagram,
    icon: FaInstagram,
  },
  {
    label: 'YouTube',
    href: BUSINESS.social.youtube,
    icon: FaYoutube,
  },
  {
    label: 'Facebook',
    href: BUSINESS.social.facebook,
    icon: FaFacebookF,
  },
].filter((s) => s.href);

export const Footer = () => {
  const [logoLoaded, setLogoLoaded] = useState(false);

  return (
    <footer className="bg-dark py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Col 1: Logo & Description */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2" aria-label="Valarinz Autos Home">
              <img
                src="/logo.svg"
                alt="Valarinz Autos"
                className={cn('h-8 w-auto', !logoLoaded && 'hidden')}
                onLoad={() => setLogoLoaded(true)}
                onError={() => setLogoLoaded(false)}
              />
              <span
                className={cn(
                  'flex items-baseline gap-1.5',
                  logoLoaded && 'hidden sm:flex'
                )}
              >
                <span className="font-clash text-xl font-semibold tracking-wider text-white">
                  VALARINZ
                </span>
                <span className="font-inter text-sm font-normal text-accent">AUTOS</span>
              </span>
            </Link>
            <p className="max-w-xs font-inter text-sm leading-relaxed text-neutral/70">
              Lagos&apos;s trusted Volvo specialist. Buy with confidence. Supported for life.
            </p>

            {/* Social Icons */}
            {socialLinks.length > 0 && (
              <div className="flex items-center gap-3 pt-1">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-neutral/70 transition-all duration-300 hover:bg-accent/20 hover:text-accent"
                  >
                    <social.icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="mb-4 font-clash text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="font-inter text-sm text-neutral/70 transition-colors duration-300 hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact */}
          <div>
            <h3 className="mb-4 font-clash text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${BUSINESS.phone}`}
                  className="inline-flex items-center gap-2 font-inter text-sm text-neutral/70 transition-colors duration-300 hover:text-accent"
                >
                  <FiPhone className="h-4 w-4 shrink-0" />
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2 font-inter text-sm text-neutral/70 transition-colors duration-300 hover:text-accent"
                >
                  <FiMapPin className="mt-0.5 h-4 w-4 shrink-0" />
                  {BUSINESS.address.full}
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Hours */}
          <div>
            <h3 className="mb-4 font-clash text-sm font-semibold uppercase tracking-wider text-white">
              Hours
            </h3>
            <ul className="space-y-3">
              <li className="font-inter text-sm text-neutral/70">
                <span className="text-white/80">{BUSINESS.hours.weekdayDays}:</span>
                <br />
                {BUSINESS.hours.weekday}
              </li>
              <li className="font-inter text-sm text-neutral/70">
                <span className="text-white/80">Sunday:</span>
                <br />
                {BUSINESS.hours.sunday}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center gap-2 border-t border-white/10 pb-20 pt-8 md:flex-row md:justify-between md:pb-8">
          <p className="font-inter text-xs text-light/60">
            &copy; 2026 Valarinz Autos. All rights reserved.
          </p>
          <p className="font-inter text-xs text-light/40">
            Designed by{' '}
            <a
              href="https://gagatech.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent/70 transition-colors duration-300 hover:text-accent"
            >
              Gaga Tech
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
