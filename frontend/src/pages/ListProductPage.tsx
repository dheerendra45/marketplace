import { useState } from 'react';
import { Shield, Check, Info } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ListProductPage() {
  const [submitted, setSubmitted] = useState(false);
  const [companyName, setCompanyName] = useState('');
  const [productName, setProductName] = useState('');
  const [website, setWebsite] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (companyName && productName && website && email) {
      setSubmitted(true);
    }
  };

  return (
    <div className="mx-auto max-w-lg px-6 py-16">
      {submitted ? (
        <div className="border border-bg-border bg-bg-surface p-8 rounded-lg text-center space-y-6 animate-fade-in">
          <div className="h-12 w-12 rounded-full bg-status-green/15 flex items-center justify-center mx-auto mb-2">
            <Check className="h-6 w-6 text-status-green" />
          </div>
          <h2 className="text-xl font-bold text-text-primary uppercase tracking-wide">
            Application Received
          </h2>
          <p className="text-text-secondary text-xs leading-relaxed max-w-sm mx-auto">
            Your listing request has been submitted to the Attacked.ai Defence Layer verification queue. We will review all submissions within 48 hours.
          </p>
          <Link
            to="/marketplace"
            className="w-full inline-flex justify-center items-center rounded bg-accent-yellow hover:bg-accent-yellow-hover text-black font-bold text-xs py-3 transition-colors"
          >
            Explore Marketplace
          </Link>
        </div>
      ) : (
        <div className="border border-bg-border bg-bg-surface p-6 sm:p-8 rounded-lg animate-fade-in space-y-6 shadow-xl">
          <div className="text-center">
            <Shield className="h-10 w-10 text-accent-yellow mx-auto mb-4" />
            <h1 className="text-xl font-bold text-text-primary uppercase tracking-wide">
              List Your Product
            </h1>
            <p className="text-text-secondary text-xs mt-1">
              Apply to place your security intelligence or automation solution.
            </p>
          </div>

          {/* Info Banner */}
          <div className="bg-bg-elevated border-l-2 border-accent-yellow p-4 rounded text-xs text-text-secondary flex gap-3">
            <Info className="h-4 w-4 text-accent-yellow shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>Phase 1 prioritizes invited profiles.</strong> Custom reviews for open registrations take up to 48 hours. Evidence checklists apply.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-[10px] font-bold text-text-secondary uppercase mb-1.5">
                Company Name
              </label>
              <input
                type="text"
                required
                className="w-full rounded border border-bg-border bg-bg-elevated text-xs text-text-primary p-3 focus:outline-none focus:border-accent-yellow transition-colors"
                placeholder="e.g. Sentinel Corp"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-text-secondary uppercase mb-1.5">
                Product Name
              </label>
              <input
                type="text"
                required
                className="w-full rounded border border-bg-border bg-bg-elevated text-xs text-text-primary p-3 focus:outline-none focus:border-accent-yellow transition-colors"
                placeholder="e.g. Threat Shield"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-text-secondary uppercase mb-1.5">
                Company Website URL
              </label>
              <input
                type="url"
                required
                className="w-full rounded border border-bg-border bg-bg-elevated text-xs text-text-primary p-3 focus:outline-none focus:border-accent-yellow transition-colors"
                placeholder="https://..."
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-text-secondary uppercase mb-1.5">
                Corporate Email Address
              </label>
              <input
                type="email"
                required
                className="w-full rounded border border-bg-border bg-bg-elevated text-xs text-text-primary p-3 focus:outline-none focus:border-accent-yellow transition-colors"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-accent-yellow hover:bg-accent-yellow-hover text-black font-bold text-xs py-3.5 rounded transition-all shadow-lg"
            >
              Request Access / Submit Listing
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
