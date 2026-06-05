import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProduct } from '../hooks/useData';
import { VerifiedBadge, ErrorState } from '../components/ui';
import { Shield, ArrowRight, Check, Upload, AlertTriangle, Plus, Trash } from 'lucide-react';

export default function ClaimPage() {
  const { slug } = useParams<{ slug: string }>();
  const product_id = Number(slug) || 1;
  const { data: product, isLoading, isError, refetch } = useProduct(product_id);

  const [step, setStep] = useState(1);

  // Form states
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);

  const [companyName, setCompanyName] = useState('');
  const [website, setWebsite] = useState('');
  const [hq, setHq] = useState('');
  const [founded, setFounded] = useState('');

  const [shape, setShape] = useState('vertical');
  const [description, setDescription] = useState('');

  // Evidence states
  const [evidenceList, setEvidenceList] = useState<any[]>([
    { id: '1', tier: 'E4', desc: 'Internal security guidelines alignment self-attestation', verified: true },
  ]);

  const [newEvidenceTier, setNewEvidenceTier] = useState('E3');
  const [newEvidenceDesc, setNewEvidenceDesc] = useState('');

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
        <ErrorState message="Could not find invitation details matching this token/product id." onRetry={refetch} />
      </div>
    );
  }

  // Set initial form states from product if loaded
  if (product && !companyName) {
    setCompanyName(product.vendor_name);
    setWebsite(product.product_url);
    setHq(product.headquarters);
    setFounded('2015');
    setDescription(product.description);
  }

  // Email validator
  const handleEmailNext = () => {
    if (!email) {
      setEmailError('Email is required.');
      return;
    }
    const blocks = ['gmail.com', 'outlook.com', 'yahoo.com', 'hotmail.com'];
    const domain = email.split('@')[1];
    if (blocks.includes(domain?.toLowerCase())) {
      setEmailError('Please use a corporate email address (free provider addresses blocklisted).');
      return;
    }
    if (!termsAccepted) {
      setEmailError('You must accept the terms of service.');
      return;
    }
    setEmailError('');
    setStep(3);
  };

  const handleAddEvidence = () => {
    if (!newEvidenceDesc) return;
    setEvidenceList([
      ...evidenceList,
      {
        id: String(Date.now()),
        tier: newEvidenceTier,
        desc: newEvidenceDesc,
        verified: false,
      },
    ]);
    setNewEvidenceDesc('');
  };

  const handleRemoveEvidence = (id: string) => {
    setEvidenceList(evidenceList.filter((e) => e.id !== id));
  };

  // Live score computation based on evidence weight list
  const TIER_WEIGHTS: Record<string, number> = { E1: 1.0, E2: 0.85, E3: 0.7, E4: 0.5, E5: 0.2 };
  const calcScore = () => {
    if (evidenceList.length === 0) return 30;
    const total = evidenceList.reduce((acc, curr) => acc + (TIER_WEIGHTS[curr.tier] || 0.2), 0);
    return Math.min(Math.round(40 + total * 20), 100);
  };

  const computedScore = calcScore();

  return (
    <div className="mx-auto max-w-xl px-6 py-16">
      {/* Step Progress Tracker */}
      <div className="mb-10 text-center">
        <div className="flex justify-between items-center text-[10px] font-bold text-text-secondary tracking-widest uppercase mb-4">
          <span>STEP {step} OF 8</span>
          <span className="text-accent-yellow">ONBOARDING WIZARD</span>
        </div>
        <div className="w-full bg-bg-border h-1.5 rounded-full overflow-hidden">
          <div
            className="bg-accent-yellow h-1.5 rounded-full transition-all duration-300"
            style={{ width: `${(step / 8) * 100}%` }}
          />
        </div>
      </div>

      {/* STEP 1: Invite Landing */}
      {step === 1 && (
        <div className="border border-bg-border bg-bg-surface p-6 rounded-lg animate-fade-in space-y-6">
          <div className="text-center">
            <Shield className="h-10 w-10 text-accent-yellow mx-auto mb-4" />
            <h2 className="text-lg font-bold text-text-primary uppercase tracking-wide">
              Invitation Matched
            </h2>
            <p className="text-text-secondary text-xs mt-1">
              Your software profile was automatically matched to relevant threat intelligence templates.
            </p>
          </div>

          <div className="border border-bg-border bg-bg-elevated p-4 rounded text-xs space-y-2">
            <div className="font-bold text-text-primary">MATCH DATA BASICS:</div>
            <div><span className="text-text-secondary">Proposed Vendor:</span> {product.vendor_name}</div>
            <div><span className="text-text-secondary">Indexed product:</span> {product.product_name}</div>
            <div><span className="text-text-secondary">Matching criteria:</span> {product.controls.length || 3} verified categories</div>
          </div>

          <button
            onClick={() => setStep(2)}
            className="w-full inline-flex justify-center items-center gap-2 rounded bg-accent-yellow text-black font-bold text-xs py-3 hover:bg-accent-yellow-hover transition-colors"
          >
            Claim profile & verify identities <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* STEP 2: Claim & Verify Identity */}
      {step === 2 && (
        <div className="border border-bg-border bg-bg-surface p-6 rounded-lg animate-fade-in space-y-6">
          <h2 className="text-lg font-bold text-text-primary uppercase tracking-wide text-center">
            Verify Corporate Domain
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-text-secondary uppercase mb-2">
                Work Email Address
              </label>
              <input
                type="email"
                className="w-full rounded border border-bg-border bg-bg-elevated text-xs text-text-primary p-3 focus:outline-none focus:border-accent-yellow"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {emailError && (
              <p className="text-status-red text-[11px] flex items-center gap-1">
                <AlertTriangle className="h-3.5 w-3.5" /> {emailError}
              </p>
            )}

            <label className="flex items-start gap-2.5 text-xs text-text-secondary leading-relaxed cursor-pointer select-none">
              <input
                type="checkbox"
                className="mt-1 rounded accent-accent-yellow"
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
              />
              <span>I represent this organization and accept all Attacked.ai Defence terms.</span>
            </label>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => setStep(1)}
              className="flex-1 border border-bg-border hover:border-text-muted text-xs font-bold py-3 text-text-primary rounded transition-all"
            >
              Back
            </button>
            <button
              onClick={handleEmailNext}
              className="flex-1 bg-accent-yellow hover:bg-accent-yellow-hover text-black font-bold text-xs py-3 rounded transition-all"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Confirm Company (Baseline) */}
      {step === 3 && (
        <div className="border border-bg-border bg-bg-surface p-6 rounded-lg animate-fade-in space-y-6">
          <h2 className="text-lg font-bold text-text-primary uppercase tracking-wide text-center">
            Verify Corporate Baseline
          </h2>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block text-[10px] font-bold text-text-secondary uppercase mb-1">
                Legal Company Name
              </label>
              <input
                type="text"
                className="w-full rounded border border-bg-border bg-bg-elevated text-xs text-text-primary p-3 focus:outline-none focus:border-accent-yellow"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-text-secondary uppercase mb-1">
                Website
              </label>
              <input
                type="text"
                className="w-full rounded border border-bg-border bg-bg-elevated text-xs text-text-primary p-3 focus:outline-none focus:border-accent-yellow"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-text-secondary uppercase mb-1">
                Headquarters
              </label>
              <input
                type="text"
                className="w-full rounded border border-bg-border bg-bg-elevated text-xs text-text-primary p-3 focus:outline-none focus:border-accent-yellow"
                value={hq}
                onChange={(e) => setHq(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-text-secondary uppercase mb-1">
                Founded Year
              </label>
              <input
                type="text"
                className="w-full rounded border border-bg-border bg-bg-elevated text-xs text-text-primary p-3 focus:outline-none focus:border-accent-yellow"
                value={founded}
                onChange={(e) => setFounded(e.target.value)}
              />
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => setStep(2)}
              className="flex-1 border border-bg-border hover:border-text-muted text-xs font-bold py-3 text-text-primary rounded transition-all"
            >
              Back
            </button>
            <button
              onClick={() => setStep(4)}
              className="flex-1 bg-accent-yellow hover:bg-accent-yellow-hover text-black font-bold text-xs py-3 rounded transition-all"
            >
              Confirm & Next
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: Confirm Product Coverage */}
      {step === 4 && (
        <div className="border border-bg-border bg-bg-surface p-6 rounded-lg animate-fade-in space-y-6">
          <h2 className="text-lg font-bold text-text-primary uppercase tracking-wide text-center">
            Confirm Product shape & Mappings
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-text-secondary uppercase mb-2">
                Product Category Shape
              </label>
              <select
                className="w-full rounded border border-bg-border bg-bg-elevated text-xs text-text-primary p-3 focus:outline-none focus:border-accent-yellow"
                value={shape}
                onChange={(e) => setShape(e.target.value)}
              >
                <option value="horizontal">Horizontal Automation</option>
                <option value="vertical">Vertical Specialist</option>
                <option value="advisory">Cyber Security Advisory</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-text-secondary uppercase mb-2">
                Capabilities Description
              </label>
              <textarea
                rows={4}
                className="w-full rounded border border-bg-border bg-bg-elevated text-xs text-text-primary p-3 focus:outline-none focus:border-accent-yellow"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => setStep(3)}
              className="flex-1 border border-bg-border hover:border-text-muted text-xs font-bold py-3 text-text-primary rounded transition-all"
            >
              Back
            </button>
            <button
              onClick={() => setStep(5)}
              className="flex-1 bg-accent-yellow hover:bg-accent-yellow-hover text-black font-bold text-xs py-3 rounded transition-all"
            >
              Save & Next
            </button>
          </div>
        </div>
      )}

      {/* STEP 5: Product Media */}
      {step === 5 && (
        <div className="border border-bg-border bg-bg-surface p-6 rounded-lg animate-fade-in space-y-6">
          <h2 className="text-lg font-bold text-text-primary uppercase tracking-wide text-center">
            Upload Walkthrough video
          </h2>

          <div className="aspect-video border-2 border-dashed border-bg-border rounded flex flex-col items-center justify-center p-6 text-center text-xs text-text-secondary hover:border-text-muted transition-colors cursor-pointer">
            <Upload className="h-8 w-8 text-accent-yellow mb-3" />
            <span className="font-bold text-text-primary mb-1">Upload Demo Video (.mp4 / Youtube URL)</span>
            <span>Files up to 100MB supported</span>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => setStep(4)}
              className="flex-1 border border-bg-border hover:border-text-muted text-xs font-bold py-3 text-text-primary rounded transition-all"
            >
              Back
            </button>
            <button
              onClick={() => setStep(6)}
              className="flex-1 bg-accent-yellow hover:bg-accent-yellow-hover text-black font-bold text-xs py-3 rounded transition-all"
            >
              Skip / Next
            </button>
          </div>
        </div>
      )}

      {/* STEP 6: Evidence & defence scoring */}
      {step === 6 && (
        <div className="border border-bg-border bg-bg-surface p-6 rounded-lg animate-fade-in space-y-6">
          <h2 className="text-lg font-bold text-text-primary uppercase tracking-wide text-center">
            Upload Verified Evidence
          </h2>

          {/* Score projection */}
          <div className="border border-bg-border bg-bg-elevated p-4 rounded text-center">
            <div className="text-[10px] font-bold text-text-secondary uppercase tracking-wider mb-1">
              Projected Defence Rating
            </div>
            <div className="text-3xl font-extrabold text-accent-yellow mb-1">{computedScore}/100</div>
            <span className="text-[10px] text-text-muted uppercase font-bold">
              Rubric computed alignment
            </span>
          </div>

          {/* Current Evidence List */}
          <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
            {evidenceList.map((ev) => (
              <div key={ev.id} className="flex justify-between items-center border border-bg-border bg-bg-primary p-3 rounded text-[11px]">
                <div className="flex items-center gap-2">
                  <span className="bg-bg-border text-accent-yellow px-1.5 py-0.5 rounded font-mono font-bold text-[9px]">
                    {ev.tier}
                  </span>
                  <span className="text-text-secondary truncate max-w-[200px]">{ev.desc}</span>
                </div>
                <button
                  onClick={() => handleRemoveEvidence(ev.id)}
                  className="text-status-red hover:text-red-300"
                >
                  <Trash className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>

          {/* Add Evidence panel */}
          <div className="border-t border-bg-border pt-4 space-y-3">
            <div className="flex gap-2">
              <select
                className="rounded border border-bg-border bg-bg-elevated text-xs text-text-primary p-2 focus:outline-none"
                value={newEvidenceTier}
                onChange={(e) => setNewEvidenceTier(e.target.value)}
              >
                <option value="E1">E1 - Red-Team Audit</option>
                <option value="E2">E2 - Customer Deployment</option>
                <option value="E3">E3 - Analyst Recognition</option>
                <option value="E4">E4 - Self-attestation</option>
                <option value="E5">E5 - Marketing Claim</option>
              </select>
              <input
                type="text"
                className="flex-1 rounded border border-bg-border bg-bg-elevated text-xs text-text-primary p-2 focus:outline-none focus:border-accent-yellow"
                placeholder="Evidence description / document name..."
                value={newEvidenceDesc}
                onChange={(e) => setNewEvidenceDesc(e.target.value)}
              />
              <button
                onClick={handleAddEvidence}
                className="bg-bg-border border border-bg-border hover:bg-accent-yellow hover:text-black hover:border-accent-yellow px-3 rounded flex items-center justify-center transition-colors"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => setStep(5)}
              className="flex-1 border border-bg-border hover:border-text-muted text-xs font-bold py-3 text-text-primary rounded transition-all"
            >
              Back
            </button>
            <button
              onClick={() => setStep(7)}
              className="flex-1 bg-accent-yellow hover:bg-accent-yellow-hover text-black font-bold text-xs py-3 rounded transition-all"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* STEP 7: Add More Products */}
      {step === 7 && (
        <div className="border border-bg-border bg-bg-surface p-6 rounded-lg animate-fade-in space-y-6">
          <h2 className="text-lg font-bold text-text-primary uppercase tracking-wide text-center">
            Onboard additional solutions
          </h2>

          <p className="text-text-secondary text-xs text-center leading-relaxed">
            Would you like to register other products under {product.vendor_name}'s corporate portfolio? You can list them now.
          </p>

          <div className="flex flex-col gap-3">
            <button
              onClick={() => setStep(4)}
              className="w-full inline-flex justify-center items-center gap-2 border border-dashed border-bg-border hover:border-text-muted text-xs font-bold py-4 text-text-primary rounded transition-all"
            >
              <Plus className="h-4 w-4" /> Add Another Product
            </button>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => setStep(6)}
              className="flex-1 border border-bg-border hover:border-text-muted text-xs font-bold py-3 text-text-primary rounded transition-all"
            >
              Back
            </button>
            <button
              onClick={() => setStep(8)}
              className="flex-1 bg-accent-yellow hover:bg-accent-yellow-hover text-black font-bold text-xs py-3 rounded transition-all"
            >
              Finalise
            </button>
          </div>
        </div>
      )}

      {/* STEP 8: Done */}
      {step === 8 && (
        <div className="border border-bg-border bg-bg-surface p-6 rounded-lg animate-fade-in text-center space-y-6">
          <div className="h-12 w-12 rounded-full bg-status-green/15 flex items-center justify-center mx-auto mb-4">
            <Check className="h-6 w-6 text-status-green" />
          </div>

          <h2 className="text-lg font-bold text-text-primary uppercase tracking-wide">
            Onboarding Completed
          </h2>
          <p className="text-text-secondary text-xs max-w-sm mx-auto leading-relaxed">
            Thank you! Your profile modifications have been submitted to verification reviewers. We will update your surface status metrics.
          </p>

          <div className="border border-bg-border bg-bg-elevated p-4 rounded text-xs text-left divide-y divide-bg-border">
            <div className="flex justify-between pb-2">
              <span className="text-text-secondary">Vendor Status</span>
              <span className="text-status-green font-bold flex items-center gap-1">
                Verified <VerifiedBadge />
              </span>
            </div>
            <div className="flex justify-between pt-2">
              <span className="text-text-secondary">Surface Status</span>
              <span className="text-accent-yellow font-bold">Surfacing ●</span>
            </div>
          </div>

          <Link
            to="/marketplace"
            className="w-full inline-flex justify-center items-center rounded bg-accent-yellow hover:bg-accent-yellow-hover text-black font-bold text-xs py-3 transition-colors"
          >
            Back to Marketplace
          </Link>
        </div>
      )}
    </div>
  );
}
