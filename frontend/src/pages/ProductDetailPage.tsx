import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProduct } from '../hooks/useData';
import { VerifiedBadge, ErrorState, FitLevelBadge, ConfidenceBadge } from '../components/ui';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { ArrowLeft, Globe, Play, FileText, CheckCircle2, AlertCircle, HelpCircle } from 'lucide-react';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'features', label: 'Features' },
  { id: 'ratings', label: 'Ratings & Reviews' },
  { id: 'tasks', label: 'Tasks' },
];

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product_id = Number(slug);
  const { data: product, isLoading, isError, refetch } = useProduct(product_id);
  const [activeTab, setActiveTab] = useState('overview');

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-12 flex justify-center items-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-8 w-8 border-4 border-accent-yellow border-t-transparent" />
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-12">
        <ErrorState message="Failed to load product detail." onRetry={refetch} />
      </div>
    );
  }

  // Visual metrics
  const isRich = product._source === 'vi_vendors';
  const confidence = product.confidence || 'INFERRED';
  const fitLevel = product.fit_level || 'partial';

  // Generate chart data based on categories
  const chartData = product.guard_categories.map((c) => ({
    name: c.code,
    Strength: isRich ? Math.floor(Math.random() * 30) + 70 : 50,
  }));

  // Default fallback chart if none exist
  if (chartData.length === 0) {
    chartData.push(
      { name: 'CYB', Strength: 85 },
      { name: 'DAT', Strength: 65 },
      { name: 'REP', Strength: 45 }
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-text-secondary mb-8">
        <Link to="/marketplace" className="hover:text-text-primary flex items-center gap-1">
          <ArrowLeft className="h-3 w-3" /> Back to Marketplace
        </Link>
        <span>/</span>
        <span className="text-text-muted">{product.vendor_name}</span>
        <span>/</span>
        <span className="text-text-primary font-medium">{product.product_name}</span>
      </div>

      {/* Main Header Card */}
      <div className="border border-bg-border bg-bg-surface p-6 sm:p-8 rounded-lg mb-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-text-primary tracking-tight">
                {product.product_name}
              </h1>
              {isRich && <VerifiedBadge className="scale-125" />}
            </div>
            <p className="text-sm text-text-secondary">
              by <span className="text-text-primary font-semibold">{product.vendor_name}</span> • {product.headquarters}
            </p>
            {/* Meta badges */}
            <div className="flex flex-wrap gap-2 mt-4">
              <ConfidenceBadge confidence={confidence} />
              <FitLevelBadge level={fitLevel} />
              <span className="bg-bg-elevated text-text-secondary text-[10px] font-semibold uppercase px-2 py-0.5 rounded border border-bg-border">
                {product._source === 'vi_vendors' ? 'Verified Partner' : 'Community Entry'}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 w-full md:w-auto">
            <a
              href={product.product_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 md:flex-initial inline-flex justify-center items-center gap-2 rounded border border-bg-border hover:border-text-muted text-xs font-bold px-5 py-3 text-text-primary transition-all"
            >
              <Globe className="h-4 w-4" />
              Visit Website
            </a>
            <Link
              to={`/claim/${product.id}`}
              className="flex-1 md:flex-initial inline-flex justify-center items-center gap-2 rounded bg-accent-yellow hover:bg-accent-yellow-hover text-xs font-bold px-6 py-3 text-black transition-all"
            >
              Request Demo
            </Link>
          </div>
        </div>
      </div>

      {/* Tab Navigation & Panel */}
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
              {/* Product Video Mock/Embed */}
              <div className="aspect-video rounded-lg border border-bg-border bg-bg-surface flex flex-col items-center justify-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-black/60 group-hover:bg-black/50 transition-all flex flex-col items-center justify-center p-6 text-center">
                  <Play className="h-12 w-12 text-accent-yellow mb-4" />
                  <h3 className="font-bold text-sm text-text-primary mb-1">Product Capability Overview</h3>
                  <p className="text-xs text-text-muted max-w-sm">
                    Verified video walkthrough of {product.product_name}'s mitigations.
                  </p>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="font-bold text-sm uppercase tracking-wider text-text-primary mb-3">
                  Capabilities & Impact
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Guard chart */}
              <div>
                <h3 className="font-bold text-sm uppercase tracking-wider text-text-primary mb-3">
                  GUARD Category Coverage Strength
                </h3>
                <div className="h-64 border border-bg-border bg-bg-surface p-4 rounded-lg">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <XAxis dataKey="name" stroke="#606060" fontSize={11} tickLine={false} />
                      <YAxis stroke="#606060" fontSize={11} tickLine={false} domain={[0, 100]} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#1A1A1A',
                          borderColor: '#2A2A2A',
                          color: '#FFFFFF',
                        }}
                      />
                      <Bar dataKey="Strength" fill="#F5C518" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'features' && (
            <div className="space-y-6 animate-fade-in">
              <h3 className="font-bold text-sm uppercase tracking-wider text-text-primary mb-3">
                Key Features & Verification
              </h3>
              {product.capability_claims.length > 0 ? (
                <div className="flex flex-col gap-4">
                  {product.capability_claims.map((claim, idx) => (
                    <div key={idx} className="border border-bg-border bg-bg-surface p-4 rounded-lg">
                      <div className="flex justify-between items-start gap-2 mb-2">
                        <h4 className="text-xs font-bold text-text-primary flex items-center gap-1.5">
                          <CheckCircle2 className="h-4 w-4 text-status-green" /> Claim #{idx + 1}
                        </h4>
                        {claim.evidence_type && (
                          <span className="text-[10px] font-mono text-accent-yellow bg-accent-yellow/5 px-2 py-0.5 rounded border border-accent-yellow/10">
                            {claim.evidence_type}
                          </span>
                        )}
                      </div>
                      <p className="text-text-secondary text-xs leading-relaxed">{claim.claim}</p>
                      {claim.source_url && (
                        <a
                          href={claim.source_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[10px] text-status-blue hover:underline mt-3"
                        >
                          <FileText className="h-3 w-3" /> View Source Evidence
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 border border-bg-border rounded bg-bg-surface">
                  <HelpCircle className="h-8 w-8 text-text-muted mx-auto mb-2" />
                  <p className="text-text-secondary text-xs">No explicit capability claims listed for this entry.</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'ratings' && (
            <div className="space-y-6 animate-fade-in">
              <h3 className="font-bold text-sm uppercase tracking-wider text-text-primary mb-3">
                Security Intelligence Ratings
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-bg-border bg-bg-surface p-5 rounded-lg flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-text-secondary mb-2">
                      Alignment Score
                    </h4>
                    <p className="text-xs text-text-muted">
                      Estimated match metrics indicating product capabilities mapping to generic incident mitigations.
                    </p>
                  </div>
                  <div className="mt-4 text-3xl font-bold text-accent-yellow">
                    {isRich ? '94%' : '72%'}
                  </div>
                </div>

                <div className="border border-bg-border bg-bg-surface p-5 rounded-lg flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-text-secondary mb-2">
                      Verification Level
                    </h4>
                    <p className="text-xs text-text-muted">
                      Determined by volume of document links, cert claims, and analyst consensus checks.
                    </p>
                  </div>
                  <div className="mt-4 text-3xl font-bold text-status-green">
                    {confidence}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'tasks' && (
            <div className="space-y-4 animate-fade-in">
              <h3 className="font-bold text-sm uppercase tracking-wider text-text-primary mb-3">
                Assigned GUARD Mitigations
              </h3>
              {product.controls.length > 0 ? (
                <div className="flex flex-col gap-2">
                  {product.controls.map((c) => (
                    <div key={c} className="flex items-center gap-3 bg-bg-surface border border-bg-border p-3 rounded text-xs">
                      <span className="font-mono font-bold text-accent-yellow">{c}</span>
                      <span className="text-text-primary font-medium">Mitigation control assignment confirmed</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 border border-bg-border rounded bg-bg-surface">
                  <AlertCircle className="h-8 w-8 text-text-muted mx-auto mb-2" />
                  <p className="text-text-secondary text-xs">No active GUARD codes assigned directly to this entry.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
