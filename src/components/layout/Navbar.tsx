import { useState, useEffect, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiPhone, FiMenu, FiX } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_LINKS } from '@/data/navigation';
import { BUSINESS } from '@/data/business';
import { cn } from '@/utils/cn';

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoLoaded, setLogoLoaded] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const toggleMenu = useCallback(() => setMenuOpen((prev) => !prev), []);

  return (
    <>
      <nav
        className={cn(
          'fixed left-0 right-0 top-0 z-50 transition-all duration-500',
          scrolled
            ? 'bg-dark/95 backdrop-blur-xl shadow-lg'
            : 'bg-dark/80'
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:h-[72px] md:px-12">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 focus:outline-none" aria-label="Valarinz Autos Home">
            <img
              src="/logo.svg"
              alt="Valarinz Autos"
              className={cn('h-8 w-auto md:h-9', !logoLoaded && 'hidden')}
              onLoad={() => setLogoLoaded(true)}
              onError={() => setLogoLoaded(false)}
            />
            <span
              className={cn(
                'flex items-baseline gap-1.5',
                logoLoaded && 'hidden sm:flex'
              )}
            >
              <span className="font-clash text-xl font-semibold tracking-wider text-white md:text-2xl">
                VALARINZ
              </span>
              <span className="font-inter text-sm font-normal text-accent">
                AUTOS
              </span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  'relative font-inter text-sm font-medium transition-colors duration-300',
                  location.pathname === link.href
                    ? 'text-accent'
                    : 'text-light/80 hover:text-accent'
                )}
              >
                {link.label}
                {location.pathname === link.href && (
                  <span className="absolute -bottom-1 left-0 h-0.5 w-full bg-accent" />
                )}
              </Link>
            ))}
            <a
              href={`tel:${BUSINESS.phone}`}
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2 font-inter text-sm font-medium text-dark transition-all duration-300 hover:bg-accent/90 focus:outline-none focus:ring-2 focus:ring-accent/50"
            >
              <FiPhone className="h-4 w-4" />
              Call Us
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={toggleMenu}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-white transition-colors hover:bg-white/10 md:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed inset-0 z-[60] flex flex-col bg-dark/[0.98] backdrop-blur-2xl md:hidden"
          >
            {/* Close button */}
            <div className="flex h-16 items-center justify-end px-6">
              <button
                onClick={toggleMenu}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-white transition-colors hover:bg-white/10"
                aria-label="Close menu"
              >
                <FiX className="h-6 w-6" />
              </button>
            </div>

            {/* Nav Links */}
            <div className="flex flex-1 flex-col items-center justify-center gap-6">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                >
                  <Link
                    to={link.href}
                    className={cn(
                      'font-clash text-2xl font-semibold transition-colors duration-300',
                      location.pathname === link.href
                        ? 'text-accent'
                        : 'text-white hover:text-accent'
                    )}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Bottom info */}
            <div className="flex flex-col items-center gap-4 px-6 pb-12">
              <p className="font-inter text-sm text-neutral/70">{BUSINESS.address.full}</p>
              <p className="font-inter text-xs text-light/60">
                {BUSINESS.hours.weekdayDays}: {BUSINESS.hours.weekday} · Sun: {BUSINESS.hours.sunday}
              </p>
              <a
                href={BUSINESS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 font-inter text-sm font-medium text-white transition-all duration-300 hover:bg-[#25D366]/90"
              >
                WhatsApp Val
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
