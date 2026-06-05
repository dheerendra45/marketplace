import { useState } from 'react';
import { useVendors, useStats } from '../hooks/useData';
import VendorCard from '../components/VendorCard';
import { CardSkeleton, ErrorState, EmptyState } from '../components/ui';
import { Search } from 'lucide-react';

export default function VendorsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(0);

  const { data: vendorsData, isLoading, isError, refetch } = useVendors({
    search: searchQuery || undefined,
    page,
    page_size: 24,
  });

  const { data: stats } = useStats();

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setPage(0); // reset page on search
  };

  const vendors = vendorsData?.data || [];

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      {/* Header */}
      <div className="mb-10">
        <span className="text-[10px] font-bold text-accent-yellow tracking-[0.2em] uppercase block mb-2">
          • VENDOR DIRECTORY •
        </span>
        <h1 className="text-3xl font-extrabold text-text-primary tracking-tight sm:text-4xl mb-4">
          Explore Vendors
        </h1>
        <p className="text-text-secondary text-sm max-w-3xl leading-relaxed">
          Browse specialized security and automation companies, explore their products, and inspect verified operational footprint details.
        </p>
      </div>

      {/* Search and stats bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-bg-border pb-6 mb-8">
        <div className="relative w-full md:max-w-md">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Search className="h-4 w-4 text-text-muted" />
          </div>
          <input
            type="text"
            className="block w-full rounded-md border border-bg-border bg-bg-elevated py-2.5 pl-10 pr-4 text-sm text-text-primary placeholder-text-muted focus:border-accent-yellow focus:outline-none transition-colors"
            placeholder="Search vendors by name, headquarters, or role..."
            value={searchQuery}
            onChange={handleSearchChange}
          />
        </div>

        <div className="text-xs text-text-secondary font-mono bg-bg-surface px-3 py-1.5 rounded border border-bg-border">
          {stats?.vendor_count ?? 38} UNIQUE VENDORS • {stats?.total_vendor_rows ?? 639} DATA ROWS
        </div>
      </div>

      {/* Grid or States */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      ) : isError ? (
        <ErrorState message="Could not retrieve vendors from database." onRetry={refetch} />
      ) : vendors.length === 0 ? (
        <EmptyState message="No vendors found matching your search parameters." />
      ) : (
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vendors.map((vendor) => (
              <VendorCard key={vendor._id} vendor={vendor} />
            ))}
          </div>

          {/* Pagination */}
          {vendors.length >= 24 && (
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
