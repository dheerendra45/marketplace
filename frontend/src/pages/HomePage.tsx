import { Link } from 'react-router-dom';
import { useStats } from '../hooks/useData';
import { Shield, ArrowRight, CheckCircle2, Award, Zap, AlertTriangle } from 'lucide-react';

export default function HomePage() {
  const { data: stats, isLoading, isError } = useStats();

  const vendorCount = stats?.vendor_count ?? 429;
  const productCount = stats?.product_count ?? 51;
  const viVendorCount = stats?.vi_vendor_count ?? 55;
  const totalTam = '$5.8T';

  return (
    <div className="relative isolate overflow-hidden bg-bg-primary min-h-[90vh]">
      {/* Background glow — centered, not left offset */}
      <div className="absolute inset-0 -z-10 flex items-start justify-center pt-20 pointer-events-none">
        <div
          className="w-[600px] h-[400px] rounded-full opacity-10 blur-3xl"
          style={{ background: 'radial-gradient(ellipse, #F5C518 0%, #EF4444 60%, transparent 100%)' }}
        />
      </div>

      {/* HERO — full width container, content centered inside */}
      <div className="w-full px-6 py-20 sm:py-28 lg:px-8">
        <div className="mx-auto max-w-4xl text-center flex flex-col items-center">

          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold text-accent-yellow border border-accent-yellow/20 bg-accent-yellow/5 mb-8 tracking-[0.2em] uppercase">
            <Zap className="h-3 w-3 animate-pulse" />
            THE DEFENCE LAYER
          </div>

          {/* ✅ FIXED TAGLINE — Attacked.ai specific */}
          <h1 className="text-5xl font-bold tracking-tight text-text-primary sm:text-7xl leading-[1.1] mb-6">
            The intelligence layer <br />
            <span className="italic text-accent-yellow">
              between breach and response
            </span>
          </h1>

          {/* Subtext */}
          <p className="text-base sm:text-lg leading-8 text-text-secondary mb-10 max-w-2xl">
            When an incident hits, Attacked.ai surfaces the exact vendors whose
            products address the controls that failed — automatically, at the
            moment it happens. Evidence-based. Not sponsored.
          </p>

          {/* CTA Row */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
            <Link
              to="/marketplace"
              className="inline-flex items-center gap-2 rounded-md bg-accent-yellow px-6 py-3 text-sm font-bold text-black hover:bg-accent-yellow-hover transition-all shadow-lg shadow-accent-yellow/10"
            >
              Explore the Marketplace
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/claim/demo-invite"
              className="inline-flex items-center gap-2 rounded-md border border-bg-border hover:border-text-muted bg-transparent px-6 py-3 text-sm font-bold text-text-primary transition-all"
            >
              Claim Your Profile
            </Link>
          </div>
        </div>

        {/* ✅ FIXED STATS BAR — full width strip, NOT inside max-w-3xl */}
        <div className="w-full max-w-4xl mx-auto border border-bg-border rounded-lg bg-bg-surface/50 backdrop-blur-sm py-8 px-8 mb-24">
          {isLoading ? (
            <div className="flex justify-center items-center gap-2 text-text-secondary text-xs">
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-accent-yellow border-t-transparent" />
              Aggregating live intelligence...
            </div>
          ) : isError ? (
            <div className="flex justify-center items-center gap-2 text-xs text-status-red">
              <AlertTriangle className="h-3 w-3" />
              Failed to fetch live telemetry. Rendering cached indexes.
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {[
                { value: vendorCount, label: 'Vendors Mapped' },
                { value: productCount, label: 'Products Tracked' },
                { value: viVendorCount, label: 'Tasks Indexed' },
                { value: totalTam, label: 'Total TAM', yellow: true },
              ].map(({ value, label, yellow }) => (
                <div key={label}>
                  <div className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${yellow ? 'text-accent-yellow' : 'text-text-primary'}`}>
                    {value}
                  </div>
                  <div className="text-[10px] font-bold text-text-secondary uppercase tracking-[0.1em] mt-1">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Feature Cards */}
        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <Shield className="h-5 w-5 text-accent-yellow" />,
                title: 'Earned, Not Bought',
                body: 'Vendors surface because our system determined they are genuinely relevant to what just happened — not because they paid for placement.',
              },
              {
                icon: <CheckCircle2 className="h-5 w-5 text-accent-yellow" />,
                title: 'GUARD Control Mapping',
                body: 'Every product is indexed against 13 GUARD risk categories and mapped to the specific adaptive controls implicated in each live incident.',
              },
              {
                icon: <Award className="h-5 w-5 text-accent-yellow" />,
                title: 'Defence Rating™',
                body: 'A computed, evidence-tiered score — E1 audits through E5 claims — that tells buyers exactly how strong a product\'s defensive capability is.',
              },
            ].map(({ icon, title, body }) => (
              <div key={title} className="border border-bg-border bg-bg-surface p-6 rounded-lg">
                <div className="h-10 w-10 rounded-md bg-accent-yellow/10 flex items-center justify-center mb-4">
                  {icon}
                </div>
                <h3 className="font-bold text-sm text-text-primary mb-2 uppercase tracking-wide">
                  {title}
                </h3>
                <p className="text-text-secondary text-xs leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
