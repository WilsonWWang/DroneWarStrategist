import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-border-subtle" style={{ background: 'rgba(8,8,16,0.95)' }}>
      <div style={{ maxWidth: 1200, marginLeft: 'auto', marginRight: 'auto', paddingLeft: 'clamp(24px, 4vw, 64px)', paddingRight: 'clamp(24px, 4vw, 64px)', paddingTop: 80, paddingBottom: 80 }}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-14 lg:gap-16 mb-16 md:mb-20">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7">
                <circle cx="16" cy="16" r="4" fill="#4a90f5" />
                <rect x="4" y="14" width="24" height="4" rx="2" fill="#4a90f5" opacity="0.7" />
                <rect x="14" y="4" width="4" height="24" rx="2" fill="#4a90f5" opacity="0.7" />
                <circle cx="6" cy="6" r="3" fill="#4a90f5" opacity="0.4" />
                <circle cx="26" cy="6" r="3" fill="#4a90f5" opacity="0.4" />
                <circle cx="6" cy="26" r="3" fill="#4a90f5" opacity="0.4" />
                <circle cx="26" cy="26" r="3" fill="#4a90f5" opacity="0.4" />
              </svg>
              <div>
                <p className="text-base font-extrabold text-text-primary">DRONEWAR</p>
                <p className="text-[11px] font-mono tracking-widest text-accent-blue font-semibold uppercase">Strategist</p>
              </div>
            </div>
            <p className="text-sm text-zinc-400 leading-[1.75] max-w-sm">
              Open-source intelligence on drone warfare: public official releases, think-tank and OSINT research, and corroborated signal from open social platforms—including X and Reddit—for a fuller view of each battle.
            </p>
            <div className="mt-4">
              <span className="text-[9px] font-mono uppercase tracking-widest text-text-tertiary border border-border-subtle rounded-full px-3 py-1">
                All content unclassified
              </span>
            </div>
          </div>

          {/* Platform */}
          <div>
            <h3 className="tac-label mb-6 opacity-100">Platform</h3>
            <div className="flex flex-col gap-3.5">
              <Link to="/map" className="text-base font-medium text-text-secondary hover:text-accent-blue transition-colors py-0.5">Theater Map</Link>
              <Link to="/drones" className="text-base font-medium text-text-secondary hover:text-accent-blue transition-colors py-0.5">Drone Database</Link>
              <Link to="/operations" className="text-base font-medium text-text-secondary hover:text-accent-blue transition-colors py-0.5">Operations Library</Link>
            </div>
          </div>

          {/* Analysis */}
          <div>
            <h3 className="tac-label mb-6 opacity-100">Analysis</h3>
            <div className="flex flex-col gap-3.5">
              <Link to="/analysis" className="text-base font-medium text-text-secondary hover:text-accent-blue transition-colors py-0.5">Cost Analysis</Link>
              <Link to="/analysis" className="text-base font-medium text-text-secondary hover:text-accent-blue transition-colors py-0.5">Strategic Lessons</Link>
              <Link to="/analysis" className="text-base font-medium text-text-secondary hover:text-accent-blue transition-colors py-0.5">Effectiveness Matrix</Link>
            </div>
          </div>

          {/* About */}
          <div>
            <h3 className="tac-label mb-6 opacity-100">About</h3>
            <div className="flex flex-col gap-3.5">
              <Link to="/about" className="text-base font-medium text-text-secondary hover:text-accent-blue transition-colors py-0.5">Methodology</Link>
              <Link to="/about" className="text-base font-medium text-text-secondary hover:text-accent-blue transition-colors py-0.5">Sources & Credits</Link>
              <Link to="/about" className="text-base font-medium text-text-secondary hover:text-accent-blue transition-colors py-0.5">Disclaimer</Link>
            </div>
          </div>
        </div>

        <div className="pt-12 md:pt-14 border-t border-border-subtle flex flex-col md:flex-row md:items-start justify-between gap-8">
          <p className="text-sm text-zinc-500 max-w-2xl leading-[1.75]">
            Synthesis of OSINT: public official sources, institutional research, and—where cross-checked—open social media (e.g. X, Reddit).
            No classified or controlled information. For educational and analytical purposes only.
          </p>
          <div className="flex items-center gap-4 shrink-0 md:pt-0.5">
            <p className="text-sm text-zinc-500 font-mono">
              © {new Date().getFullYear()} DroneWar Strategist
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
