import { Link } from 'react-router-dom';
import type { NormalisedVendor } from '../api/client';
import { TierBadge, GuardTag, VerifiedBadge, FitLevelBadge } from './ui';

export default function ProductCard({ product }: { product: NormalisedVendor }) {
  const pseudoAps = product.controls.length > 0 ? Math.min(45 + product.controls.length * 12, 98) : 55;
  const priceRange = product._source === 'vi_vendors' ? 'Custom' : 'Free Trial';

  return (
    <div className="group relative rounded-lg border border-bg-border bg-bg-surface p-5 hover:border-accent-yellow transition-all duration-300 flex flex-col justify-between h-[360px] shadow-lg">
      <div>
        {/* Card Header */}
        <div className="flex justify-between items-start gap-2 mb-3">
          <div className="flex items-center gap-1.5 min-w-0">
            <h3 className="font-bold text-text-primary text-sm truncate group-hover:text-accent-yellow transition-colors">
              {product.product_name}
            </h3>
            {product._source === 'vi_vendors' && <VerifiedBadge />}
          </div>
          {product._source === 'vi_vendors' && product.placement === 'sponsored_spotlight' && (
            <TierBadge tier="gold" />
          )}
        </div>

        {/* Vendor sub-details */}
        <div className="text-[11px] text-text-secondary mb-3 flex items-center gap-1">
          <span className="font-semibold text-text-muted">by</span>
          <span className="text-text-primary font-medium truncate">{product.vendor_name}</span>
          <span className="text-text-muted">•</span>
          <span className="truncate">{product.headquarters}</span>
        </div>

        {/* Description */}
        <p className="text-text-secondary text-xs line-clamp-3 mb-4 leading-relaxed">
          {product.description}
        </p>

        {/* Category tags */}
        <div className="flex flex-wrap gap-1 mb-4 overflow-hidden max-h-[50px]">
          {product.guard_categories.map((c) => (
            <GuardTag key={c.code} code={c.code} label={c.label} />
          ))}
          {product.fit_level && (
            <FitLevelBadge level={product.fit_level} />
          )}
        </div>
      </div>

      <div>
        {/* Bottom row metrics */}
        <div className="border-t border-bg-border pt-4 mt-auto">
          <div className="grid grid-cols-3 text-center gap-1">
            <div>
              <div className="text-[13px] font-bold text-accent-yellow">{pseudoAps}%</div>
              <div className="text-[9px] text-text-muted uppercase font-bold tracking-wider">AVG APS</div>
            </div>
            <div>
              <div className="text-[13px] font-bold text-text-primary">
                {product.controls.length || 1}
              </div>
              <div className="text-[9px] text-text-muted uppercase font-bold tracking-wider">TASKS</div>
            </div>
            <div>
              <div className="text-[13px] font-bold text-text-primary">{priceRange}</div>
              <div className="text-[9px] text-text-muted uppercase font-bold tracking-wider">PRICE</div>
            </div>
          </div>
        </div>

        {/* Action button overlay */}
        <div className="mt-4">
          <Link
            to={`/marketplace/product/${product.id}`}
            className="w-full inline-flex justify-center items-center rounded bg-bg-elevated border border-bg-border hover:border-text-muted text-xs text-text-primary py-2 font-bold transition-colors"
          >
            VIEW CAPABILITIES
          </Link>
        </div>
      </div>
    </div>
  );
}
