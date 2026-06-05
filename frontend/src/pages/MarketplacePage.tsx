import { useState } from 'react';
import { useProducts, useStats } from '../hooks/useData';
import ProductCard from '../components/ProductCard';
import { CardSkeleton, ErrorState, EmptyState } from '../components/ui';
import { Search, SlidersHorizontal } from 'lucide-react';

const FILTER_PILLS = [
  { id: 'all', label: 'All Products' },
  { id: 'verified', label: 'Verified' },
  { id: 'gold', label: 'Gold Tier' },
  { id: 'silver', label: 'Silver Tier' },
  { id: 'bronze', label: 'Bronze Tier' },
  { id: 'incident_handler', label: 'Incident Handlers' },
  { id: 'risk_coverage', label: 'Risk Coverage' },
];

export default function MarketplacePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [page, setPage] = useState(0);

  // Map filters to backend query parameters
  const fitLevelParam = activeFilter === 'verified' ? 'full' : undefined;
  const vendorGroupParam = ['incident_handler', 'risk_coverage'].includes(activeFilter) ? activeFilter : undefined;

  const { data: productsData, isLoading, isError, refetch } = useProducts({
    search: searchQuery || undefined,
    page,
    page_size: 24,
    fit_level: fitLevelParam,
    vendor_group: vendorGroupParam,
  });

  const { data: stats } = useStats();

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setPage(0); // reset page on search
  };

  const handleFilterClick = (filterId: string) => {
    setActiveFilter(filterId);
    setPage(0); // reset page on filter change
  };

  const products = productsData?.data || [];

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      {/* Header */}
      <div className="mb-10">
        <span className="text-[10px] font-bold text-accent-yellow tracking-[0.2em] uppercase block mb-2">
          • THE WORKFORCE INTELLIGENCE BRIEF •
        </span>
        <h1 className="text-3xl font-extrabold text-text-primary tracking-tight sm:text-4xl mb-4">
          Workforce Automation Intelligence
        </h1>
        <p className="text-text-secondary text-sm max-w-3xl leading-relaxed">
          Discover automation products, compare guard category alignment, and inspect defense readiness criteria based on verified field evidence.
        </p>
      </div>

      {/* Search and Filters Controls */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 border-b border-bg-border pb-6 mb-8">
        {/* Search */}
        <div className="relative w-full lg:max-w-md">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Search className="h-4 w-4 text-text-muted" />
          </div>
          <input
            type="text"
            className="block w-full rounded-md border border-bg-border bg-bg-elevated py-2.5 pl-10 pr-4 text-sm text-text-primary placeholder-text-muted focus:border-accent-yellow focus:outline-none transition-colors"
            placeholder="Search roles, products, or vendors..."
            value={searchQuery}
            onChange={handleSearchChange}
          />
        </div>

        {/* Info label */}
        <div className="text-xs text-text-secondary font-mono bg-bg-surface px-3 py-1.5 rounded border border-bg-border flex items-center gap-2">
          <SlidersHorizontal className="h-3 w-3 text-accent-yellow" />
          <span>
            {stats?.product_count ?? 55} PRODUCTS INDEXED • {stats?.vendor_count ?? 38} VENDORS MAPPED
          </span>
        </div>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2 mb-8">
        {FILTER_PILLS.map((pill) => (
          <button
            key={pill.id}
            onClick={() => handleFilterClick(pill.id)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide border transition-all ${
              activeFilter === pill.id
                ? 'bg-accent-yellow border-accent-yellow text-black'
                : 'bg-bg-surface border-bg-border text-text-secondary hover:text-text-primary hover:border-text-muted'
            }`}
          >
            {pill.label}
          </button>
        ))}
      </div>

      {/* Grid or States */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      ) : isError ? (
        <ErrorState message="Could not retrieve products from the database." onRetry={refetch} />
      ) : products.length === 0 ? (
        <EmptyState message="No products found matching the search parameters." />
      ) : (
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((prod) => (
              <ProductCard key={prod._id} product={prod} />
            ))}
          </div>

          {/* Pagination */}
          {products.length >= 24 && (
            <div className="mt-12 flex justify-center gap-4">
              <button
                disabled={page === 0}
                onClick={() => setPage(page - 1)}
                className="px-4 py-2 border border-bg-border rounded text-xs font-bold text-text-secondary hover:text-text-primary disabled:opacity-50 transition-colors"
              >
                Previous
              </button>
              <button
                onClick={() => setPage(page + 1)}
                className="px-4 py-2 border border-bg-border rounded text-xs font-bold text-text-secondary hover:text-text-primary transition-colors"
              >
                Next
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
