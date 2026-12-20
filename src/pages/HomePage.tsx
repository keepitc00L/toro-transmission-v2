import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  APPLICATIONS,
  BRAND,
  CORE_PILLARS,
  HERO_SLIDES,
  MARQUEE_ITEMS,
  PageRoute,
  ProductCategory,
  ProductItem,
  PRODUCTS,
} from '../data/siteData';
import { ProductCard } from '../components/ProductCard';

interface HomePageProps {
  onNavigate: (route: PageRoute, category?: ProductCategory) => void;
  onSelectProduct: (p: ProductItem) => void;
  onOpenQuote: (subject?: string) => void;
}

const FILTER_TABS: ProductCategory[] = [
  'All',
  'Precision & Servo',
  'Worm & Bevel',
  'Extruder & Heavy',
  'Actuators & Linear',
  'Custom & Spares',
];

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectProduct,
  onOpenQuote,
}) => {
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All');

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(t);
  }, [paused]);

  const currentSlide = HERO_SLIDES[slideIdx];
  const filteredProducts =
    activeCategory === 'All'
      ? PRODUCTS.filter((p) => p.featured).slice(0, 6)
      : PRODUCTS.filter((p) => p.category === activeCategory).slice(0, 6);

  return (
    <div className="bg-ground text-fg">
      {/* ==================== 1. EDITORIAL HERO SHOWCASE ==================== */}
      <section
        className="relative pt-28 sm:pt-32 lg:pt-36 pb-16 lg:pb-24 overflow-hidden tech-grid"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Subtle Ambient Toro Crimson Glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 right-[-10%] h-[540px] w-[540px] rounded-full opacity-[0.14] dark:opacity-[0.16] blur-[120px]"
          style={{ background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)' }}
        />

        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          {/* Top Eyebrow Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/80 px-4 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
              <span className="text-[11px] font-semibold uppercase tracking-widest text-muted">
                {BRAND.name} · Precision Gearing Solutions
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-xs font-medium text-soft">
              <span>PRECISION DRIVES</span>
              <span className="h-1 w-1 rounded-full bg-accent" />
              <span>INDIA &amp; USA</span>
            </div>
          </div>

          {/* Main Asymmetric Grid (Phenomenon Editorial Proportions) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Typography Column */}
            <div className="lg:col-span-6 space-y-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-5"
                >
                  <div className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-accent">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{currentSlide.tag}</span>
                  </div>

                  <h1 className="font-display text-[42px] sm:text-6xl lg:text-[72px] font-medium leading-[1.01] tracking-[-0.03em] text-fg">
                    <span className="text-accent">{currentSlide.series}</span>
                    <br />
                    {currentSlide.title}
                  </h1>

                  <p className="text-base sm:text-lg text-muted leading-relaxed max-w-xl">
                    {currentSlide.subtitle}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* CTA Pills */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  onClick={() => {
                    const p = PRODUCTS.find((x) => x.id === currentSlide.productId);
                    if (p) onSelectProduct(p);
                    else onNavigate('products');
                  }}
                  className="btn-pill bg-invert text-invert px-7 py-4 text-sm hover:opacity-90"
                >
                  <span>Know More</span>
                  <ArrowUpRight className="h-4 w-4 arrow-icon" />
                </button>
                <button
                  onClick={() => onOpenQuote(`${currentSlide.series} — ${currentSlide.title}`)}
                  className="btn-pill border border-line-strong bg-surface/60 text-fg hover:border-accent hover:text-accent px-7 py-4 text-sm backdrop-blur-sm"
                >
                  <span>Request Quote</span>
                </button>
              </div>

              {/* Slide Selector Rail */}
              <div className="pt-4 border-t border-line flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-1.5">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      onClick={() => setSlideIdx(idx)}
                      aria-label={`View ${s.series}`}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === slideIdx ? 'w-10 bg-accent' : 'w-2.5 bg-line-strong hover:bg-muted'
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold tabular-nums text-soft mr-2">
                    0{slideIdx + 1} / 0{HERO_SLIDES.length}
                  </span>
                  <button
                    onClick={() =>
                      setSlideIdx((p) => (p - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                    }
                    aria-label="Previous slide"
                    className="h-9 w-9 rounded-full border border-line bg-surface flex items-center justify-center text-fg hover:border-accent hover:text-accent transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setSlideIdx((p) => (p + 1) % HERO_SLIDES.length)}
                    aria-label="Next slide"
                    className="h-9 w-9 rounded-full border border-line bg-surface flex items-center justify-center text-fg hover:border-accent hover:text-accent transition-colors cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Product Render Stage */}
            <div className="lg:col-span-6">
              <div
                className="relative rounded-[32px] border border-line bg-surface p-4 sm:p-6"
                style={{ boxShadow: 'var(--card-shadow)' }}
              >
                <div className="relative product-stage aspect-[4/3] w-full rounded-[24px] overflow-hidden flex items-center justify-center p-6 sm:p-10">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentSlide.id}
                      src={currentSlide.image}
                      alt={`${currentSlide.series} — ${currentSlide.title}`}
                      initial={{ opacity: 0, scale: 0.94, y: 12 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 1.04, y: -10 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full w-full object-contain drop-shadow-xl"
                    />
                  </AnimatePresence>

                  {/* Floating Metric Chip */}
                  <div className="absolute left-4 bottom-4 sm:left-6 sm:bottom-6 rounded-2xl bg-[#080d10]/90 text-white backdrop-blur-md px-4 py-3 border border-white/10">
                    <div className="font-display text-xl sm:text-2xl font-semibold leading-none text-white">
                      {currentSlide.metric}
                    </div>
                    <div className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-white/65">
                      {currentSlide.metricLabel}
                    </div>
                  </div>
                </div>

                {/* Quick Series Strip under Stage */}
                <div className="mt-4 grid grid-cols-5 gap-1.5 sm:gap-2">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      onClick={() => setSlideIdx(idx)}
                      className={`rounded-xl px-2 py-2.5 text-center transition-all cursor-pointer border ${
                        idx === slideIdx
                          ? 'bg-accent text-white border-accent'
                          : 'bg-subtle text-muted border-transparent hover:border-line-strong hover:text-fg'
                      }`}
                    >
                      <div className="text-[10px] sm:text-xs font-bold truncate">
                        {s.series.replace(' Series', '').replace('Customized Gears', 'Custom')}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Key Performance Strip */}
          <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {[
              { value: '≤ 0.1′', label: 'Zero-Backlash Class Precision' },
              { value: '18+', label: 'Precision Gearbox & Drive Series' },
              { value: 'DIN 4–6', label: 'Profile-Ground Gear Accuracy' },
              { value: '20,000h', label: 'Rated Zero-Backlash Service Life' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-line bg-surface/80 backdrop-blur-sm px-5 py-5"
              >
                <div className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-fg">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs sm:text-sm text-muted">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 2. KINETIC MARQUEE TICKER ==================== */}
      <div className="border-y border-line bg-surface py-5 overflow-hidden select-none">
        <div className="animate-marquee items-center gap-10">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="flex items-center gap-10 whitespace-nowrap"
            >
              <span className="font-display text-xl sm:text-2xl font-medium text-fg/85">
                {item}
              </span>
              <span className="h-2 w-2 rounded-full bg-accent shrink-0" />
            </div>
          ))}
        </div>
      </div>

      {/* ==================== 3. CORE PILLARS ("We focus on our skills.") ==================== */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-24 lg:py-32">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-widest text-accent mb-4">
              Core Capabilities
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.03] text-fg">
              We focus on our skills.
            </h2>
          </div>
          <p className="text-base sm:text-lg text-muted max-w-md leading-relaxed">
            We know our core strengths, stick to our guns and hone our skills in precision power
            transmission engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {CORE_PILLARS.map((pillar) => (
            <motion.button
              key={pillar.index}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25 }}
              onClick={() => onNavigate(pillar.route)}
              className="group text-left flex flex-col justify-between rounded-[28px] border border-line bg-surface p-6 sm:p-7 overflow-hidden cursor-pointer transition-colors hover:border-line-strong"
              style={{ boxShadow: 'var(--card-shadow)' }}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="rounded-full border border-line bg-subtle px-3 py-1 text-xs font-bold text-muted">
                    {pillar.index}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-fg transition-all group-hover:bg-accent group-hover:border-accent group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>

                <h3 className="font-display text-3xl font-medium text-fg group-hover:text-accent transition-colors">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-fg/85">{pillar.subtitle}</p>
                <p className="mt-3 text-sm text-muted leading-relaxed">{pillar.description}</p>
              </div>

              <div className="mt-7">
                <div
                  className={`aspect-[16/10] w-full rounded-2xl overflow-hidden ${
                    pillar.isStudio ? 'product-stage p-5 flex items-center justify-center' : ''
                  }`}
                >
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                      pillar.isStudio ? 'object-contain' : 'object-cover'
                    }`}
                  />
                </div>
                <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  <span>{pillar.cta}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* ==================== 4. FEATURED PRODUCTS (Filterable) ==================== */}
      <section className="border-t border-line bg-subtle/40 py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-accent mb-3">
                Complete Gearbox Range
              </div>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.03] text-fg">
                Precision built to perform.
              </h2>
            </div>
            <button
              onClick={() => onNavigate('products', 'All')}
              className="btn-pill border border-line-strong bg-surface text-fg hover:bg-invert hover:text-invert px-6 py-3.5 self-start lg:self-auto"
            >
              <span>Explore All 18 Series</span>
              <ArrowUpRight className="h-4 w-4 arrow-icon" />
            </button>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 mb-10">
            {FILTER_TABS.map((tab) => {
              const active = activeCategory === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveCategory(tab)}
                  className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                    active
                      ? 'bg-invert text-invert border-transparent'
                      : 'bg-surface text-muted border-line hover:text-fg hover:border-line-strong'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onSelectProduct}
                onQuote={onOpenQuote}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 5. INVERTED HIGH-CONTRAST BAND (Phenomenon Signature) ==================== */}
      <section className="bg-invert text-invert py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-current/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest opacity-80">
                <Sparkles className="h-3.5 w-3.5 text-accent" />
                Precision Built · Engineered to Perform
              </div>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-[58px] font-medium leading-[1.03]">
                Built for accuracy. Backed by engineering rigor.
              </h2>
              <p className="text-base sm:text-lg opacity-75 leading-relaxed max-w-xl">
                {BRAND.name} combines CNC gear grinding, profile metrology, and patented low-backlash
                engineering with rapid, personal support from Surendranagar, Gujarat to New Jersey,
                USA.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  onClick={() => onNavigate('about')}
                  className="btn-pill bg-accent text-white px-7 py-4 text-sm"
                >
                  <span>Our Story</span>
                  <ArrowUpRight className="h-4 w-4 arrow-icon" />
                </button>
                <button
                  onClick={() => onNavigate('downloads')}
                  className="btn-pill border border-current/25 text-inherit hover:opacity-80 px-7 py-4 text-sm"
                >
                  <span>Product Catalogues</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              {[
                { num: '300–7,000', unit: 'Nm', label: 'PSC High-Precision Torque Range' },
                { num: '> 90%', unit: 'Eff.', label: 'Mechanical Transmission Efficiency' },
                { num: '20,000', unit: 'hrs', label: 'Rated Zero-Backlash Service Life' },
                { num: 'DIN 4–6', unit: 'Grade', label: 'Profile-Ground Gear Accuracy' },
              ].map((m) => (
                <div
                  key={m.label}
                  className="rounded-3xl border border-current/15 bg-current/[0.04] p-6 sm:p-7"
                >
                  <div className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">
                    {m.num} <span className="text-lg text-accent">{m.unit}</span>
                  </div>
                  <div className="mt-2 text-xs sm:text-sm opacity-70">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 6. APPLICATIONS BENTO SHOWCASE ==================== */}
      <section className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-24 lg:py-32">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-accent mb-3">
              Industries &amp; Applications
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.03] text-fg">
              Engineered for every demanding axis.
            </h2>
          </div>
          <button
            onClick={() => onNavigate('applications')}
            className="btn-pill border border-line-strong bg-surface text-fg hover:bg-invert hover:text-invert px-6 py-3.5 self-start lg:self-auto"
          >
            <span>All 13 Industries</span>
            <ArrowUpRight className="h-4 w-4 arrow-icon" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {APPLICATIONS.slice(0, 8).map((app, i) => (
            <div
              key={app.name}
              onClick={() => onNavigate('applications')}
              className={`group relative overflow-hidden rounded-[24px] border border-line cursor-pointer ${
                i === 0 || i === 5 ? 'sm:col-span-2 aspect-[16/9]' : 'aspect-[4/3] sm:aspect-auto sm:min-h-[260px]'
              }`}
            >
              <img
                src={app.image}
                alt={app.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080d10]/90 via-[#080d10]/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-3">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-red-400">
                    {app.series}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-medium text-white mt-0.5">
                    {app.name}
                  </h3>
                </div>
                <div className="h-9 w-9 shrink-0 rounded-full bg-white/15 backdrop-blur-md text-white flex items-center justify-center group-hover:bg-accent transition-colors">
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==================== 7. "WE WORK WITH" ==================== */}
      <section className="border-t border-line mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-accent mb-2">
              Trusted Across Industry
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-fg">
              WE WORK WITH
            </h2>
          </div>
        </div>

        <div className="rounded-[28px] bg-white border border-line p-6 sm:p-10 flex items-center justify-center overflow-hidden">
          <img
            src="./images/pitson/client-logos.jpg"
            alt="Industrial Clients and Partners"
            className="w-full h-auto max-h-64 object-contain"
          />
        </div>
      </section>
    </div>
  );
};
