import React from 'react';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND, PageRoute } from '../data/siteData';

interface FooterProps {
  theme: 'dark' | 'light';
  onNavigate: (route: PageRoute, tab?: string) => void;
  onOpenQuote: (subject?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ theme, onNavigate, onOpenQuote }) => {
  return (
    <footer className="relative border-t border-line bg-surface text-fg overflow-hidden">
      {/* Upper Phenomenon-Style Editorial CTA Band */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-20 pb-16 border-b border-line">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-subtle px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-muted mb-6">
              <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
              Precision Motion Partners
            </div>
            <h2 className="font-display text-4xl sm:text-6xl lg:text-[68px] font-medium leading-[1.02] tracking-tight text-fg">
              Let’s engineer your next{' '}
              <span className="text-accent">gearbox solution</span>.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => onOpenQuote('Engineering Consultation')}
              className="btn-pill bg-accent text-white px-7 py-4 text-sm"
            >
              <span>Send Enquiry</span>
              <ArrowUpRight className="h-4 w-4 arrow-icon" />
            </button>
            <a
              href={`tel:${BRAND.phonePrimary.replace(/[^+\d]/g, '')}`}
              className="btn-pill border border-line-strong bg-transparent text-fg hover:bg-subtle px-7 py-4 text-sm"
            >
              <Phone className="h-4 w-4 text-accent" />
              <span>{BRAND.phonePrimary}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <img
              src={theme === 'dark' ? './images/logo-dark.png' : './images/logo-light.png'}
              alt="Toro Transmission"
              className="h-11 w-auto object-contain"
            />
            <p className="text-sm text-muted leading-relaxed max-w-sm">
              Precision gearbox manufacturer delivering low-backlash planetary, strain wave, worm,
              extruder, and custom-engineered mechanical power transmission drives globally.
            </p>
          </div>

          {/* Registered Address & Factory (India) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-soft">
              Registered Address &amp; Factory
            </h3>
            <div className="space-y-2 text-sm text-muted">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                <div>
                  {BRAND.factoryAddress.map((line) => (
                    <div key={line}>{line}</div>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2.5 pt-1">
                <Phone className="h-4 w-4 text-accent shrink-0" />
                <div className="flex flex-col">
                  <a href={`tel:${BRAND.phonePrimary}`} className="hover:text-fg transition-colors">
                    {BRAND.phonePrimary}
                  </a>
                  <a href={`tel:${BRAND.phoneSecondary}`} className="hover:text-fg transition-colors">
                    {BRAND.phoneSecondary}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2.5 pt-1">
                <Mail className="h-4 w-4 text-accent shrink-0" />
                <div className="flex flex-col">
                  <a href={`mailto:${BRAND.emailPrimary}`} className="hover:text-fg transition-colors">
                    {BRAND.emailPrimary}
                  </a>
                  <a href={`mailto:${BRAND.emailSecondary}`} className="hover:text-fg transition-colors">
                    {BRAND.emailSecondary}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* USA Location */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-soft">
              Other Location · USA
            </h3>
            <div className="space-y-2 text-sm text-muted">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                <div>
                  {BRAND.usaAddress.map((line) => (
                    <div key={line}>{line}</div>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2.5 pt-1">
                <Mail className="h-4 w-4 text-accent shrink-0" />
                <a href={`mailto:${BRAND.emailUSA}`} className="hover:text-fg transition-colors break-all">
                  {BRAND.emailUSA}
                </a>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3 grid grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-soft">Company</h3>
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: 'About Us', route: 'about' as PageRoute },
                  { label: 'Products', route: 'products' as PageRoute },
                  { label: 'Applications', route: 'applications' as PageRoute },
                  { label: 'Customized Solutions', route: 'custom-engineering' as PageRoute },
                ].map((l) => (
                  <li key={l.label}>
                    <button
                      onClick={() => onNavigate(l.route)}
                      className="text-muted hover:text-accent transition-colors cursor-pointer"
                    >
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-soft">Partner</h3>
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: 'Downloads', route: 'downloads' as PageRoute },
                  { label: 'Contact Us', route: 'contact' as PageRoute, tab: 'inquiry' },
                  { label: 'Become a Distributor', route: 'contact' as PageRoute, tab: 'distributor' },
                  { label: 'Become a Supplier', route: 'contact' as PageRoute, tab: 'supplier' },
                  { label: 'Careers — Work with us', route: 'contact' as PageRoute, tab: 'careers' },
                ].map((l) => (
                  <li key={l.label}>
                    <button
                      onClick={() => onNavigate(l.route, l.tab)}
                      className="text-muted hover:text-accent transition-colors text-left cursor-pointer"
                    >
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-line">
        <div className="mx-auto flex flex-col sm:flex-row max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12 py-6 text-xs text-soft">
          <div>Copyright © {new Date().getFullYear()} {BRAND.legalName}. All rights reserved.</div>
          <div className="flex items-center gap-6">
            <button
              onClick={() => onNavigate('contact', 'warranty')}
              className="hover:text-fg transition-colors cursor-pointer"
            >
              Warranty Registration
            </button>
            <button
              onClick={() => onOpenQuote('Privacy Policy Request')}
              className="hover:text-fg transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
