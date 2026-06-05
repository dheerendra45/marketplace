import { useState } from 'react';
import { ChevronDown, ChevronUp, Check, Shield } from 'lucide-react';

const PLANS = [
  {
    name: 'BRONZE',
    price: '£0',
    sub: 'Get discovered...',
    btnText: 'GET STARTED FREE',
    popular: false,
    features: [
      'Company profile & description',
      'Product listings',
      'Task mapping (O*NET governed)',
      'Automation Footprint™ positioning',
      'Basic analytics',
      'Name mention in case studies',
    ],
  },
  {
    name: 'SILVER',
    price: '£499',
    sub: 'Accelerate placement...',
    btnText: 'UPGRADE TO SILVER',
    popular: true,
    features: [
      'Everything in Bronze',
      'Featured vendor cards in articles',
      'Sidebar placement in case studies',
      'Demo request button',
      'Advanced analytics & conversion data',
      'Priority verification (24h)',
    ],
  },
  {
    name: 'GOLD',
    price: '£1,499',
    sub: 'Dominate intelligence matches...',
    btnText: 'GO GOLD',
    popular: false,
    features: [
      'Everything in Silver',
      'Hero banners in case studies',
      'Customer testimonial showcases',
      'CTA buttons throughout articles',
      'Customer invite programme (validate claims)',
      'WhiteSpace Intelligence access',
    ],
  },
];

const FAQS = [
  {
    q: 'Can I switch plans at any time?',
    a: 'Yes. You can upgrade, downgrade, or cancel your premium plan at any time directly through the dashboard with zero lock-in contracts.',
  },
  {
    q: 'What does the verification process involve?',
    a: 'Verification requires linking valid evidence domains, certificates, or independent reports matching your capability claims. Priority verification is processed within 24 hours.',
  },
  {
    q: 'What is the Automation Footprint™?',
    a: 'It is a visual representation displaying how versatile a software product is in handling multi-faceted categories versus specialized single-scenario tasks.',
  },
  {
    q: 'Is there a trial available for Silver or Gold?',
    a: 'We offer customized onboarding sessions and demo evaluations to demonstrate lead flows prior to committing to premium tiers.',
  },
];

export default function PricingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      {/* Hero */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-[10px] font-bold text-accent-yellow tracking-[0.2em] uppercase block mb-3">
          PRICING PLANS
        </span>
        <h1 className="text-4xl font-extrabold text-text-primary tracking-tight sm:text-5xl mb-6">
          Simple, transparent pricing
        </h1>
        <p className="text-text-secondary text-sm leading-relaxed">
          From free verified listings to full commercial presence. Choose the plan that matches your growth stage.
        </p>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 items-stretch">
        {PLANS.map((plan) => (
          <div
            key={plan.name}
            className={`relative rounded-lg border bg-bg-surface p-8 flex flex-col justify-between transition-all duration-300 ${
              plan.popular
                ? 'border-accent-yellow scale-105 shadow-xl shadow-accent-yellow/5'
                : 'border-bg-border hover:border-text-muted'
            }`}
          >
            {plan.popular && (
              <span className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-accent-yellow text-black font-bold text-[9px] px-3 py-1 rounded-full uppercase tracking-wider">
                MOST POPULAR
              </span>
            )}

            <div>
              <span className="text-xs font-bold text-text-secondary tracking-widest block mb-2">
                {plan.name}
              </span>
              <div className="flex items-baseline gap-1 mb-2">
                <span className="text-4xl font-extrabold text-text-primary">{plan.price}</span>
                <span className="text-text-secondary text-xs">/month</span>
              </div>
              <p className="text-text-secondary text-xs mb-6">{plan.sub}</p>

              <hr className="border-bg-border mb-6" />

              <ul className="space-y-3 mb-8">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-xs text-text-secondary leading-relaxed">
                    <Check className="h-4 w-4 text-accent-yellow shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              className={`w-full py-3 rounded text-xs font-bold transition-all ${
                plan.popular
                  ? 'bg-accent-yellow text-black hover:bg-accent-yellow-hover'
                  : 'bg-bg-elevated text-text-primary hover:bg-bg-border border border-bg-border'
              }`}
            >
              {plan.btnText}
            </button>
          </div>
        ))}
      </div>

      {/* Full Feature Comparison Table */}
      <div className="mb-20">
        <h2 className="text-lg font-bold text-text-primary uppercase tracking-wide mb-6 text-center">
          Compare Features
        </h2>
        <div className="overflow-x-auto border border-bg-border rounded-lg bg-bg-surface">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-bg-border bg-bg-elevated font-bold uppercase tracking-wider text-text-secondary">
                <th className="p-4">Feature</th>
                <th className="p-4 text-center">Bronze</th>
                <th className="p-4 text-center">Silver</th>
                <th className="p-4 text-center">Gold</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-bg-border text-text-secondary">
              <tr>
                <td className="p-4 font-medium text-text-primary">Profile Positioning</td>
                <td className="p-4 text-center">Standard</td>
                <td className="p-4 text-center">Featured</td>
                <td className="p-4 text-center">Hero placement</td>
              </tr>
              <tr>
                <td className="p-4 font-medium text-text-primary">O*NET Task Mappings</td>
                <td className="p-4 text-center"><Check className="h-4 w-4 text-accent-yellow mx-auto" /></td>
                <td className="p-4 text-center"><Check className="h-4 w-4 text-accent-yellow mx-auto" /></td>
                <td className="p-4 text-center"><Check className="h-4 w-4 text-accent-yellow mx-auto" /></td>
              </tr>
              <tr>
                <td className="p-4 font-medium text-text-primary">Testimonial Showcases</td>
                <td className="p-4 text-center">-</td>
                <td className="p-4 text-center"><Check className="h-4 w-4 text-accent-yellow mx-auto" /></td>
                <td className="p-4 text-center"><Check className="h-4 w-4 text-accent-yellow mx-auto" /></td>
              </tr>
              <tr>
                <td className="p-4 font-medium text-text-primary">WhiteSpace Intelligence Access</td>
                <td className="p-4 text-center">-</td>
                <td className="p-4 text-center">-</td>
                <td className="p-4 text-center"><Check className="h-4 w-4 text-accent-yellow mx-auto" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-3xl mx-auto mb-16">
        <h2 className="text-lg font-bold text-text-primary uppercase tracking-wide mb-8 text-center">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {FAQS.map((faq, idx) => (
            <div key={idx} className="border border-bg-border rounded bg-bg-surface overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full flex justify-between items-center p-4 text-left font-semibold text-xs text-text-primary hover:text-accent-yellow transition-colors"
              >
                <span>{faq.q}</span>
                {openFaq === idx ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>
              {openFaq === idx && (
                <div className="p-4 pt-0 border-t border-bg-border text-xs text-text-secondary leading-relaxed bg-bg-primary/25">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Footer CTA */}
      <div className="border border-bg-border bg-bg-surface p-8 sm:p-12 rounded-lg text-center max-w-4xl mx-auto">
        <Shield className="h-10 w-10 text-accent-yellow mx-auto mb-4" />
        <h2 className="text-xl sm:text-2xl font-bold text-text-primary mb-3">
          Ready to get discovered?
        </h2>
        <p className="text-text-secondary text-xs mb-6 max-w-md mx-auto">
          Onboard your solution under the Defence Layer marketplace to reach enterprises at critical decision periods.
        </p>
        <button className="rounded bg-accent-yellow px-6 py-3 text-xs font-bold text-black hover:bg-accent-yellow-hover transition-colors">
          REQUEST PROFILE CLAIM
        </button>
      </div>
    </div>
  );
}
