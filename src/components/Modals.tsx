import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileDown,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { ProductItem } from '../data/siteData';

/* ==================== PRODUCT DETAIL MODAL ==================== */
interface ProductModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onRequestQuote: (subject: string) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onRequestQuote,
}) => {
  const [imgIdx, setImgIdx] = useState(0);

  useEffect(() => {
    setImgIdx(0);
  }, [product?.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (product) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 backdrop-blur-md p-3 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-[28px] border border-line bg-surface shadow-2xl"
          >
            <button
              onClick={onClose}
              aria-label="Close product details"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface/90 text-fg hover:text-accent backdrop-blur-md cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Gallery Side */}
              <div className="lg:col-span-6 p-5 sm:p-7 flex flex-col gap-4 border-b lg:border-b-0 lg:border-r border-line">
                <div className="relative product-stage aspect-[4/3] w-full rounded-2xl overflow-hidden flex items-center justify-center p-5">
                  <img
                    src={product.gallery[imgIdx]?.src || product.image}
                    alt={product.gallery[imgIdx]?.caption || product.name}
                    className="h-full w-full object-contain transition-transform duration-300"
                  />
                  {product.gallery.length > 1 && (
                    <>
                      <button
                        onClick={() =>
                          setImgIdx((p) => (p - 1 + product.gallery.length) % product.gallery.length)
                        }
                        aria-label="Previous image"
                        className="absolute left-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-accent transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => setImgIdx((p) => (p + 1) % product.gallery.length)}
                        aria-label="Next image"
                        className="absolute right-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-accent transition-colors cursor-pointer"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </>
                  )}
                </div>

                {product.gallery[imgIdx]?.caption && (
                  <div className="text-xs font-medium text-soft flex items-center justify-between">
                    <span>{product.gallery[imgIdx].caption}</span>
                    <span>
                      {imgIdx + 1} / {product.gallery.length}
                    </span>
                  </div>
                )}

                {product.gallery.length > 1 && (
                  <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                    {product.gallery.map((g, idx) => (
                      <button
                        key={g.src + idx}
                        onClick={() => setImgIdx(idx)}
                        className={`product-stage aspect-square rounded-xl overflow-hidden p-1.5 border-2 transition-all cursor-pointer ${
                          imgIdx === idx ? 'border-accent' : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img src={g.src} alt={g.caption} className="h-full w-full object-contain" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Specs & Info Side */}
              <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center gap-2 pr-10">
                    <span className="rounded-full bg-accent-soft px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-accent">
                      {product.series}
                    </span>
                    <span className="rounded-full border border-line px-3 py-1 text-[11px] font-semibold text-muted">
                      {product.category}
                    </span>
                  </div>

                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-fg leading-tight">
                      {product.name}
                    </h2>
                    <p className="mt-2.5 text-sm text-muted leading-relaxed">{product.description}</p>
                  </div>

                  {/* Key Highlights */}
                  <div className="flex flex-wrap gap-2">
                    {product.highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded-full bg-subtle border border-line px-3 py-1.5 text-xs font-medium text-fg"
                      >
                        {h}
                      </span>
                    ))}
                  </div>

                  {/* Technical Specification Table */}
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-soft mb-2.5">
                      Key Specifications
                    </h3>
                    <div className="rounded-2xl border border-line divide-y divide-line overflow-hidden">
                      {product.specs.map((s) => (
                        <div
                          key={s.label}
                          className="flex items-center justify-between gap-4 px-4 py-2.5 text-xs sm:text-sm"
                        >
                          <span className="text-muted shrink-0">{s.label}</span>
                          <span className="font-semibold text-fg text-right">{s.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Applications */}
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-soft mb-2">
                      Primary Applications
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {product.applications.map((a) => (
                        <span key={a} className="text-xs text-muted bg-subtle px-2.5 py-1 rounded-lg">
                          {a}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-line">
                  <button
                    onClick={() => {
                      const subj = `${product.series} — ${product.name}`;
                      onClose();
                      onRequestQuote(subj);
                    }}
                    className="btn-pill flex-1 bg-accent text-white py-3.5 px-6"
                  >
                    <span>Request Quote</span>
                    <ArrowUpRight className="h-4 w-4 arrow-icon" />
                  </button>
                  <button
                    onClick={() => {
                      const subj = `CAD / Catalogue Request: ${product.series}`;
                      onClose();
                      onRequestQuote(subj);
                    }}
                    className="btn-pill border border-line-strong text-fg hover:bg-subtle py-3.5 px-5"
                  >
                    <FileDown className="h-4 w-4 text-accent" />
                    <span>CAD / PDF</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ==================== QUOTE / ENQUIRY MODAL ==================== */
interface QuoteModalProps {
  open: boolean;
  subject: string;
  onClose: () => void;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({ open, subject, onClose }) => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [topic, setTopic] = useState(subject);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setTopic(subject);
    setSubmitted(false);
  }, [subject, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 backdrop-blur-md p-4 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl rounded-[28px] border border-line bg-surface p-6 sm:p-8 shadow-2xl"
          >
            <button
              onClick={onClose}
              aria-label="Close quote modal"
              className="absolute right-5 top-5 h-9 w-9 rounded-full border border-line flex items-center justify-center text-fg hover:text-accent cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <CheckCircle2 className="h-9 w-9" />
                </div>
                <h3 className="font-display text-3xl font-semibold text-fg">Enquiry Received</h3>
                <p className="text-sm text-muted max-w-sm mx-auto">
                  Thank you, <strong className="text-fg">{name || 'partner'}</strong>. Our gearing
                  engineers will respond to <strong className="text-fg">{email}</strong> regarding{' '}
                  <span className="text-accent font-medium">{topic}</span> within one business day.
                </p>
                <div className="pt-3">
                  <button onClick={onClose} className="btn-pill bg-invert text-invert px-7 py-3">
                    Back to site
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-accent mb-2">
                  Toro Transmission Engineering Desk
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-fg">
                  Request Quote / Datasheet
                </h3>
                <p className="mt-1.5 text-sm text-muted">
                  Share your torque, ratio, or application details for a fast engineered response.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-muted mb-1.5">
                      Product / Subject
                    </label>
                    <input
                      type="text"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      required
                      className="w-full rounded-xl border border-line bg-subtle px-4 py-2.5 text-sm text-fg focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-muted mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Rajesh Patel"
                        className="w-full rounded-xl border border-line bg-subtle px-4 py-2.5 text-sm text-fg focus:outline-none focus:border-accent transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-muted mb-1.5">
                        Company
                      </label>
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Apex Robotics Pvt. Ltd."
                        className="w-full rounded-xl border border-line bg-subtle px-4 py-2.5 text-sm text-fg focus:outline-none focus:border-accent transition-colors"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-muted mb-1.5">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="engineering@company.com"
                        className="w-full rounded-xl border border-line bg-subtle px-4 py-2.5 text-sm text-fg focus:outline-none focus:border-accent transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-muted mb-1.5">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-xl border border-line bg-subtle px-4 py-2.5 text-sm text-fg focus:outline-none focus:border-accent transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-muted mb-1.5">
                      Application / Specs (Torque, Ratio, Speed)
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="e.g. Need NWP 90, ratio 40:1, flange mount for 1.5 kW servo motor, qty 6."
                      className="w-full rounded-xl border border-line bg-subtle px-4 py-2.5 text-sm text-fg focus:outline-none focus:border-accent transition-colors resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-pill w-full bg-accent text-white py-3.5 text-sm mt-2"
                  >
                    <span>Submit Enquiry</span>
                    <ArrowUpRight className="h-4 w-4 arrow-icon" />
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
