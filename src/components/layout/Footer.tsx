import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-border-subtle" style={{ background: 'rgba(8,8,16,0.95)' }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-14">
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
            <p className="text-sm text-text-secondary leading-relaxed max-w-xs">
              Open-source intelligence platform for understanding how unmanned systems are reshaping modern warfare.
            </p>
            <div className="mt-4">
              <span className="text-[9px] font-mono uppercase tracking-widest text-text-tertiary border border-border-subtle rounded-full px-3 py-1">
                All content unclassified
              </span>
            </div>
          </div>

          {/* Platform */}
          <div>
            <h3 className="tac-label mb-5 opacity-100">Platform</h3>
            <div className="flex flex-col gap-3">
              <Link to="/map" className="text-base font-medium text-text-secondary hover:text-accent-blue transition-colors py-0.5">Theater Map</Link>
              <Link to="/drones" className="text-base font-medium text-text-secondary hover:text-accent-blue transition-colors py-0.5">Drone Database</Link>
              <Link to="/operations" className="text-base font-medium text-text-secondary hover:text-accent-blue transition-colors py-0.5">Operations Library</Link>
            </div>
          </div>

          {/* Analysis */}
          <div>
            <h3 className="tac-label mb-5 opacity-100">Analysis</h3>
            <div className="flex flex-col gap-3">
              <Link to="/analysis" className="text-base font-medium text-text-secondary hover:text-accent-blue transition-colors py-0.5">Cost Analysis</Link>
              <Link to="/analysis" className="text-base font-medium text-text-secondary hover:text-accent-blue transition-colors py-0.5">Strategic Lessons</Link>
              <Link to="/analysis" className="text-base font-medium text-text-secondary hover:text-accent-blue transition-colors py-0.5">Effectiveness Matrix</Link>
            </div>
          </div>

          {/* About */}
          <div>
            <h3 className="tac-label mb-5 opacity-100">About</h3>
            <div className="flex flex-col gap-3">
              <Link to="/about" className="text-base font-medium text-text-secondary hover:text-accent-blue transition-colors py-0.5">Methodology</Link>
              <Link to="/about" className="text-base font-medium text-text-secondary hover:text-accent-blue transition-colors py-0.5">Sources & Credits</Link>
              <Link to="/about" className="text-base font-medium text-text-secondary hover:text-accent-blue transition-colors py-0.5">Disclaimer</Link>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border-subtle flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-text-tertiary max-w-lg leading-relaxed">
            All data sourced from open-source intelligence (OSINT). No classified or controlled information used.
            For educational and analytical purposes only.
          </p>
          <div className="flex items-center gap-4 shrink-0">
            <p className="text-sm text-text-tertiary font-mono">
              © {new Date().getFullYear()} DroneWar Strategist
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
