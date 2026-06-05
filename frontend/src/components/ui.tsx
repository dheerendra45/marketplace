import { Shield, CheckCircle, Circle, AlertCircle } from 'lucide-react';

// ── Tier Badge ────────────────────────────────────
const tierColors: Record<string, { bg: string; text: string }> = {
  gold: { bg: 'bg-[#F5C518]', text: 'text-black' },
  silver: { bg: 'bg-[#9CA3AF]', text: 'text-black' },
  bronze: { bg: 'bg-[#CD7F32]', text: 'text-white' },
};

export function TierBadge({ tier }: { tier: string }) {
  const colors = tierColors[tier?.toLowerCase()] || tierColors.bronze;
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${colors.bg} ${colors.text}`}>
      ▣ {tier}
    </span>
  );
}

// ── Verified Badge ────────────────────────────────
export function VerifiedBadge({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center ${className}`} title="Verified">
      <CheckCircle className="h-4 w-4 text-[#3B82F6]" />
    </span>
  );
}

// ── Trust Score ───────────────────────────────────
export function TrustScore({ score }: { score: number }) {
  const color = score >= 80 ? '#22C55E' : score >= 60 ? '#F59E0B' : '#EF4444';
  const circumference = 2 * Math.PI * 36;
  const dashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center w-16 h-16">
      <svg className="w-16 h-16 -rotate-90" viewBox="0 0 80 80">
        <circle cx="40" cy="40" r="36" fill="none" stroke="#2A2A2A" strokeWidth="4" />
        <circle
          cx="40" cy="40" r="36" fill="none"
          stroke={color} strokeWidth="4" strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashoffset}
          className="transition-all duration-700"
        />
      </svg>
      <span className="absolute text-xs font-bold" style={{ color }}>{score}</span>
    </div>
  );
}

// ── Guard Tag ─────────────────────────────────────
const guardColors: Record<string, string> = {
  STR: 'border-purple-500/50 text-purple-400',
  OPS: 'border-blue-500/50 text-blue-400',
  FIN: 'border-green-500/50 text-green-400',
  REG: 'border-amber-500/50 text-amber-400',
  CYB: 'border-red-500/50 text-red-400',
  REP: 'border-pink-500/50 text-pink-400',
  PHY: 'border-orange-500/50 text-orange-400',
  DAT: 'border-cyan-500/50 text-cyan-400',
  TPR: 'border-indigo-500/50 text-indigo-400',
  PPL: 'border-lime-500/50 text-lime-400',
  TEC: 'border-violet-500/50 text-violet-400',
  GEO: 'border-teal-500/50 text-teal-400',
  ENV: 'border-emerald-500/50 text-emerald-400',
};

export function GuardTag({ code, label }: { code: string; label?: string }) {
  const cls = guardColors[code] || 'border-gray-500/50 text-gray-400';
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border text-[10px] font-semibold uppercase tracking-wider ${cls}`} title={code}>
      {label || code}
    </span>
  );
}

// ── Fit Level Badge ───────────────────────────────
const fitColors: Record<string, string> = {
  full: 'bg-[#22C55E]/15 text-[#22C55E] border-[#22C55E]/30',
  partial: 'bg-[#F59E0B]/15 text-[#F59E0B] border-[#F59E0B]/30',
  weak: 'bg-[#EF4444]/15 text-[#EF4444] border-[#EF4444]/30',
};

export function FitLevelBadge({ level }: { level: string }) {
  const cls = fitColors[level] || fitColors.weak;
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded border text-[10px] font-semibold uppercase tracking-wider ${cls}`}>
      {level} fit
    </span>
  );
}

// ── Confidence Badge ──────────────────────────────
export function ConfidenceBadge({ confidence }: { confidence: string }) {
  const color = confidence === 'DOCUMENTED' ? 'text-[#22C55E]' : 'text-[#F59E0B]';
  return (
    <span className={`inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider ${color}`}>
      <Shield className="h-3 w-3" /> {confidence}
    </span>
  );
}

// ── Surface Status Badge ──────────────────────────
export function SurfaceStatus({ status }: { status: string }) {
  const map: Record<string, { icon: typeof Circle; color: string; label: string }> = {
    surfacing: { icon: Circle, color: 'text-[#22C55E]', label: 'SURFACING' },
    dormant: { icon: Circle, color: 'text-[#606060]', label: 'DORMANT' },
    ready: { icon: AlertCircle, color: 'text-[#F59E0B]', label: 'READY' },
  };
  const cfg = map[status] || map.dormant;
  const Icon = cfg.icon;
  return (
    <span className={`inline-flex items-center gap-1 text-[10px] font-semibold ${cfg.color}`}>
      <Icon className="h-3 w-3" /> {cfg.label}
    </span>
  );
}

// ── Loading Skeleton ──────────────────────────────
export function CardSkeleton() {
  return (
    <div className="rounded-lg border border-[#2A2A2A] bg-[#111111] p-5 space-y-3">
      <div className="skeleton h-40 w-full" />
      <div className="skeleton h-4 w-3/4" />
      <div className="skeleton h-3 w-1/2" />
      <div className="skeleton h-3 w-full" />
      <div className="skeleton h-3 w-2/3" />
      <div className="flex gap-2 pt-2">
        <div className="skeleton h-5 w-16" />
        <div className="skeleton h-5 w-16" />
      </div>
    </div>
  );
}

// ── Error State ───────────────────────────────────
export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="flex flex-col items-center gap-4 py-16 text-center">
      <div className="text-4xl">⚠</div>
      <p className="text-[#A0A0A0]">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="px-4 py-2 bg-[#F5C518] text-black font-bold rounded-md hover:bg-[#E6B800] transition-colors">
          Try again
        </button>
      )}
    </div>
  );
}

// ── Empty State ───────────────────────────────────
export function EmptyState({ message = 'No results found.' }: { message?: string }) {
  return <div className="py-16 text-center text-[#606060]">{message}</div>;
}
