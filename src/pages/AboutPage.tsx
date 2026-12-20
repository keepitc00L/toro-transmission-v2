import React from 'react';
import { ArrowUpRight, Phone } from 'lucide-react';
import { BRAND, PHILOSOPHY_VALUES } from '../data/siteData';

interface AboutPageProps {
  onOpenQuote: (subject?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenQuote }) => {
  return (
    <div className="bg-ground text-fg pt-28 sm:pt-32 pb-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-24">
        {/* Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent">
              About {BRAND.name}
            </div>
            <h1 className="font-display text-4xl sm:text-6xl font-medium leading-[1.03] text-fg">
              A team always charged to serve your gearing needs.
            </h1>
            <p className="text-base sm:text-lg text-muted leading-relaxed">
              We are a precision gear manufacturer in Gujarat and a trusted supplier of low-backlash
              gearboxes, geared motors, and custom mechanical transmission systems across global
              industrial markets.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                onClick={() => onOpenQuote('Factory Visit / Partnership Enquiry')}
                className="btn-pill bg-accent text-white px-7 py-3.5"
              >
                <span>Contact Us</span>
                <ArrowUpRight className="h-4 w-4 arrow-icon" />
              </button>
              <a
                href={`tel:${BRAND.phoneSecondary.replace(/[^+\d]/g, '')}`}
                className="btn-pill border border-line-strong text-fg hover:bg-subtle px-6 py-3.5"
              >
                <Phone className="h-4 w-4 text-accent" />
                <span>Call {BRAND.phoneSecondary}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-[32px] overflow-hidden border border-line aspect-[16/10]">
              <img
                src="./images/pitson/about-glimpse.webp"
                alt="Toro Transmission Facility"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Who We Are */}
        <section className="rounded-[32px] border border-line bg-surface p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-5">
            <div className="text-xs font-bold uppercase tracking-widest text-accent">Who We Are</div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-fg">
              Precision engineering with a human face.
            </h2>
            <p className="text-base text-muted leading-relaxed">
              We are not an anonymous ‘cold as steel’ company without a human face — in fact, it’s
              just the opposite: full of craft, clarity, and accountability. Every engineer,
              machinist, and customer receives individual attention so your machines run reliably.
            </p>
          </div>
          <div className="lg:col-span-4 grid grid-cols-2 gap-3">
            {[
              { num: '18+', label: 'Gearbox Series' },
              { num: '13', label: 'Core Industries' },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-line bg-subtle p-6 text-center"
              >
                <div className="font-display text-4xl font-semibold text-accent">{s.num}</div>
                <div className="mt-1.5 text-xs text-muted">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Vision & Philosophy */}
        <section className="space-y-12">
          <div className="max-w-3xl">
            <div className="text-xs font-bold uppercase tracking-widest text-accent mb-3">
              Our Vision &amp; Philosophy
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-fg leading-tight">
              To become the world’s leading provider of precision industrial gearing solutions.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PHILOSOPHY_VALUES.map((v) => (
              <div
                key={v.num}
                className="rounded-[24px] border border-line bg-surface p-7 flex flex-col justify-between gap-6"
              >
                <span className="font-display text-3xl font-semibold text-accent/80">{v.num}</span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-fg">{v.title}</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Goals & Values Split */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="rounded-[28px] bg-invert text-invert p-8 sm:p-10 space-y-4">
            <div className="text-xs font-bold uppercase tracking-widest text-accent">
              Goals for the Future
            </div>
            <h3 className="font-display text-3xl font-medium">
              Superior reliability, strength, and silent operation.
            </h3>
            <p className="text-sm sm:text-base opacity-75 leading-relaxed">
              We continue investing in next-generation CNC gear grinding, metrology, and workforce
              mastery to establish Toro Transmission among the world’s most efficient precision gear
              manufacturers.
            </p>
          </div>
          <div className="rounded-[28px] border border-line bg-surface p-8 sm:p-10 space-y-4">
            <div className="text-xs font-bold uppercase tracking-widest text-accent">
              Green &amp; Humane Values
            </div>
            <h3 className="font-display text-3xl font-medium text-fg">
              Openness, honesty, and lasting relationships.
            </h3>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              Our success is anchored by a people-first culture — caring for our employees,
              environment, and customers equally every single day.
            </p>
          </div>
        </section>

        {/* Clients */}
        <section className="space-y-6">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-accent mb-2">
              Trusted Across Industry
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-fg">WE WORK WITH</h2>
          </div>
          <div className="rounded-[28px] bg-white border border-line p-6 sm:p-10 flex items-center justify-center">
            <img
              src="./images/pitson/client-logos.jpg"
              alt="Trusted Industrial Clients"
              className="w-full h-auto max-h-64 object-contain"
            />
          </div>
        </section>
      </div>
    </div>
  );
};
