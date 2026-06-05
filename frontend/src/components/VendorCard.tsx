import { Link } from 'react-router-dom';
import type { NormalisedVendor } from '../api/client';
import { TierBadge, VerifiedBadge } from './ui';
import { MapPin, Building2 } from 'lucide-react';

export default function VendorCard({ vendor }: { vendor: NormalisedVendor }) {
  // Let's create visual parameters
  const isRich = vendor._source === 'vi_vendors';
  const tier = isRich && vendor.placement === 'sponsored_spotlight' ? 'gold' : 'bronze';
  const totalTasks = vendor.controls.length || 1;
  const pseudoTam = isRich ? '$900.0B' : '$250.0B';

  return (
    <div className="group rounded-lg border border-bg-border bg-bg-surface p-5 hover:border-accent-yellow transition-all duration-300 flex flex-col justify-between h-[280px] shadow-lg">
      <div>
        {/* Header */}
        <div className="flex justify-between items-start gap-2 mb-3">
          <div className="flex items-center gap-1.5 min-w-0">
            <h3 className="font-bold text-text-primary text-sm truncate group-hover:text-accent-yellow transition-colors">
              {vendor.vendor_name}
            </h3>
            {isRich && <VerifiedBadge />}
          </div>
          <TierBadge tier={tier} />
        </div>

        {/* Location & Meta */}
        <div className="flex flex-col gap-1 text-[11px] text-text-secondary mb-3">
          <div className="flex items-center gap-1">
            <MapPin className="h-3 w-3 text-text-muted" />
            <span className="truncate">{vendor.headquarters || 'Location unknown'}</span>
          </div>
          {vendor.product_name && (
            <div className="flex items-center gap-1">
              <Building2 className="h-3 w-3 text-text-muted" />
              <span className="truncate text-text-muted">Product: <span className="text-text-primary font-medium">{vendor.product_name}</span></span>
            </div>
          )}
        </div>

        {/* Description */}
        <p className="text-text-secondary text-xs line-clamp-3 mb-4 leading-relaxed">
          {vendor.description || 'Verified vendor within the Attacked.ai Defence Layer framework.'}
        </p>
      </div>

      <div>
        {/* Stats Row */}
        <div className="border-t border-bg-border pt-4 mt-auto">
          <div className="grid grid-cols-3 text-center gap-1">
            <div>
              <div className="text-[12px] font-bold text-text-primary">1 Product</div>
              <div className="text-[9px] text-text-muted uppercase font-bold tracking-wider">PORTFOLIO</div>
            </div>
            <div>
              <div className="text-[12px] font-bold text-text-primary">{totalTasks} Tasks</div>
              <div className="text-[9px] text-text-muted uppercase font-bold tracking-wider">CONFIRMED</div>
            </div>
            <div>
              <div className="text-[12px] font-bold text-accent-yellow">{pseudoTam}</div>
              <div className="text-[9px] text-text-muted uppercase font-bold tracking-wider">TOTAL TAM</div>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-4">
          <Link
            to={`/vendors/${vendor.id}`}
            className="w-full inline-flex justify-center items-center rounded bg-bg-elevated border border-bg-border hover:border-text-muted text-xs text-text-primary py-2 font-bold transition-colors"
          >
            VIEW PROFILE
          </Link>
        </div>
      </div>
    </div>
  );
}
