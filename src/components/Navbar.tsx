import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PageRoute, ProductCategory } from '../data/siteData';

interface NavbarProps {
  route: PageRoute;
  onNavigate: (route: PageRoute, category?: ProductCategory) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenQuote: (subject?: string) => void;
}

const PRODUCT_DROPDOWN: { label: string; desc: string; category: ProductCategory }[] = [
  { label: 'Precision & Servo', desc: 'PTC, PSW Harmonic, PSC, PHG, PTL', category: 'Precision & Servo' },
  { label: 'Worm & Bevel', desc: 'NWP, NW, NWS & K1 Spiral Bevel', category: 'Worm & Bevel' },
  { label: 'Extruder & Heavy', desc: 'Single & Twin Screw Extruder Drives', category: 'Extruder & Heavy' },
  { label: 'Actuators & Linear', desc: 'Robot Joint Actuators, BLDC, Rack', category: 'Actuators & Linear' },
  { label: 'Custom & Spares', desc: 'Bespoke Gearboxes & Loose Gears', category: 'Custom & Spares' },
];

const NAV_LINKS: { label: string; route: PageRoute; hasDropdown?: boolean }[] = [
  { label: 'Home', route: 'home' },
  { label: 'About', route: 'about' },
  { label: 'Products', route: 'products', hasDropdown: true },
  { label: 'Applications', route: 'applications' },
  { label: 'Custom Solutions', route: 'custom-engineering' },
  { label: 'Downloads', route: 'downloads' },
  { label: 'Contact', route: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  route,
  onNavigate,
  theme,
  onToggleTheme,
  onOpenQuote,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (r: PageRoute, cat?: ProductCategory) => {
    onNavigate(r, cat);
    setMobileOpen(false);
    setDropdownOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'glass-nav py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Transparent Brand Logo (Auto-swaps for Dark / Light mode) */}
          <button
            onClick={() => handleLink('home')}
            className="flex items-center cursor-pointer focus:outline-none group shrink-0"
            aria-label="Toro Transmission Home"
          >
            <img
              src={theme === 'dark' ? './images/logo-dark.png' : './images/logo-light.png'}
              alt="Toro Transmission"
              className="h-9 sm:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </button>

          {/* Desktop Nav Pill Rail */}
          <nav
            className="hidden xl:flex items-center gap-1 rounded-full border border-line bg-surface/70 px-2 py-1.5 backdrop-blur-md"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((item) => {
              const active = route === item.route;
              if (item.hasDropdown) {
                return (
                  <div
                    key={item.route}
                    className="relative"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <button
                      onClick={() => handleLink('products', 'All')}
                      className={`inline-flex items-center gap-1 rounded-full px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-invert text-invert'
                          : 'text-muted hover:text-fg hover:bg-subtle'
                      }`}
                    >
                      {item.label}
                      <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
                    </button>

                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.98 }}
                          transition={{ duration: 0.18 }}
                          className="absolute left-1/2 top-full pt-3 -translate-x-1/2 w-[360px]"
                        >
                          <div className="rounded-2xl border border-line bg-surface p-2.5 shadow-2xl">
                            <button
                              onClick={() => handleLink('products', 'All')}
                              className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left hover:bg-subtle transition-colors cursor-pointer"
                            >
                              <div>
                                <div className="text-sm font-semibold text-fg">All Product Series</div>
                                <div className="text-xs text-soft">Browse all 18 gearbox &amp; actuator lines</div>
                              </div>
                              <ArrowUpRight className="h-4 w-4 text-accent" />
                            </button>
                            <div className="my-1.5 border-t border-line" />
                            {PRODUCT_DROPDOWN.map((cat) => (
                              <button
                                key={cat.category}
                                onClick={() => handleLink('products', cat.category)}
                                className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left hover:bg-subtle transition-colors cursor-pointer group"
                              >
                                <div>
                                  <div className="text-[13px] font-semibold text-fg group-hover:text-accent transition-colors">
                                    {cat.label}
                                  </div>
                                  <div className="text-[11px] text-soft">{cat.desc}</div>
                                </div>
                                <ArrowUpRight className="h-3.5 w-3.5 text-soft opacity-0 group-hover:opacity-100 group-hover:text-accent transition-all" />
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }
              return (
                <button
                  key={item.route}
                  onClick={() => handleLink(item.route)}
                  className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-invert text-invert'
                      : 'text-muted hover:text-fg hover:bg-subtle'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Theme Toggle + CTA Pill + Mobile Menu */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface/80 text-fg backdrop-blur-md transition-all hover:border-line-strong hover:text-accent cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="h-[18px] w-[18px]" />
              ) : (
                <Moon className="h-[18px] w-[18px]" />
              )}
            </button>

            <button
              onClick={() => onOpenQuote('General Product Enquiry')}
              className="hidden sm:inline-flex btn-pill bg-accent hover:opacity-95 text-white px-5 py-3 shadow-sm"
            >
              <span>Request Quote</span>
              <ArrowUpRight className="h-4 w-4 arrow-icon" />
            </button>

            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="xl:hidden flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface/80 text-fg backdrop-blur-md cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm xl:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-surface border-l border-line flex flex-col p-6 overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-6 border-b border-line">
                <img
                  src={theme === 'dark' ? './images/logo-dark.png' : './images/logo-light.png'}
                  alt="Toro Transmission"
                  className="h-9 w-auto object-contain"
                />
                <button
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="h-10 w-10 rounded-full border border-line flex items-center justify-center text-fg cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex flex-col gap-1 py-6 flex-1">
                {NAV_LINKS.map((item) => (
                  <button
                    key={item.route}
                    onClick={() => handleLink(item.route, item.route === 'products' ? 'All' : undefined)}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-left font-display text-2xl font-medium transition-colors cursor-pointer ${
                      route === item.route
                        ? 'bg-accent-soft text-accent'
                        : 'text-fg hover:bg-subtle'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-5 w-5 opacity-60" />
                  </button>
                ))}
              </div>

              <div className="border-t border-line pt-5 space-y-3">
                <button
                  onClick={onToggleTheme}
                  className="flex w-full items-center justify-between rounded-full border border-line px-5 py-3 text-sm font-medium text-fg cursor-pointer"
                >
                  <span>Appearance</span>
                  <span className="inline-flex items-center gap-2 text-accent">
                    {theme === 'dark' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
                    {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
                  </span>
                </button>
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenQuote('General Product Enquiry');
                  }}
                  className="btn-pill w-full bg-accent text-white py-3.5"
                >
                  <span>Request a Quote</span>
                  <ArrowUpRight className="h-4 w-4 arrow-icon" />
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
