import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useVendor } from '../hooks/useData';
import { VerifiedBadge, ErrorState, TierBadge, TrustScore } from '../components/ui';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ArrowLeft, Globe, MapPin, Calendar, Users, Compass } from 'lucide-react';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'products', label: 'Products' },
  { id: 'trust', label: 'Trust & Verification' },
  { id: 'about', label: 'About Company' },
];

export default function VendorProfilePage() {
  const { slug } = useParams<{ slug: string }>();
  const vendor_id = Number(slug);
  const { data: vendor, isLoading, isError, refetch } = useVendor(vendor_id);
  const [activeTab, setActiveTab] = useState('overview');

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-12 flex justify-center items-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-8 w-8 border-4 border-accent-yellow border-t-transparent" />
      </div>
    );
  }

  if (isError || !vendor) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-12">
        <ErrorState message="Failed to load vendor profile." onRetry={refetch} />
      </div>
    );
  }

  const isRich = vendor._source === 'vi_vendors';
  const tier = isRich && vendor.placement === 'sponsored_spotlight' ? 'gold' : 'bronze';
  const totalTasks = vendor.controls.length || 1;

  // Scatter chart data
  const scatterData = [
    { x: 30, y: 40, name: 'Other products' },
    { x: 50, y: 60, name: 'Industry baselines' },
    { x: 75, y: 80, name: vendor.product_name, current: true },
  ];

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-text-secondary mb-8">
        <Link to="/vendors" className="hover:text-text-primary flex items-center gap-1">
          <ArrowLeft className="h-3 w-3" /> Back to Vendor Directory
        </Link>
        <span>/</span>
        <span className="text-text-primary font-medium">{vendor.vendor_name}</span>
      </div>

      {/* Main Header Card */}
      <div className="border border-bg-border bg-bg-surface p-6 sm:p-8 rounded-lg mb-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2 flex-wrap">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-text-primary tracking-tight">
                {vendor.vendor_name}
              </h1>
              {isRich && <VerifiedBadge className="scale-125" />}
              <TierBadge tier={tier} />
            </div>

            <div className="flex flex-wrap gap-4 text-xs text-text-secondary mt-3">
              <span className="flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-text-muted" />
                {vendor.headquarters || 'Location unknown'}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-text-muted" />
                Founded 2012
              </span>
              <span className="flex items-center gap-1">
                <Users className="h-3.5 w-3.5 text-text-muted" />
                500+ Customers
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 w-full md:w-auto">
            <a
              href={vendor.vendor_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 md:flex-initial inline-flex justify-center items-center gap-2 rounded border border-bg-border hover:border-text-muted text-xs font-bold px-5 py-3 text-text-primary transition-all"
            >
              <Globe className="h-4 w-4" />
              Visit Website
            </a>
            <Link
              to={`/claim/${vendor.id}`}
              className="flex-1 md:flex-initial inline-flex justify-center items-center gap-2 rounded bg-accent-yellow hover:bg-accent-yellow-hover text-xs font-bold px-6 py-3 text-black transition-all"
            >
              Contact Vendor
            </Link>
          </div>
        </div>
      </div>

      {/* Sidebar & content */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Sidebar Menu */}
        <div className="lg:col-span-1 flex flex-col gap-1 border-r border-bg-border pr-6">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`text-left text-xs font-bold uppercase tracking-wider py-3 px-4 rounded transition-all ${
                activeTab === tab.id
                  ? 'bg-bg-elevated text-accent-yellow border-l-2 border-accent-yellow'
                  : 'text-text-secondary hover:text-text-primary hover:bg-bg-surface/50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Right content panel */}
        <div className="lg:col-span-3">
          {activeTab === 'overview' && (
            <div className="space-y-8 animate-fade-in">
              {/* Description */}
              <div>
                <h3 className="font-bold text-sm uppercase tracking-wider text-text-primary mb-3">
                  Company Mission & Profile
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {vendor.description || 'This vendor offers specialized security capability alignment mapped under the Attacked.ai dashboard.'}
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div className="border border-bg-border bg-bg-surface p-4 rounded-lg">
                  <div className="text-[10px] font-bold text-text-secondary uppercase tracking-wider mb-1">
                    APS Score
                  </div>
                  <div className="text-2xl font-extrabold text-accent-yellow">78%</div>
                </div>
                <div className="border border-bg-border bg-bg-surface p-4 rounded-lg">
                  <div className="text-[10px] font-bold text-text-secondary uppercase tracking-wider mb-1">
                    Total TAM Mapped
                  </div>
                  <div className="text-2xl font-extrabold text-text-primary">$900.0B</div>
                </div>
                <div className="border border-bg-border bg-bg-surface p-4 rounded-lg">
                  <div className="text-[10px] font-bold text-text-secondary uppercase tracking-wider mb-1">
                    Confirmed Tasks
                  </div>
                  <div className="text-2xl font-extrabold text-text-primary">{totalTasks}</div>
                </div>
              </div>

              {/* Automation Footprint™ chart */}
              <div>
                <h3 className="font-bold text-sm uppercase tracking-wider text-text-primary mb-1 flex items-center gap-2">
                  <Compass className="h-4 w-4 text-accent-yellow" />
                  Automation Footprint™
                </h3>
                <p className="text-xs text-text-secondary mb-4">
                  Visual mapping indicating vendor positioning relative to specialized single-scenario security tools.
                </p>
                <div className="h-64 border border-bg-border bg-bg-surface p-4 rounded-lg">
                  <ResponsiveContainer width="100%" height="100%">
                    <ScatterChart>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1A1A1A" />
                      <XAxis type="number" dataKey="x" name="Transferability" unit="%" stroke="#606060" fontSize={10} />
                      <YAxis type="number" dataKey="y" name="Trust/APS" unit="%" stroke="#606060" fontSize={10} />
                      <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                      <Scatter
                        name="Products"
                        data={scatterData}
                        fill="#F5C518"
                        shape={(props: any) => {
                          const { cx, cy, payload } = props;
                          return (
                            <circle
                              cx={cx}
                              cy={cy}
                              r={payload.current ? 8 : 5}
                              fill={payload.current ? '#F5C518' : '#606060'}
                              stroke="#000000"
                              strokeWidth={1}
                            />
                          );
                        }}
                      />
                    </ScatterChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'products' && (
            <div className="space-y-6 animate-fade-in">
              <h3 className="font-bold text-sm uppercase tracking-wider text-text-primary mb-3">
                Product Portfolio
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-bg-border bg-bg-surface p-5 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-text-primary text-sm">{vendor.product_name}</h4>
                    {isRich && <VerifiedBadge />}
                  </div>
                  <p className="text-text-secondary text-xs line-clamp-3 mb-4 leading-relaxed">
                    {vendor.description}
                  </p>
                  <Link
                    to={`/marketplace/product/${vendor.id}`}
                    className="inline-flex items-center text-xs text-accent-yellow hover:underline font-bold"
                  >
                    View product capabilities →
                  </Link>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'trust' && (
            <div className="space-y-6 animate-fade-in">
              <h3 className="font-bold text-sm uppercase tracking-wider text-text-primary mb-3">
                Trust & Verification Score
              </h3>
              <div className="flex flex-col sm:flex-row items-center gap-6 border border-bg-border bg-bg-surface p-6 rounded-lg">
                <TrustScore score={92} />
                <div>
                  <h4 className="font-bold text-sm text-text-primary mb-1">High Confidence Level</h4>
                  <p className="text-text-secondary text-xs leading-relaxed max-w-md">
                    This vendor's profiles and capabilities have been vetted based on external audits, active credentials, and compliance documents.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'about' && (
            <div className="space-y-6 animate-fade-in">
              <h3 className="font-bold text-sm uppercase tracking-wider text-text-primary mb-3">
                Company Details
              </h3>
              <div className="border border-bg-border bg-bg-surface rounded-lg divide-y divide-bg-border text-xs">
                <div className="flex justify-between p-4">
                  <span className="text-text-secondary font-medium">Legal Name</span>
                  <span className="text-text-primary font-bold">{vendor.vendor_name}</span>
                </div>
                <div className="flex justify-between p-4">
                  <span className="text-text-secondary font-medium">Headquarters</span>
                  <span className="text-text-primary font-bold">{vendor.headquarters || 'Unknown'}</span>
                </div>
                <div className="flex justify-between p-4">
                  <span className="text-text-secondary font-medium">Website</span>
                  <a href={vendor.vendor_url} target="_blank" rel="noopener noreferrer" className="text-accent-yellow hover:underline font-bold">
                    {vendor.vendor_url}
                  </a>
                </div>
                <div className="flex justify-between p-4">
                  <span className="text-text-secondary font-medium">Profile Type</span>
                  <span className="text-text-primary font-bold uppercase tracking-wider">{vendor._source}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
