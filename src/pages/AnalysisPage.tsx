import { useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import type { TooltipPayload } from 'recharts'
import AnimatedSection from '@/components/common/AnimatedSection.tsx'
import GlassCard from '@/components/common/GlassCard.tsx'
import { costComparisons } from '@/data/analysis/costs.ts'
import { lessons } from '@/data/analysis/lessons.ts'

const tabs = ['Cost Analysis', 'Strategic Lessons'] as const
type Tab = typeof tabs[number]

const categoryColors: Record<string, string> = {
  economic: 'bg-accent-amber/10 text-accent-amber',
  tactical: 'bg-accent-blue/10 text-accent-blue',
  strategic: 'bg-accent-red/10 text-accent-red',
  technological: 'bg-accent-cyan/10 text-accent-cyan',
  logistical: 'bg-accent-emerald/10 text-accent-emerald',
}

const importanceColors: Record<string, string> = {
  critical: 'text-accent-red',
  high: 'text-accent-amber',
  medium: 'text-text-tertiary',
}

const barColors: Record<string, string> = {
  drone: '#10b981',
  defense: '#f59e0b',
  target: '#ef4444',
}

function formatCostShort(n: number): string {
  if (n >= 1_000_000_000) return `$${(n / 1_000_000_000).toFixed(1)}B`
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(0)}M`
  if (n >= 1_000) return `$${(n / 1_000).toFixed(0)}K`
  return `$${n}`
}

const droneVsDefense = [
  { name: 'FPV Drone', drone: 500, defense: 50_000, label: 'vs MANPADS' },
  { name: 'Shahed-136', drone: 20_000, defense: 430_000, label: 'vs IRIS-T' },
  { name: 'Shahed-136', drone: 20_000, defense: 4_000_000, label: 'vs Patriot' },
  { name: 'Samad-3', drone: 10_000, defense: 2_100_000, label: 'vs SM-2' },
  { name: 'Magura V5', drone: 250_000, defense: 750_000_000, label: 'vs Moskva' },
]

function payloadValueToNumber(v: unknown): number {
  if (typeof v === 'number' && !Number.isNaN(v)) return v
  if (typeof v === 'string') return Number(v) || 0
  if (Array.isArray(v) && v.length > 0) return payloadValueToNumber(v[0])
  return 0
}

/** Recharts default tooltip inherits series fill for row text — often unreadable on dark UI. */
function AsymmetryTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: TooltipPayload
  label?: string | number
}) {
  if (!active || !payload?.length) return null
  return (
    <div
      className="rounded-xl px-4 py-3.5 text-left backdrop-blur-md"
      style={{
        background: 'rgba(14, 14, 26, 0.97)',
        border: '2px solid rgba(123, 184, 255, 0.55)',
        boxShadow: '0 12px 40px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255,255,255,0.06) inset',
      }}
    >
      <p className="text-[13px] font-bold text-white mb-3 leading-snug border-b border-white/15 pb-2.5">
        {label != null ? String(label) : ''}
      </p>
      <ul className="flex flex-col gap-2.5">
        {payload.map((entry, i) => {
          const isDrone = entry.dataKey === 'drone'
          const val = payloadValueToNumber(entry.value)
          return (
            <li key={i} className="flex items-center justify-between gap-8 min-w-[220px]">
              <span className="text-[13px] font-semibold text-zinc-100">{entry.name != null ? String(entry.name) : ''}</span>
              <span
                className="text-[13px] font-mono font-bold tabular-nums shrink-0"
                style={{ color: isDrone ? '#6ee7b7' : '#fca5a5' }}
              >
                {formatCostShort(val)}
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default function AnalysisPage() {
  const [activeTab, setActiveTab] = useState<Tab>('Cost Analysis')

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
            <p className="tac-label tac-label--centered mb-5 md:mb-6">Operational Intelligence</p>
            <h1 className="w-full max-w-4xl text-center text-4xl md:text-5xl lg:text-6xl font-bold mb-6 md:mb-7 tracking-tight text-text-primary leading-[1.12]">
              Strategic Analysis
            </h1>
            <p className="w-full max-w-2xl text-center text-zinc-300 text-base sm:text-lg leading-[1.8] px-2 text-pretty">
              Data-driven insights from modern drone warfare operations.
            </p>
          </div>
        </AnimatedSection>

        <div className="flex flex-wrap gap-4 justify-center mb-14 md:mb-16">
          {tabs.map(tab => {
            const isActive = activeTab === tab
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={
                  isActive
                    ? 'px-7 py-3 rounded-full text-sm font-semibold text-white bg-accent-blue border-2 border-accent-cyan/45 shadow-[0_0_18px_rgba(74,144,245,0.32)] transition-all duration-200 min-h-[48px] hover:brightness-110 hover:shadow-[0_0_24px_rgba(74,144,245,0.42)] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/70 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary'
                    : 'px-7 py-3 rounded-full text-sm font-semibold text-zinc-300 bg-bg-tertiary/80 border-2 border-zinc-600/90 transition-all duration-200 min-h-[48px] hover:text-white hover:bg-accent-blue/25 hover:border-accent-blue hover:shadow-[0_0_22px_rgba(74,144,245,0.26)] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary'
                }
              >
                {tab}
              </button>
            )
          })}
        </div>

        {activeTab === 'Cost Analysis' && (
          <div className="space-y-16 md:space-y-20">
            <AnimatedSection>
              <GlassCard hover={false} className="!p-0 overflow-hidden border border-white/[0.08]">
                <div className="text-center px-6 md:px-10 pt-9 md:pt-11 pb-2">
                  <h3 className="text-xl md:text-2xl font-semibold text-text-primary mb-5 leading-snug">
                    The Cost Asymmetry Problem
                  </h3>
                  <p className="text-zinc-300 text-sm sm:text-base max-w-3xl mx-auto leading-[1.75]">
                    The cost of intercepting a drone almost always exceeds the cost of the drone itself.
                    This chart shows the attacker&apos;s drone cost vs. the defender&apos;s interception cost.
                  </p>
                </div>
                <div className="h-[400px] px-4 md:px-8 pt-6 pb-8 md:pb-10">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={droneVsDefense} layout="vertical" margin={{ left: 8, right: 24, top: 16, bottom: 16 }}>
                      <XAxis type="number" tickFormatter={formatCostShort} stroke="#a1a1aa" tick={{ fill: '#c4c4d4', fontSize: 12 }} />
                      <YAxis type="category" dataKey="label" stroke="#a1a1aa" tick={{ fill: '#d4d4d8', fontSize: 12 }} width={112} />
                      <Tooltip
                        content={props => (
                          <AsymmetryTooltip active={props.active} payload={props.payload} label={props.label} />
                        )}
                        cursor={{ fill: 'rgba(255, 255, 255, 0.07)' }}
                        wrapperStyle={{ outline: 'none', zIndex: 20 }}
                      />
                      <Bar dataKey="drone" name="Drone Cost" radius={[0, 4, 4, 0]}>
                        {droneVsDefense.map((_, i) => <Cell key={i} fill="#10b981" />)}
                      </Bar>
                      <Bar dataKey="defense" name="Intercept Cost" radius={[0, 4, 4, 0]}>
                        {droneVsDefense.map((_, i) => <Cell key={i} fill="#ef4444" />)}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </GlassCard>
            </AnimatedSection>

            <AnimatedSection>
              <h3 className="text-xl md:text-2xl font-semibold text-text-primary text-center mb-8 md:mb-10">
                Cost Comparison Database
              </h3>
              <div className="grid sm:grid-cols-3 gap-6 md:gap-8">
                {(['drone', 'defense', 'target'] as const).map(type => (
                  <GlassCard key={type} hover={false}>
                    <h4 className="text-sm font-semibold uppercase tracking-wider mb-5" style={{ color: barColors[type] }}>
                      {type === 'drone' ? 'Drone Systems' : type === 'defense' ? 'Defense / Interceptors' : 'Targets Destroyed'}
                    </h4>
                    <div className="space-y-3.5">
                      {costComparisons.filter(c => c.type === type).sort((a, b) => a.unitCostUsd - b.unitCostUsd).map(c => (
                        <div key={c.item} className="flex justify-between items-center gap-4 text-sm leading-snug">
                          <span className="text-zinc-400">{c.item}</span>
                          <span className="font-mono text-text-primary">{formatCostShort(c.unitCostUsd)}</span>
                        </div>
                      ))}
                    </div>
                  </GlassCard>
                ))}
              </div>
            </AnimatedSection>
          </div>
        )}

        {activeTab === 'Strategic Lessons' && (
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 lg:gap-10">
            {lessons.map((lesson, i) => (
              <AnimatedSection key={lesson.id} delay={i * 0.05}>
                <GlassCard hover={false} className="h-full">
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`text-xs font-mono px-2 py-0.5 rounded-full ${categoryColors[lesson.category] || ''}`}>
                      {lesson.category}
                    </span>
                    <span className={`text-xs font-mono uppercase ${importanceColors[lesson.importance] || ''}`}>
                      {lesson.importance}
                    </span>
                  </div>
                  <h3 className="font-semibold mb-3 text-text-primary">{lesson.title}</h3>
                  <p className="text-sm text-zinc-400 leading-[1.75]">{lesson.description}</p>
                </GlassCard>
              </AnimatedSection>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
