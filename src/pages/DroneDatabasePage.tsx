import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AnimatedSection from '@/components/common/AnimatedSection.tsx'
import { drones } from '@/data/drones.ts'
import type { DroneType } from '@/data/types/index.ts'

const typeFilters: Array<{ label: string; value: DroneType | 'All' }> = [
  { label: 'All Systems', value: 'All' },
  { label: 'UCAV', value: 'UCAV' },
  { label: 'Loitering', value: 'Loitering' },
  { label: 'FPV', value: 'FPV' },
  { label: 'Naval', value: 'Naval' },
  { label: 'ISR', value: 'ISR' },
]

const TYPE_CONFIG: Record<string, { bg: string; text: string; border: string }> = {
  UCAV:      { bg: 'rgba(74,144,245,0.10)',  text: '#4a90f5', border: 'rgba(74,144,245,0.25)' },
  Loitering: { bg: 'rgba(245,166,35,0.10)',  text: '#f5a623', border: 'rgba(245,166,35,0.25)' },
  FPV:       { bg: 'rgba(245,74,74,0.10)',   text: '#f54a4a', border: 'rgba(245,74,74,0.25)' },
  Naval:     { bg: 'rgba(6,200,232,0.10)',   text: '#06c8e8', border: 'rgba(6,200,232,0.25)' },
  ISR:       { bg: 'rgba(16,217,140,0.10)',  text: '#10d98c', border: 'rgba(16,217,140,0.25)' },
  Cargo:     { bg: 'rgba(155,89,245,0.10)',  text: '#9b59f5', border: 'rgba(155,89,245,0.25)' },
}

const COUNTRY_FLAGS: Record<string, string> = {
  Turkey: '🇹🇷',
  Iran: '🇮🇷',
  Russia: '🇷🇺',
  'United States': '🇺🇸',
  Israel: '🇮🇱',
  Ukraine: '🇺🇦',
  China: '🇨🇳',
  Yemen: '🇾🇪',
}

function formatCost(n: number) {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(n >= 10_000_000 ? 0 : 1)}M`
  if (n >= 1_000) return `$${(n / 1_000).toFixed(0)}K`
  return `$${n}`
}

function SpecBar({ value, max, color }: { value: number; max: number; color: string }) {
  const pct = Math.min(100, (value / max) * 100)
  return (
    <div className="h-1 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${pct}%` }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="h-full rounded-full"
        style={{ background: color }}
      />
    </div>
  )
}

// Drone silhouette
function DroneIcon({ color }: { color: string }) {
  return (
    <svg width="52" height="36" viewBox="0 0 80 56" fill="none">
      <ellipse cx="40" cy="28" rx="10" ry="8" fill={color} opacity="0.9" />
      <rect x="8" y="25" width="64" height="6" rx="3" fill={color} opacity="0.6" />
      <rect x="36" y="8" width="8" height="40" rx="4" fill={color} opacity="0.6" />
      <circle cx="10" cy="10" r="6" fill={color} opacity="0.4" />
      <circle cx="70" cy="10" r="6" fill={color} opacity="0.4" />
      <circle cx="10" cy="46" r="6" fill={color} opacity="0.4" />
      <circle cx="70" cy="46" r="6" fill={color} opacity="0.4" />
    </svg>
  )
}

export default function DroneDatabasePage() {
  const [activeFilter, setActiveFilter] = useState<DroneType | 'All'>('All')

  const filtered = activeFilter === 'All' ? drones : drones.filter(d => d.type === activeFilter)

  return (
    <div style={{ paddingTop: 80, paddingBottom: 80, paddingLeft: 20, paddingRight: 20 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Header */}
        <AnimatedSection>
          <div className="text-center mb-14">
            <p className="tac-label mb-3">Systems Intelligence</p>
            <h1 className="text-4xl md:text-6xl font-bold mb-5">Drone Systems Database</h1>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              Comprehensive specifications, combat records, and cost analysis for {drones.length} unmanned systems.
            </p>
          </div>
        </AnimatedSection>

        {/* Filter pills */}
        <AnimatedSection delay={0.1}>
          <div className="flex flex-wrap gap-2 justify-center mb-14">
            {typeFilters.map(f => {
              const cfg = TYPE_CONFIG[f.value]
              const isActive = activeFilter === f.value
              return (
                <button
                  key={f.value}
                  onClick={() => setActiveFilter(f.value)}
                  className="px-5 py-2.5 rounded-full text-sm font-medium transition-all border"
                  style={
                    isActive && cfg
                      ? { background: cfg.bg, color: cfg.text, borderColor: cfg.border }
                      : isActive
                      ? { background: 'rgba(74,144,245,0.12)', color: '#4a90f5', borderColor: 'rgba(74,144,245,0.3)' }
                      : { background: 'transparent', color: '#5a5a80', borderColor: 'rgba(255,255,255,0.08)' }
                  }
                >
                  {f.label}
                </button>
              )
            })}
          </div>
        </AnimatedSection>

        {/* Count */}
        <AnimatedSection delay={0.15}>
          <p className="text-xs font-mono text-text-tertiary uppercase tracking-widest mb-6">
            Showing {filtered.length} system{filtered.length !== 1 ? 's' : ''}
          </p>
        </AnimatedSection>

        {/* Grid */}
        <AnimatePresence mode="popLayout">
          <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((drone, i) => {
              const cfg = TYPE_CONFIG[drone.type] ?? { bg: 'rgba(255,255,255,0.06)', text: '#9090b8', border: 'rgba(255,255,255,0.1)' }
              const flag = COUNTRY_FLAGS[drone.countryOfOrigin] ?? '🌍'

              return (
                <motion.div
                  key={drone.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: i * 0.04 }}
                >
                  <div
                    className="glass-card p-6 h-full hover-glow"
                    style={{ borderColor: cfg.border }}
                  >
                    {/* Top accent bar */}
                    <div className="h-0.5 rounded-full -mx-6 -mt-6 mb-5" style={{ background: `linear-gradient(90deg, ${cfg.text}60, transparent)` }} />

                    {/* Header row */}
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <span
                          className="inline-block text-[10px] font-mono px-2 py-0.5 rounded-full mb-2"
                          style={{ background: cfg.bg, color: cfg.text, border: `1px solid ${cfg.border}` }}
                        >
                          {drone.type}
                        </span>
                        <h3 className="text-lg font-bold leading-tight">{drone.name}</h3>
                        <p className="text-xs text-text-tertiary mt-0.5">{flag} {drone.manufacturer}</p>
                      </div>
                      <DroneIcon color={cfg.text} />
                    </div>

                    {/* Specs grid */}
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="bg-bg-tertiary/40 rounded-xl p-3">
                        <p className="text-[9px] text-text-tertiary uppercase tracking-wider mb-1">Range</p>
                        <p className="text-sm font-bold font-mono">{drone.specs.rangeKm.toLocaleString()}<span className="text-text-tertiary text-xs ml-0.5">km</span></p>
                        <SpecBar value={drone.specs.rangeKm} max={1850} color={cfg.text} />
                      </div>
                      <div className="bg-bg-tertiary/40 rounded-xl p-3">
                        <p className="text-[9px] text-text-tertiary uppercase tracking-wider mb-1">Speed</p>
                        <p className="text-sm font-bold font-mono">{drone.specs.maxSpeedKmh}<span className="text-text-tertiary text-xs ml-0.5">km/h</span></p>
                        <SpecBar value={drone.specs.maxSpeedKmh} max={480} color={cfg.text} />
                      </div>
                      <div className="bg-bg-tertiary/40 rounded-xl p-3">
                        <p className="text-[9px] text-text-tertiary uppercase tracking-wider mb-1">Endurance</p>
                        <p className="text-sm font-bold font-mono">{drone.specs.enduranceHours}<span className="text-text-tertiary text-xs ml-0.5">hr</span></p>
                        <SpecBar value={drone.specs.enduranceHours} max={40} color={cfg.text} />
                      </div>
                      <div className="bg-bg-tertiary/40 rounded-xl p-3">
                        <p className="text-[9px] text-text-tertiary uppercase tracking-wider mb-1">Unit Cost</p>
                        <p className="text-sm font-bold font-mono" style={{ color: cfg.text }}>{formatCost(drone.costs.unitCostUsd)}</p>
                        <SpecBar value={Math.log10(drone.costs.unitCostUsd)} max={Math.log10(32_000_000)} color={cfg.text} />
                      </div>
                    </div>

                    <p className="text-xs text-text-secondary line-clamp-3 leading-relaxed">{drone.description}</p>

                    {/* Warhead payload if present */}
                    {drone.specs.payloadKg > 0 && (
                      <div className="mt-4 pt-3 border-t border-border-subtle flex items-center gap-2">
                        <span className="text-[10px] text-text-tertiary uppercase tracking-wider">Payload</span>
                        <span className="font-mono text-xs" style={{ color: cfg.text }}>{drone.specs.payloadKg} kg</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
