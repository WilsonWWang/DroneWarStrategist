import { useMemo, useState } from 'react'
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

function DroneIcon({ color }: { color: string }) {
  return (
    <svg width="52" height="36" viewBox="0 0 80 56" fill="none" aria-hidden>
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

  const filtered = useMemo(
    () => (activeFilter === 'All' ? drones : drones.filter(d => d.type === activeFilter)),
    [activeFilter],
  )

  return (
    <div
      className="min-h-screen bg-bg-primary"
      style={{
        paddingTop: 'calc(64px + 1.75rem)',
        paddingBottom: '4.5rem',
        paddingLeft: 'max(1rem, env(safe-area-inset-left))',
        paddingRight: 'max(1rem, env(safe-area-inset-right))',
      }}
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="w-full">
          <div
            className="mb-14 md:mb-16 flex w-full flex-col items-center text-center"
            style={{ textAlign: 'center' }}
          >
            <p className="tac-label tac-label--centered mb-5 md:mb-6">Systems Intelligence</p>
            <h1 className="w-full max-w-4xl text-center text-4xl md:text-5xl lg:text-6xl font-bold mb-6 md:mb-7 tracking-tight text-text-primary leading-[1.12]">
              Drone Systems Database
            </h1>
            <p className="w-full max-w-2xl text-center text-zinc-300 text-base sm:text-lg leading-[1.8] px-2 text-pretty">
              Comprehensive specifications, combat records, and cost analysis for {drones.length} unmanned systems.
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.08} className="w-full flex justify-center">
          <div className="mb-12 md:mb-14 flex w-full max-w-5xl flex-wrap justify-center gap-3 sm:gap-3.5">
            {typeFilters.map(f => {
              const cfg = f.value !== 'All' ? TYPE_CONFIG[f.value] : null
              const isActive = activeFilter === f.value
              return (
                <button
                  key={f.value}
                  type="button"
                  onClick={() => setActiveFilter(f.value)}
                  className={
                    isActive
                      ? 'inline-flex items-center justify-center min-h-[48px] px-5 sm:px-6 py-2.5 rounded-full text-sm font-semibold border-2 transition-all duration-200 shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary hover:brightness-110'
                      : 'inline-flex items-center justify-center min-h-[48px] px-5 sm:px-6 py-2.5 rounded-full text-sm font-semibold text-zinc-400 bg-bg-tertiary/70 border-2 border-zinc-600/90 transition-all duration-200 hover:text-white hover:bg-accent-blue/22 hover:border-accent-blue hover:shadow-[0_0_22px_rgba(74,144,245,0.22)] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue/55 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary'
                  }
                  style={
                    isActive && cfg
                      ? {
                          background: cfg.bg,
                          color: cfg.text,
                          borderColor: cfg.border,
                          boxShadow: `0 0 24px ${cfg.text}40`,
                        }
                      : isActive
                        ? {
                            background: 'rgba(74,144,245,0.18)',
                            color: '#7bb8ff',
                            borderColor: 'rgba(74,144,245,0.55)',
                            boxShadow: '0 0 26px rgba(74,144,245,0.35)',
                          }
                        : undefined
                  }
                >
                  {f.label}
                </button>
              )
            })}
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.12} className="w-full">
          <div className="w-full border-b border-border-subtle pb-6 mb-10 md:mb-12">
            <p
              className="text-xs font-mono text-zinc-400 uppercase tracking-[0.18em] font-medium"
              style={{ textAlign: 'center' }}
            >
              Showing {filtered.length} system{filtered.length !== 1 ? 's' : ''}
            </p>
          </div>
        </AnimatedSection>

        <AnimatePresence mode="popLayout">
          <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7 md:gap-8 lg:gap-10 xl:gap-12">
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
                  className="min-w-0"
                >
                  <div className="glass-card pt-8 px-7 pb-7 sm:px-8 sm:pb-8 h-full hover-glow rounded-2xl border border-white/[0.06]" style={{ borderTopColor: `${cfg.text}30` }}>
                    <div className="h-1 rounded-full w-full mb-6" style={{ background: `linear-gradient(90deg, ${cfg.text} 0%, ${cfg.text}55 40%, transparent 100%)` }} />

                    <div className="flex items-start justify-between gap-3 mb-5">
                      <div className="min-w-0">
                        <span
                          className="inline-block text-[11px] font-mono px-2.5 py-1 rounded-full mb-2.5 uppercase tracking-wider"
                          style={{ background: cfg.bg, color: cfg.text, border: `1px solid ${cfg.border}` }}
                        >
                          {drone.type}
                        </span>
                        <h3 className="text-lg font-bold leading-snug text-text-primary">{drone.name}</h3>
                        <p className="text-xs text-text-secondary mt-1">
                          {flag} {drone.manufacturer}
                        </p>
                      </div>
                      <DroneIcon color={cfg.text} />
                    </div>

                    <div className="grid grid-cols-2 gap-3 mb-5">
                      <div className="bg-bg-tertiary/40 rounded-xl p-3">
                        <p className="text-[9px] text-text-tertiary uppercase tracking-wider mb-1">Range</p>
                        <p className="text-sm font-bold font-mono">
                          {drone.specs.rangeKm.toLocaleString()}
                          <span className="text-text-tertiary text-xs ml-0.5">km</span>
                        </p>
                        <SpecBar value={drone.specs.rangeKm} max={1850} color={cfg.text} />
                      </div>
                      <div className="bg-bg-tertiary/40 rounded-xl p-3">
                        <p className="text-[9px] text-text-tertiary uppercase tracking-wider mb-1">Speed</p>
                        <p className="text-sm font-bold font-mono">
                          {drone.specs.maxSpeedKmh}
                          <span className="text-text-tertiary text-xs ml-0.5">km/h</span>
                        </p>
                        <SpecBar value={drone.specs.maxSpeedKmh} max={480} color={cfg.text} />
                      </div>
                      <div className="bg-bg-tertiary/40 rounded-xl p-3">
                        <p className="text-[9px] text-text-tertiary uppercase tracking-wider mb-1">Endurance</p>
                        <p className="text-sm font-bold font-mono">
                          {drone.specs.enduranceHours}
                          <span className="text-text-tertiary text-xs ml-0.5">hr</span>
                        </p>
                        <SpecBar value={drone.specs.enduranceHours} max={40} color={cfg.text} />
                      </div>
                      <div className="bg-bg-tertiary/40 rounded-xl p-3">
                        <p className="text-[9px] text-text-tertiary uppercase tracking-wider mb-1">Unit Cost</p>
                        <p className="text-sm font-bold font-mono" style={{ color: cfg.text }}>
                          {formatCost(drone.costs.unitCostUsd)}
                        </p>
                        <SpecBar value={Math.log10(drone.costs.unitCostUsd)} max={Math.log10(32_000_000)} color={cfg.text} />
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-zinc-400 line-clamp-3 leading-[1.75]">{drone.description}</p>

                    {drone.specs.payloadKg > 0 && (
                      <div className="mt-5 pt-5 border-t border-border-subtle flex items-center gap-2">
                        <span className="text-[10px] text-text-tertiary uppercase tracking-wider">Payload</span>
                        <span className="font-mono text-xs" style={{ color: cfg.text }}>
                          {drone.specs.payloadKg} kg
                        </span>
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
