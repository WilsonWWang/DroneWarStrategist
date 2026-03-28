import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Calendar, ChevronRight, Target } from 'lucide-react'
import AnimatedSection from '@/components/common/AnimatedSection.tsx'
import { operations } from '@/data/operations.ts'
import { conflicts } from '@/data/conflicts.ts'

const OUTCOME_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  decisive_victory: { label: 'Decisive Victory', color: '#10d98c', bg: 'rgba(16,217,140,0.10)' },
  tactical_success: { label: 'Tactical Success', color: '#4a90f5', bg: 'rgba(74,144,245,0.10)' },
  ongoing:          { label: 'Ongoing',          color: '#f5a623', bg: 'rgba(245,166,35,0.10)' },
  pyrrhic_victory:  { label: 'Pyrrhic Victory',  color: '#f54a4a', bg: 'rgba(245,74,74,0.10)' },
  stalemate:        { label: 'Stalemate',         color: '#9090b8', bg: 'rgba(144,144,184,0.10)' },
}

const CONFLICT_COLORS: Record<string, string> = {
  'russia-ukraine':        '#4a90f5',
  'nagorno-karabakh-2020': '#f5a623',
  'us-war-on-terror':      '#10d98c',
  'red-sea-2024':          '#f54a4a',
}

function formatCost(n: number) {
  if (n >= 1_000_000_000) return `$${(n / 1_000_000_000).toFixed(1)}B`
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(0)}M`
  if (n >= 1_000) return `$${(n / 1_000).toFixed(0)}K`
  return `$${n}`
}

type FilterId = 'all' | string

export default function OperationsPage() {
  const [activeConflict, setActiveConflict] = useState<FilterId>('all')

  const filterChips = useMemo(
    () => [
      { id: 'all' as const, label: 'All Conflicts', color: '#4a90f5' },
      ...conflicts.map(c => ({ id: c.id, label: c.name, color: CONFLICT_COLORS[c.id] ?? '#9090b8' })),
    ],
    [],
  )

  const filtered = useMemo(
    () => (activeConflict === 'all' ? operations : operations.filter(o => o.conflictId === activeConflict)),
    [activeConflict],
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
        {/* Header + filters: flex + explicit text-center so hero never reads as left-aligned */}
        <AnimatedSection className="w-full">
          <div
            className="mb-12 md:mb-16 flex w-full flex-col items-center text-center"
            style={{ textAlign: 'center' }}
          >
            <p className="tac-label tac-label--centered mb-5 md:mb-6">Combat Database</p>
            <h1 className="w-full max-w-4xl text-center text-4xl md:text-5xl lg:text-6xl font-bold mb-6 md:mb-7 tracking-tight text-text-primary leading-[1.12]">
              Operations Library
            </h1>
            <p className="w-full max-w-2xl text-center text-zinc-300 text-base sm:text-lg leading-[1.8] px-2 text-pretty">
              {operations.length} documented operations across {conflicts.length} conflicts — with strategic analysis, cost
              breakdowns, and tactical lessons.
            </p>
            <p className="w-full max-w-2xl text-center text-zinc-400 text-sm mt-6 leading-[1.8] px-2 text-pretty">
              Entries synthesize public official reporting, institutional OSINT, and corroborated open-web discussion (including
              platforms such as X and Reddit) where it strengthens the record.
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.08} className="w-full flex justify-center">
          <div className="mb-12 md:mb-14 flex w-full max-w-5xl flex-wrap justify-center gap-3 sm:gap-3.5">
            {filterChips.map(chip => {
              const isActive = activeConflict === chip.id
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => setActiveConflict(chip.id)}
                  className={
                    isActive
                      ? 'inline-flex items-center justify-center min-h-[48px] px-5 sm:px-6 py-2.5 rounded-full text-sm font-semibold text-white border-2 transition-all duration-200 shadow-[0_0_24px_rgba(74,144,245,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary focus-visible:ring-accent-cyan/70 hover:brightness-110'
                      : 'inline-flex items-center justify-center min-h-[48px] px-5 sm:px-6 py-2.5 rounded-full text-sm font-semibold text-zinc-400 bg-bg-tertiary/70 border-2 border-zinc-600/90 transition-all duration-200 hover:text-white hover:bg-accent-blue/22 hover:border-accent-blue hover:shadow-[0_0_22px_rgba(74,144,245,0.25)] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary focus-visible:ring-accent-blue/55'
                  }
                  style={
                    isActive
                      ? {
                          background: `${chip.color}e6`,
                          borderColor: `${chip.color}`,
                          boxShadow: `0 0 28px ${chip.color}55`,
                        }
                      : undefined
                  }
                >
                  {chip.label}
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
              {filtered.length} operation{filtered.length !== 1 ? 's' : ''} shown
            </p>
          </div>
        </AnimatedSection>

        {/* Operations grid — aligned with container edges */}
        <AnimatePresence mode="popLayout">
          <motion.div layout className="grid md:grid-cols-2 gap-7 md:gap-8 lg:gap-10 xl:gap-12">
            {filtered.map((op, i) => {
              const outcome = OUTCOME_CONFIG[op.outcome]
              const conflictColor = CONFLICT_COLORS[op.conflictId] ?? '#9090b8'
              return (
                <motion.div
                  key={op.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: i * 0.04 }}
                  className="min-w-0"
                >
                  <Link to={`/operations/${op.id}`} className="block h-full min-h-[320px] group outline-none focus-visible:ring-2 focus-visible:ring-accent-blue/70 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary rounded-2xl">
                    <div
                      className="glass-card h-full flex flex-col pt-8 px-7 pb-7 sm:px-8 sm:pb-8 hover-glow transition-all rounded-2xl border border-white/[0.07]"
                      style={{ borderTopColor: `${conflictColor}35` }}
                    >
                      <div
                        className="h-1 rounded-full w-full mb-6 shrink-0"
                        style={{ background: `linear-gradient(90deg, ${conflictColor} 0%, ${conflictColor}55 45%, transparent 100%)` }}
                      />

                      {/* Top: fixed rhythm — pill row + title; outcome top-right aligned to pill */}
                      <div className="flex items-start justify-between gap-4 mb-5 shrink-0">
                        <div className="min-w-0 flex-1 space-y-3 text-left">
                          <span
                            className="inline-block text-[11px] font-mono px-2.5 py-1 rounded-full uppercase tracking-wider leading-none"
                            style={{ background: `${conflictColor}20`, color: conflictColor, border: `1px solid ${conflictColor}38` }}
                          >
                            {op.conflictId.replace(/-/g, ' ')}
                          </span>
                          <h3 className="text-lg sm:text-xl font-bold leading-snug text-text-primary group-hover:text-accent-blue transition-colors">
                            {op.name}
                          </h3>
                        </div>
                        {outcome && (
                          <span
                            className="shrink-0 text-[10px] sm:text-[11px] font-mono uppercase tracking-wide px-2.5 py-1.5 rounded-full leading-tight text-center max-w-[9rem] sm:max-w-none"
                            style={{ background: outcome.bg, color: outcome.color, border: `1px solid ${outcome.color}35` }}
                          >
                            {outcome.label}
                          </span>
                        )}
                      </div>

                      <p className="text-sm sm:text-[15px] text-zinc-400 mb-6 line-clamp-3 leading-[1.75] min-h-[4.5rem] text-left">
                        {op.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-text-tertiary mb-6 text-left">
                        <span className="inline-flex items-center gap-2">
                          <Calendar className="w-4 h-4 shrink-0 opacity-80" aria-hidden />
                          <span className="font-mono tabular-nums">{op.dateStart.slice(0, 7)}</span>
                        </span>
                        <span className="inline-flex items-center gap-2 min-w-0">
                          <MapPin className="w-4 h-4 shrink-0 opacity-80" aria-hidden />
                          <span className="truncate">{op.location.name}</span>
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-3 sm:gap-3.5 mb-5 shrink-0">
                        {([
                          { k: 'attack', label: 'Attack', val: formatCost(op.analysis.costAnalysis.attackCostUsd), cls: 'text-accent-emerald' },
                          { k: 'defense', label: 'Defense', val: formatCost(op.analysis.costAnalysis.defenseCostUsd), cls: 'text-accent-red' },
                          { k: 'ratio', label: 'Ratio', val: op.analysis.costAnalysis.ratio, cls: 'text-text-primary' },
                        ] as const).map(cell => (
                          <div
                            key={cell.k}
                            className="bg-bg-tertiary/50 rounded-xl px-2 py-3 sm:py-3.5 text-center border border-white/[0.05]"
                          >
                            <p className="text-[9px] sm:text-[10px] text-text-tertiary uppercase tracking-wider mb-1.5 font-medium">
                              {cell.label}
                            </p>
                            <p className={`text-xs sm:text-sm font-mono font-bold tabular-nums leading-tight ${cell.cls}`}>
                              {cell.val}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center justify-between gap-3 pt-6 mt-auto border-t border-border-subtle text-left">
                        <div className="flex items-center gap-2 min-w-0">
                          <Target className="w-4 h-4 shrink-0 text-text-tertiary opacity-80" aria-hidden />
                          <span className="text-xs sm:text-sm text-text-tertiary truncate">
                            {op.dronesEmployed.length} drone type{op.dronesEmployed.length !== 1 ? 's' : ''}
                          </span>
                        </div>
                        <span className="text-xs sm:text-sm font-medium text-accent-blue inline-flex items-center gap-1 shrink-0 group-hover:gap-2 transition-all">
                          Full Analysis <ChevronRight className="w-4 h-4" aria-hidden />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
