import { useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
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

export default function AnalysisPage() {
  const [activeTab, setActiveTab] = useState<Tab>('Cost Analysis')

  return (
    <div style={{ paddingTop: 80, paddingBottom: 64, paddingLeft: 20, paddingRight: 20 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <AnimatedSection>
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Strategic Analysis</h1>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              Data-driven insights from modern drone warfare operations.
            </p>
          </div>
        </AnimatedSection>

        <div className="flex gap-2 justify-center mb-12">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeTab === tab ? 'bg-accent-blue text-white' : 'bg-bg-secondary text-text-secondary hover:text-text-primary border border-border-subtle'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'Cost Analysis' && (
          <div className="space-y-12">
            <AnimatedSection>
              <GlassCard hover={false}>
                <h3 className="text-xl font-semibold mb-2">The Cost Asymmetry Problem</h3>
                <p className="text-text-secondary mb-8">
                  The cost of intercepting a drone almost always exceeds the cost of the drone itself.
                  This chart shows the attacker's drone cost vs. the defender's interception cost.
                </p>
                <div className="h-[400px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={droneVsDefense} layout="vertical" margin={{ left: 20, right: 30 }}>
                      <XAxis type="number" tickFormatter={formatCostShort} stroke="#71717a" fontSize={12} />
                      <YAxis type="category" dataKey="label" stroke="#71717a" fontSize={12} width={100} />
                      <Tooltip
                        formatter={(value) => formatCostShort(Number(value))}
                        contentStyle={{ background: '#18181b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fafafa' }}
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
              <h3 className="text-xl font-semibold mb-6">Cost Comparison Database</h3>
              <div className="grid sm:grid-cols-3 gap-6">
                {(['drone', 'defense', 'target'] as const).map(type => (
                  <GlassCard key={type} hover={false}>
                    <h4 className="text-sm font-semibold uppercase tracking-wider mb-4" style={{ color: barColors[type] }}>
                      {type === 'drone' ? 'Drone Systems' : type === 'defense' ? 'Defense / Interceptors' : 'Targets Destroyed'}
                    </h4>
                    <div className="space-y-3">
                      {costComparisons.filter(c => c.type === type).sort((a, b) => a.unitCostUsd - b.unitCostUsd).map(c => (
                        <div key={c.item} className="flex justify-between items-center text-sm">
                          <span className="text-text-secondary">{c.item}</span>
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
          <div className="grid md:grid-cols-2 gap-6">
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
                  <h3 className="font-semibold mb-2">{lesson.title}</h3>
                  <p className="text-sm text-text-secondary">{lesson.description}</p>
                </GlassCard>
              </AnimatedSection>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
