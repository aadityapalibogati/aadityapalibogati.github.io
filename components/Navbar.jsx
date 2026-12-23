import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag, Phone, User } from 'lucide-react';
import Logo from './Logo';
import { useCart } from '../context/CartContext';
import { useSite } from '../context/SiteContext';
import { useAccount } from '../context/AccountContext';
import { cn, isConfigured } from '../lib/utils';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/rooms', label: 'Rooms & Suites' },
  { to: '/restaurant', label: 'Restaurant' },
  { to: '/menu', label: 'Food Menu' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/facilities', label: 'Facilities' },
  { to: '/reservations', label: 'Reservations' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { count, setOpen } = useCart();
  const { settings } = useSite();
  const { user } = useAccount();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => setMobileOpen(false), [pathname]);

  const onHome = pathname === '/';
  const solid = scrolled || !onHome;

  return (
    <>
      <motion.header
        initial={{ y: -90 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          solid ? 'py-2' : 'py-4',
        )}
      >
        <div className="container-x">
          <nav
            className={cn(
              'flex items-center justify-between gap-2 rounded-full px-3 py-2 transition-all duration-500 sm:px-4',
              solid ? 'glass shadow-soft' : 'bg-transparent',
            )}
            aria-label="Main navigation"
          >
            <Link
              to="/"
              className="shrink-0 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              aria-label="Hotel Himalayan Palace — home"
            >
              <Logo size={38} compact={!solid && onHome ? false : false} light={!solid} />
            </Link>

            <ul className="hidden items-center gap-0.5 xl:flex">
              {LINKS.map((link) => {
                const active = pathname === link.to;
                return (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className={cn(
                        'relative rounded-full px-3 py-2 text-[13px] font-medium transition',
                        solid
                          ? 'text-espresso-950/75 hover:text-espresso-950'
                          : 'text-cream/85 hover:text-cream',
                        active && (solid ? 'text-espresso-950' : 'text-cream'),
                      )}
                    >
                      {link.label}
                      {active && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 -z-10 rounded-full bg-gold/25 ring-1 ring-gold/40"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2">
              {isConfigured(settings.phone) && (
                <a
                  href={`tel:${settings.phone.replace(/\s/g, '')}`}
                  className={cn(
                    'btn hidden h-10 px-4 py-0 text-xs md:inline-flex',
                    solid
                      ? 'btn-outline !border-espresso-950/15'
                      : 'border border-cream/30 text-cream hover:bg-white/15',
                  )}
                >
                  <Phone className="h-3.5 w-3.5" /> Call
                </a>
              )}

              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label={`Open cart, ${count} items`}
                className={cn(
                  'relative grid h-10 w-10 place-items-center rounded-full transition',
                  solid
                    ? 'bg-espresso-950 text-cream hover:bg-espresso-800'
                    : 'bg-cream/15 text-cream ring-1 ring-cream/30 backdrop-blur hover:bg-cream/25',
                )}
              >
                <ShoppingBag className="h-5 w-5" />
                <AnimatePresence>
                  {count > 0 && (
                    <motion.span
                      key={count}
                      initial={{ scale: 0.4, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.4, opacity: 0 }}
                      className="absolute -right-1 -top-1 grid h-5 min-w-[1.25rem] place-items-center rounded-full bg-gold px-1 text-[10px] font-bold text-espresso-950 shadow"
                    >
                      {count}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              <Link
                to={user ? '/account' : '/login'}
                aria-label={user ? 'My account' : 'Login or sign up'}
                className={cn(
                  'grid h-10 w-10 place-items-center rounded-full transition',
                  solid
                    ? 'text-espresso-950/70 hover:bg-espresso-950/5 hover:text-espresso-950'
                    : 'text-cream/85 hover:bg-white/15 hover:text-cream',
                )}
              >
                <User className="h-5 w-5" />
              </Link>

              <Link to="/reservations" className="btn-gold hidden !px-5 !py-2.5 !text-xs sm:inline-flex">
                Book Now
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className={cn(
                  'grid h-10 w-10 place-items-center rounded-full transition xl:hidden',
                  solid ? 'bg-espresso-950/5 text-espresso-950' : 'bg-white/15 text-cream ring-1 ring-white/25',
                )}
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      {/* ---------- Mobile / tablet menu ---------- */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[70] xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 loader-gradient" onClick={() => setMobileOpen(false)} />
            <motion.div
              className="absolute inset-y-0 right-0 flex w-[86%] max-w-sm flex-col glass-dark p-6"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            >
              <div className="flex items-center justify-between">
                <Logo light size={44} />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-cream"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <ul className="mt-8 flex flex-1 flex-col gap-0.5 overflow-y-auto no-scrollbar">
                {[...LINKS, { to: '/faq', label: 'FAQ & Policies' }, { to: '/area-guide', label: 'Local Area Guide' }].map(
                  (link, i) => {
                    const active = pathname === link.to;
                    return (
                      <motion.li
                        key={link.to}
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.05 * i + 0.1 }}
                      >
                        <Link
                          to={link.to}
                          onClick={() => setMobileOpen(false)}
                          className={cn(
                            'flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left font-display text-lg transition',
                            active ? 'bg-gold/20 text-gold-light' : 'text-cream hover:bg-white/10',
                          )}
                        >
                          {link.label}
                          <span className="text-xs uppercase tracking-widest text-cream/40">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                        </Link>
                      </motion.li>
                    );
                  },
                )}
              </ul>

              <div className="mt-auto flex flex-col gap-3 pt-6">
                <Link to="/reservations" onClick={() => setMobileOpen(false)} className="btn-gold w-full">
                  Book Now
                </Link>
                <Link
                  to={user ? '/account' : '/login'}
                  onClick={() => setMobileOpen(false)}
                  className="btn w-full border border-cream/25 text-cream hover:bg-white/10"
                >
                  {user ? 'My Account' : 'Login / Sign Up'}
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
