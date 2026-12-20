import React, { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  FileDown,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  APPLICATIONS,
  BRAND,
  CATALOGUES,
} from '../data/siteData';

/* ==================== APPLICATIONS PAGE ==================== */
export const ApplicationsPage: React.FC<{ onOpenQuote: (s?: string) => void }> = ({
  onOpenQuote,
}) => (
  <div className="bg-ground text-fg pt-28 sm:pt-32 pb-24">
    <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
      <div className="max-w-3xl mb-14">
        <div className="text-xs font-bold uppercase tracking-widest text-accent mb-3">
          Applications · 13 Core Industries
        </div>
        <h1 className="font-display text-4xl sm:text-6xl font-medium leading-[1.03] text-fg">
          Precision motion across critical industries.
        </h1>
        <p className="mt-4 text-base sm:text-lg text-muted">
          From cleanroom surgical robotics and semiconductor stages to rugged defense radar
          pedestals and high-speed packaging lines.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {APPLICATIONS.map((app) => (
          <div
            key={app.name}
            onClick={() => onOpenQuote(`Application Enquiry: ${app.name}`)}
            className="group rounded-[24px] border border-line bg-surface overflow-hidden cursor-pointer hover:border-line-strong transition-all hover:-translate-y-1"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src={app.image}
                alt={app.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute left-4 top-4 rounded-full bg-[#080d10]/80 backdrop-blur-md text-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest">
                {app.series}
              </span>
            </div>
            <div className="p-6 flex flex-col justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-medium text-fg group-hover:text-accent transition-colors">
                  {app.name}
                </h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">{app.desc}</p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent">
                <span>Discuss Application</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/* ==================== CUSTOM ENGINEERING PAGE ==================== */
export const CustomEngineeringPage: React.FC<{ onOpenQuote: (s?: string) => void }> = ({
  onOpenQuote,
}) => {
  const customGallery = [
    { src: './images/pitson/custom-k7.png', title: 'K7 Custom Multi-Stage Drive', studio: true },
    { src: './images/pitson/custom-f7.png', title: 'F7 Flange-Mount Gearbox', studio: true },
    { src: './images/pitson/custom-pxr.png', title: 'PXR Special Purpose Reducer', studio: true },
    { src: './images/pitson/custom-120sp.png', title: '120-SP Heavy Extruder Unit', studio: true },
    { src: './images/pitson/custom-chh.png', title: 'CHH Twin Output Gearbox', studio: true },
    { src: './images/pitson/custom-01.png', title: 'Custom Enclosed Gear Housing', studio: true },
  ];

  const processes = [
    { src: './images/pitson/lg-hobbing.jpg', title: 'CNC Gear Hobbing', desc: 'High-accuracy spur & helical tooth generation.' },
    { src: './images/pitson/lg-helical-hob.jpg', title: 'Helical Gear Cutting', desc: 'Precision helix angles for silent torque transfer.' },
    { src: './images/pitson/lg-grinding.jpg', title: 'Profile Gear Grinding', desc: 'DIN 4–6 post-heat-treatment finishing.' },
    { src: './images/pitson/lg-inspection.jpg', title: 'Gear Metrology & QA', desc: 'Full lead, profile & pitch deviation reports.' },
  ];

  return (
    <div className="bg-ground text-fg pt-28 sm:pt-32 pb-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-line">
          <div className="max-w-3xl">
            <div className="text-xs font-bold uppercase tracking-widest text-accent mb-3">
              Customized Solutions &amp; Loose Gears
            </div>
            <h1 className="font-display text-4xl sm:text-6xl font-medium leading-[1.03] text-fg">
              Engineered around your exact machine.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-muted">
              Complete custom gearbox design, European drop-in retrofitting, reverse engineering,
              power lock / holdback units, and DIN-ground loose gears built from one-off prototypes
              to OEM production runs.
            </p>
          </div>
          <button
            onClick={() => onOpenQuote('Custom Engineering / Drawing Review')}
            className="btn-pill bg-accent text-white px-7 py-4 self-start lg:self-auto"
          >
            <span>Submit Your Drawing</span>
            <ArrowUpRight className="h-4 w-4 arrow-icon" />
          </button>
        </div>

        {/* Custom Builds Gallery */}
        <section className="space-y-8">
          <h2 className="font-display text-3xl sm:text-4xl font-medium">
            Custom Engineered Gearboxes
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {customGallery.map((g) => (
              <div
                key={g.title}
                onClick={() => onOpenQuote(`Custom Build Reference: ${g.title}`)}
                className="group rounded-[24px] border border-line bg-surface p-5 cursor-pointer hover:border-line-strong transition-all"
              >
                <div className="product-stage aspect-[4/3] rounded-2xl p-5 flex items-center justify-center mb-4">
                  <img
                    src={g.src}
                    alt={g.title}
                    className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-display text-lg font-medium text-fg">{g.title}</span>
                  <ArrowUpRight className="h-4 w-4 text-accent" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Manufacturing Processes */}
        <section className="space-y-8">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-accent mb-2">
              In-House Facility
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-medium">
              Precision Loose Gears &amp; Metrology
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {processes.map((p) => (
              <div
                key={p.title}
                className="rounded-[24px] border border-line bg-surface overflow-hidden"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={p.src} alt={p.title} className="h-full w-full object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold text-fg">{p.title}</h3>
                  <p className="mt-1 text-xs text-muted">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

/* ==================== DOWNLOADS / CATALOGUES PAGE ==================== */
export const DownloadsPage: React.FC<{ onOpenQuote: (s?: string) => void }> = ({ onOpenQuote }) => {
  const groups = Array.from(new Set(CATALOGUES.map((c) => c.group)));

  return (
    <div className="bg-ground text-fg pt-28 sm:pt-32 pb-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-16">
        <div className="max-w-3xl pb-8 border-b border-line">
          <div className="text-xs font-bold uppercase tracking-widest text-accent mb-3">
            Technical Downloads
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-medium leading-[1.03] text-fg">
            Product Catalogues &amp; Datasheets
          </h1>
          <p className="mt-4 text-base sm:text-lg text-muted">
            Request technical catalogues, dimensional drawings, and STEP files for Toro Transmission
            precision gearboxes, actuators, and motors.
          </p>
        </div>

        {groups.map((grp) => (
          <div key={grp} className="space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-fg">{grp}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {CATALOGUES.filter((c) => c.group === grp).map((cat) => (
                <div
                  key={cat.title}
                  className="rounded-[24px] border border-line bg-surface p-5 flex flex-col justify-between gap-5"
                >
                  <div className="flex items-start gap-4">
                    <div className="product-stage h-20 w-24 shrink-0 rounded-xl p-2 flex items-center justify-center">
                      <img
                        src={cat.image}
                        alt={cat.title}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-fg leading-snug">
                        {cat.title}
                      </h3>
                      <p className="mt-1 text-xs text-muted leading-relaxed">{cat.desc}</p>
                      <span className="mt-2 inline-block text-[11px] font-semibold text-soft">
                        {cat.size}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-3 border-t border-line">
                    <button
                      onClick={() => onOpenQuote(`Catalogue Download: ${cat.title}`)}
                      className="btn-pill flex-1 bg-invert text-invert py-2.5 px-4 text-xs"
                    >
                      <FileDown className="h-3.5 w-3.5" />
                      <span>Download PDF</span>
                    </button>
                    <button
                      onClick={() => onOpenQuote(`Quote Request: ${cat.title}`)}
                      className="btn-pill border border-line-strong text-fg hover:border-accent hover:text-accent py-2.5 px-4 text-xs"
                    >
                      Quote
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ==================== CONTACT / PARTNER / CAREERS PAGE ==================== */
type ContactTab = 'inquiry' | 'distributor' | 'supplier' | 'careers' | 'warranty';

export const ContactPage: React.FC<{ initialTab?: string }> = ({ initialTab }) => {
  const validTab = (['inquiry', 'distributor', 'supplier', 'careers', 'warranty'] as ContactTab[]).includes(
    initialTab as ContactTab
  )
    ? (initialTab as ContactTab)
    : 'inquiry';

  const [tab, setTab] = useState<ContactTab>(validTab);
  const [submitted, setSubmitted] = useState(false);

  React.useEffect(() => {
    setTab(validTab);
    setSubmitted(false);
  }, [validTab]);

  const tabs: { id: ContactTab; label: string; heading: string; desc: string }[] = [
    {
      id: 'inquiry',
      label: 'General Enquiry',
      heading: 'Let’s talk about your gearing needs',
      desc: 'Send us your ratio, torque, or application specs — our engineering team responds fast.',
    },
    {
      id: 'distributor',
      label: 'Become a Distributor',
      heading: 'Partner with Toro Transmission',
      desc: 'Apply to represent our precision gearbox and automation product lines in your region.',
    },
    {
      id: 'supplier',
      label: 'Become a Supplier',
      heading: 'Supplier & Vendor Registration',
      desc: 'Join our precision supply network for raw alloys, bearings, castings, and machining.',
    },
    {
      id: 'careers',
      label: 'Careers',
      heading: 'Build the future of precision motion',
      desc: 'We welcome passionate mechanical engineers, CNC machinists, and technical sales specialists.',
    },
    {
      id: 'warranty',
      label: 'Warranty Registration',
      heading: 'Register Your Toro Gearbox',
      desc: 'Log your serial number and commissioning date to activate factory warranty coverage.',
    },
  ];

  const activeMeta = tabs.find((t) => t.id === tab)!;

  return (
    <div className="bg-ground text-fg pt-28 sm:pt-32 pb-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl mb-10">
          <div className="text-xs font-bold uppercase tracking-widest text-accent mb-3">
            Connect With Us
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-medium leading-[1.03] text-fg">
            {activeMeta.heading}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-muted">{activeMeta.desc}</p>
        </div>

        {/* Tab Rail */}
        <div className="flex flex-wrap gap-2 mb-10">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => {
                setTab(t.id);
                setSubmitted(false);
              }}
              className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                tab === t.id
                  ? 'bg-invert text-invert border-transparent'
                  : 'bg-surface text-muted border-line hover:text-fg'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Form Card */}
          <div className="lg:col-span-7 rounded-[28px] border border-line bg-surface p-7 sm:p-10">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <CheckCircle2 className="h-9 w-9" />
                </div>
                <h2 className="font-display text-3xl font-medium text-fg">Submission Received</h2>
                <p className="text-sm text-muted max-w-md mx-auto">
                  Thank you for reaching out to {BRAND.name}. Our team has logged your{' '}
                  <strong>{activeMeta.label}</strong> submission and will get back to you promptly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-pill bg-invert text-invert px-6 py-3 mt-2"
                >
                  Submit Another
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-muted mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full rounded-xl border border-line bg-subtle px-4 py-3 text-sm text-fg focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-muted mb-1.5">
                      {tab === 'careers' ? 'Role / Position *' : 'Company / Organization *'}
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full rounded-xl border border-line bg-subtle px-4 py-3 text-sm text-fg focus:outline-none focus:border-accent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-muted mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full rounded-xl border border-line bg-subtle px-4 py-3 text-sm text-fg focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-muted mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      className="w-full rounded-xl border border-line bg-subtle px-4 py-3 text-sm text-fg focus:outline-none focus:border-accent"
                    />
                  </div>
                </div>

                {tab === 'warranty' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-muted mb-1.5">
                        Gearbox Model &amp; Serial Number *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. NWP-90 / SN-2026-0412"
                        className="w-full rounded-xl border border-line bg-subtle px-4 py-3 text-sm text-fg focus:outline-none focus:border-accent"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-muted mb-1.5">
                        Installation Date *
                      </label>
                      <input
                        type="date"
                        required
                        className="w-full rounded-xl border border-line bg-subtle px-4 py-3 text-sm text-fg focus:outline-none focus:border-accent"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-muted mb-1.5">
                    Details / Message *
                  </label>
                  <textarea
                    rows={5}
                    required
                    placeholder="Share technical specs, territory, capabilities, or questions..."
                    className="w-full rounded-xl border border-line bg-subtle px-4 py-3 text-sm text-fg focus:outline-none focus:border-accent resize-none"
                  />
                </div>

                <button type="submit" className="btn-pill bg-accent text-white px-8 py-4 text-sm">
                  <span>Send {activeMeta.label}</span>
                  <ArrowUpRight className="h-4 w-4 arrow-icon" />
                </button>
              </form>
            )}
          </div>

          {/* Office Location Cards */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-[28px] border border-line bg-surface p-7 space-y-4">
              <div className="text-xs font-bold uppercase tracking-widest text-accent">
                Registered Address &amp; Factory
              </div>
              <div className="flex items-start gap-3 text-sm text-muted">
                <MapPin className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <div>
                  {BRAND.factoryAddress.map((line) => (
                    <div key={line}>{line}</div>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm text-fg">
                <Phone className="h-4 w-4 text-accent shrink-0" />
                <span>
                  {BRAND.phonePrimary} &nbsp;/&nbsp; {BRAND.phoneSecondary}
                </span>
              </div>
              <div className="flex items-center gap-3 text-sm text-fg">
                <Mail className="h-4 w-4 text-accent shrink-0" />
                <span>{BRAND.emailPrimary}</span>
              </div>
            </div>

            <div className="rounded-[28px] border border-line bg-surface p-7 space-y-4">
              <div className="text-xs font-bold uppercase tracking-widest text-accent">
                Other Location · USA
              </div>
              <div className="flex items-start gap-3 text-sm text-muted">
                <MapPin className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <div>
                  {BRAND.usaAddress.map((line) => (
                    <div key={line}>{line}</div>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm text-fg">
                <Mail className="h-4 w-4 text-accent shrink-0" />
                <span>{BRAND.emailUSA}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
