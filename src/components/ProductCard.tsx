import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ProductItem } from '../data/siteData';

interface ProductCardProps {
  product: ProductItem;
  onSelect: (p: ProductItem) => void;
  onQuote: (subject: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onSelect, onQuote }) => {
  return (
    <article
      onClick={() => onSelect(product)}
      className="group relative flex flex-col rounded-[24px] border border-line bg-surface p-4 sm:p-5 transition-all duration-300 hover:border-line-strong hover:-translate-y-1 cursor-pointer"
      style={{ boxShadow: 'var(--card-shadow)' }}
    >
      {/* Top Row: Series pill + optional badge */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="text-[11px] font-bold uppercase tracking-widest text-accent">
          {product.series}
        </span>
        {product.badge ? (
          <span className="rounded-full border border-line bg-subtle px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted">
            {product.badge}
          </span>
        ) : (
          <span className="text-[11px] text-soft">{product.category}</span>
        )}
      </div>

      {/* Crisp Studio Render Stage */}
      <div className="relative product-stage aspect-[4/3] w-full rounded-2xl overflow-hidden flex items-center justify-center p-4 mb-4">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#080d10]/85 text-white opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
          <ArrowUpRight className="h-4 w-4" />
        </div>
      </div>

      {/* Info */}
      <div className="flex-1 flex flex-col justify-between gap-4">
        <div>
          <h3 className="font-display text-lg sm:text-[20px] font-medium leading-snug text-fg group-hover:text-accent transition-colors">
            {product.name}
          </h3>
          <p className="mt-1.5 text-xs sm:text-sm text-muted line-clamp-2 leading-relaxed">
            {product.tagline}
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {product.highlights.slice(0, 2).map((h) => (
              <span
                key={h}
                className="rounded-full bg-subtle px-2.5 py-1 text-[11px] font-medium text-muted"
              >
                {h}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-line">
            <span className="text-xs font-semibold text-fg group-hover:text-accent transition-colors">
              View Specs
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onQuote(`${product.series} — ${product.name}`);
              }}
              className="rounded-full border border-line-strong px-3.5 py-1.5 text-[11px] font-semibold text-fg hover:bg-accent hover:border-accent hover:text-white transition-colors cursor-pointer"
            >
              Quote
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
