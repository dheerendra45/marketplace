import { Outlet, NavLink, Link } from 'react-router-dom'
import { Shield, Zap } from 'lucide-react'

const navLinks = [
  { to: '/marketplace', label: 'MARKETPLACE' },
  { to: '/vendors', label: 'VENDORS' },
  { to: '/pricing', label: 'PRICING' },
]

export default function Layout() {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
      <nav className="sticky top-0 z-50 border-b border-bg-border bg-bg-primary/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
          {/* Left — Brand */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-yellow">
              <Shield className="h-5 w-5 text-black" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-bold tracking-wide text-text-primary group-hover:text-accent-yellow transition-colors">
                ATTACKED.AI
              </span>
              <span className="text-[10px] font-medium tracking-[0.15em] text-text-muted">
                DEFENCE LAYER
              </span>
            </div>
          </Link>

          {/* Center — Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `text-xs font-semibold tracking-wider transition-colors pb-1 border-b-2 ${
                    isActive
                      ? 'text-text-primary border-accent-yellow'
                      : 'text-text-secondary border-transparent hover:text-text-primary'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>

          {/* Right — CTAs */}
          <div className="flex items-center gap-3">
            <Link
              to="/marketplace"
              className="hidden lg:flex items-center gap-2 rounded-md border border-bg-border px-4 py-2 text-xs font-semibold text-text-secondary hover:text-text-primary hover:border-text-muted transition-all"
            >
              <Zap className="h-3.5 w-3.5" />
              SIMULATE AN INCIDENT
            </Link>
            <Link
              to="/list-your-product"
              className="rounded-md bg-accent-yellow px-5 py-2 text-xs font-bold text-black hover:bg-accent-yellow-hover transition-colors"
            >
              LIST YOUR PRODUCT
            </Link>
          </div>
        </div>
      </nav>

      <main>
        <Outlet />
      </main>

      <footer className="border-t border-bg-border bg-bg-primary py-12 mt-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Shield className="h-5 w-5 text-accent-yellow" />
                <span className="font-bold text-sm">ATTACKED.AI</span>
              </div>
              <p className="text-text-muted text-xs max-w-xs leading-relaxed">
                Evidence-based security intelligence. The Defence Layer surfaces verified vendors at the moment of impact.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-xs">
              <div>
                <h4 className="font-semibold text-text-secondary mb-3">PLATFORM</h4>
                <div className="flex flex-col gap-2 text-text-muted">
                  <Link to="/marketplace" className="hover:text-text-primary transition-colors">Marketplace</Link>
                  <Link to="/vendors" className="hover:text-text-primary transition-colors">Vendors</Link>
                  <Link to="/pricing" className="hover:text-text-primary transition-colors">Pricing</Link>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-text-secondary mb-3">VENDORS</h4>
                <div className="flex flex-col gap-2 text-text-muted">
                  <Link to="/list-your-product" className="hover:text-text-primary transition-colors">List Your Product</Link>
                  <Link to="/pricing" className="hover:text-text-primary transition-colors">Plans</Link>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-text-secondary mb-3">COMPANY</h4>
                <div className="flex flex-col gap-2 text-text-muted">
                  <span>About</span>
                  <span>Terms</span>
                  <span>Privacy</span>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-bg-border text-text-muted text-xs text-center">
            © 2026 Attacked.ai — The Defence Layer. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
