import { useState } from 'react'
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

export default function OperationsPage() {
  const [activeConflict, setActiveConflict] = useState('all')

  const filtered = activeConflict === 'all'
    ? operations
    : operations.filter(o => o.conflictId === activeConflict)

  return (
    <div style={{ paddingTop: 80, paddingBottom: 80, paddingLeft: 20, paddingRight: 20 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Header */}
        <AnimatedSection>
          <div className="text-center mb-14">
            <p className="tac-label mb-3">Combat Database</p>
            <h1 className="text-4xl md:text-6xl font-bold mb-5">Operations Library</h1>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              {operations.length} documented operations across {conflicts.length} conflicts — with strategic analysis, cost breakdowns, and tactical lessons.
            </p>
          </div>
        </AnimatedSection>

        {/* Conflict filters */}
        <AnimatedSection delay={0.1}>
          <div className="flex flex-wrap gap-2 justify-center mb-14">
            <button
              onClick={() => setActiveConflict('all')}
              className="px-5 py-2.5 rounded-full text-sm font-medium border transition-all"
              style={
                activeConflict === 'all'
                  ? { background: 'rgba(74,144,245,0.12)', color: '#4a90f5', borderColor: 'rgba(74,144,245,0.3)' }
                  : { background: 'transparent', color: '#5a5a80', borderColor: 'rgba(255,255,255,0.08)' }
              }
            >
              All Conflicts
            </button>
            {conflicts.map(c => {
              const color = CONFLICT_COLORS[c.id] ?? '#9090b8'
              const isActive = activeConflict === c.id
              return (
                <button
                  key={c.id}
                  onClick={() => setActiveConflict(c.id)}
                  className="px-5 py-2.5 rounded-full text-sm font-medium border transition-all"
                  style={
                    isActive
                      ? { background: `${color}18`, color, borderColor: `${color}40` }
                      : { background: 'transparent', color: '#5a5a80', borderColor: 'rgba(255,255,255,0.08)' }
                  }
                >
                  {c.name}
                </button>
              )
            })}
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.15}>
          <p className="text-xs font-mono text-text-tertiary uppercase tracking-widest mb-6">
            {filtered.length} operation{filtered.length !== 1 ? 's' : ''}
          </p>
        </AnimatedSection>

        {/* Operations grid */}
        <AnimatePresence mode="popLayout">
          <motion.div layout className="grid md:grid-cols-2 gap-5">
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
                  transition={{ duration: 0.35, delay: i * 0.05 }}
                >
                  <Link to={`/operations/${op.id}`} className="block h-full group">
                    <div
                      className="glass-card p-6 h-full hover-glow transition-all"
                      style={{ borderColor: `${conflictColor}20` }}
                    >
                      {/* Color strip */}
                      <div className="h-0.5 rounded-full -mx-6 -mt-6 mb-5" style={{ background: `linear-gradient(90deg, ${conflictColor}60, transparent)` }} />

                      {/* Top row */}
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <div className="flex-1 min-w-0">
                          <span
                            className="inline-block text-[10px] font-mono px-2 py-0.5 rounded-full mb-2 uppercase tracking-wider"
                            style={{ background: `${conflictColor}18`, color: conflictColor }}
                          >
                            {op.conflictId.replace(/-/g, ' ')}
                          </span>
                          <h3 className="text-xl font-bold leading-tight group-hover:text-accent-blue transition-colors">
                            {op.name}
                          </h3>
                        </div>
                        {outcome && (
                          <span
                            className="shrink-0 text-[10px] font-mono px-2.5 py-1 rounded-full"
                            style={{ background: outcome.bg, color: outcome.color, border: `1px solid ${outcome.color}30` }}
                          >
                            {outcome.label}
                          </span>
                        )}
                      </div>

                      <p className="text-sm text-text-secondary mb-5 line-clamp-2 leading-relaxed">{op.description}</p>

                      {/* Meta */}
                      <div className="flex items-center gap-4 text-xs text-text-tertiary mb-5">
                        <span className="flex items-center gap-1.5">
                          <Calendar className="w-3 h-3" />
                          {op.dateStart.slice(0, 7)}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <MapPin className="w-3 h-3" />
                          {op.location.name}
                        </span>
                      </div>

                      {/* Cost / drones */}
                      <div className="grid grid-cols-3 gap-3 mb-4">
                        <div className="bg-bg-tertiary/40 rounded-lg p-2.5 text-center">
                          <p className="text-[9px] text-text-tertiary uppercase mb-1">Attack</p>
                          <p className="text-xs font-mono font-bold text-accent-emerald">{formatCost(op.analysis.costAnalysis.attackCostUsd)}</p>
                        </div>
                        <div className="bg-bg-tertiary/40 rounded-lg p-2.5 text-center">
                          <p className="text-[9px] text-text-tertiary uppercase mb-1">Defense</p>
                          <p className="text-xs font-mono font-bold text-accent-red">{formatCost(op.analysis.costAnalysis.defenseCostUsd)}</p>
                        </div>
                        <div className="bg-bg-tertiary/40 rounded-lg p-2.5 text-center">
                          <p className="text-[9px] text-text-tertiary uppercase mb-1">Ratio</p>
                          <p className="text-xs font-mono font-bold">{op.analysis.costAnalysis.ratio}</p>
                        </div>
                      </div>

                      {/* Footer */}
                      <div className="flex items-center justify-between pt-4 border-t border-border-subtle">
                        <div className="flex items-center gap-1.5">
                          <Target className="w-3 h-3 text-text-tertiary" />
                          <span className="text-xs text-text-tertiary">{op.dronesEmployed.length} drone type{op.dronesEmployed.length !== 1 ? 's' : ''}</span>
                        </div>
                        <span className="text-xs text-accent-blue flex items-center gap-1 group-hover:gap-2 transition-all">
                          Full Analysis <ChevronRight className="w-3 h-3" />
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
