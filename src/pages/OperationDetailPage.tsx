import { useEffect, useRef } from 'react'
import { useParams, Link } from 'react-router-dom'
import maplibregl from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import { ArrowLeft, MapPin, Calendar, ExternalLink, Target, Zap, Shield, DollarSign, CloudRain, BookOpen } from 'lucide-react'
import { motion } from 'framer-motion'
import AnimatedSection from '@/components/common/AnimatedSection.tsx'
import { operations } from '@/data/operations.ts'
import { drones } from '@/data/drones.ts'

const OUTCOME_CONFIG: Record<string, { label: string; color: string }> = {
  decisive_victory: { label: 'Decisive Victory', color: '#10d98c' },
  tactical_success: { label: 'Tactical Success', color: '#4a90f5' },
  ongoing:          { label: 'Ongoing',          color: '#f5a623' },
  pyrrhic_victory:  { label: 'Pyrrhic Victory',  color: '#f54a4a' },
  stalemate:        { label: 'Stalemate',         color: '#9090b8' },
}

const CONFLICT_COLORS: Record<string, string> = {
  'russia-ukraine': '#4a90f5',
  'nagorno-karabakh-2020': '#f5a623',
  'us-war-on-terror': '#10d98c',
  'red-sea-2024': '#f54a4a',
}

function formatCost(n: number) {
  if (n >= 1_000_000_000) return `$${(n / 1_000_000_000).toFixed(1)}B`
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(0)}M`
  if (n >= 1_000) return `$${(n / 1_000).toFixed(0)}K`
  return `$${n}`
}

// Mini map component for operation detail
function OperationMap({ lng, lat }: { lng: number; lat: number }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<maplibregl.Map | null>(null)

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return

    mapRef.current = new maplibregl.Map({
      container: containerRef.current,
      style: {
        version: 8,
        sources: {
          'carto-dark': {
            type: 'raster',
            tiles: ['https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png'],
            tileSize: 256,
            attribution: '© CARTO © OSM',
          },
        },
        layers: [{
          id: 'carto',
          type: 'raster',
          source: 'carto-dark',
          paint: { 'raster-brightness-max': 0.85, 'raster-saturation': -0.3, 'raster-hue-rotate': 220 },
        }],
      },
      center: [lng, lat],
      zoom: 7,
      interactive: true,
      attributionControl: false,
    })

    const m = mapRef.current
    m.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'bottom-right')

    // Force resize after layout settles
    m.on('load', () => m.resize())
    ;[100, 300, 600, 1000].forEach(ms => setTimeout(() => m.resize(), ms))
    const observer = new ResizeObserver(() => m.resize())
    if (containerRef.current) observer.observe(containerRef.current)

    // Add marker
    const el = document.createElement('div')
    el.style.cssText = `
      width: 20px; height: 20px; border-radius: 50%;
      background: #4a90f5; border: 3px solid #080810;
      box-shadow: 0 0 16px rgba(74,144,245,0.6), 0 0 40px rgba(74,144,245,0.3);
    `
    new maplibregl.Marker({ element: el }).setLngLat([lng, lat]).addTo(mapRef.current)

    // Pulse ring
    const ring = document.createElement('div')
    ring.style.cssText = `
      width: 40px; height: 40px; border-radius: 50%;
      border: 2px solid rgba(74,144,245,0.4);
      position: absolute; top: -10px; left: -10px;
      animation: pulse-ring 2s ease-out infinite;
    `
    el.appendChild(ring)

    return () => { mapRef.current?.remove(); mapRef.current = null }
  }, [lng, lat])

  return <div ref={containerRef} className="w-full h-full" />
}

// Section card component
function Section({ icon: Icon, title, children, delay = 0 }: {
  icon: typeof Target; title: string; children: React.ReactNode; delay?: number
}) {
  return (
    <AnimatedSection delay={delay}>
      <div className="rounded-2xl p-5 sm:p-6" style={{ background: 'rgba(14,14,26,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'rgba(74,144,245,0.1)', border: '1px solid rgba(74,144,245,0.2)' }}>
            <Icon className="w-4 h-4 text-accent-blue" />
          </div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-accent-blue">{title}</h3>
        </div>
        {children}
      </div>
    </AnimatedSection>
  )
}

export default function OperationDetailPage() {
  const { id } = useParams()
  const op = operations.find(o => o.id === id)

  if (!op) {
    return (
      <div className="pt-20 pb-16 min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Operation Not Found</h1>
          <Link to="/operations" className="text-accent-blue">Back to Operations</Link>
        </div>
      </div>
    )
  }

  const outcome = OUTCOME_CONFIG[op.outcome]
  const conflictColor = CONFLICT_COLORS[op.conflictId] ?? '#9090b8'
  const maxCost = Math.max(op.analysis.costAnalysis.attackCostUsd, op.analysis.costAnalysis.defenseCostUsd)
  const attackPct = Math.max(3, (op.analysis.costAnalysis.attackCostUsd / maxCost) * 100)
  const defensePct = (op.analysis.costAnalysis.defenseCostUsd / maxCost) * 100

  return (
    <div className="min-h-screen" style={{ paddingTop: 'calc(64px + env(safe-area-inset-top, 0px))' }}>
      {/* Hero banner with map */}
      <div className="relative w-full" style={{ height: 'clamp(200px, 35vh, 360px)' }}>
        <OperationMap lng={op.location.coordinates[0]} lat={op.location.coordinates[1]} />
        {/* Gradient overlay at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg-primary to-transparent pointer-events-none" />
        {/* Back button */}
        <div className="absolute top-4 left-4 z-10" style={{ left: 'max(16px, env(safe-area-inset-left))' }}>
          <Link
            to="/operations"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm text-zinc-300 hover:text-white transition-colors min-h-[44px]"
            style={{ background: 'rgba(8,8,16,0.8)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.1)' }}
          >
            <ArrowLeft className="w-4 h-4" /> Operations
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto" style={{ paddingLeft: 'max(20px, env(safe-area-inset-left))', paddingRight: 'max(20px, env(safe-area-inset-right))' }}>
        {/* Operation header */}
        <AnimatedSection>
          <div className="mb-8 -mt-12 relative z-10">
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span
                className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full"
                style={{ background: `${conflictColor}18`, color: conflictColor, border: `1px solid ${conflictColor}30` }}
              >
                {op.conflictId.replace(/-/g, ' ')}
              </span>
              {outcome && (
                <span
                  className="text-[10px] font-mono uppercase px-2.5 py-1 rounded-full flex items-center gap-1.5"
                  style={{ background: `${outcome.color}15`, color: outcome.color, border: `1px solid ${outcome.color}30` }}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: outcome.color }} />
                  {outcome.label}
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight mb-4">{op.name}</h1>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-zinc-400">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 shrink-0" />
                {op.dateStart}{op.dateEnd ? ` → ${op.dateEnd}` : ''}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 shrink-0" />
                {op.location.name}
              </span>
            </div>

            {/* Terrain tags */}
            <div className="flex flex-wrap gap-1.5 mt-3">
              {op.location.terrainTypes.map(t => (
                <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded bg-bg-tertiary/60 text-zinc-500 capitalize">{t}</span>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Description */}
        <AnimatedSection delay={0.05}>
          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed mb-10">{op.description}</p>
        </AnimatedSection>

        {/* Cost Analysis - prominent card */}
        <Section icon={DollarSign} title="Cost Analysis" delay={0.1}>
          <p className="text-sm text-zinc-400 mb-5 leading-relaxed">{op.analysis.costAnalysis.description}</p>
          <div className="space-y-3 mb-4">
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-accent-emerald font-medium">Attack Cost</span>
                <span className="font-mono font-semibold text-accent-emerald">{formatCost(op.analysis.costAnalysis.attackCostUsd)}</span>
              </div>
              <div className="h-2.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${attackPct}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full rounded-full"
                  style={{ background: 'linear-gradient(90deg, #10d98c80, #10d98c)' }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-accent-red font-medium">Defense / Damage Cost</span>
                <span className="font-mono font-semibold text-accent-red">{formatCost(op.analysis.costAnalysis.defenseCostUsd)}</span>
              </div>
              <div className="h-2.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${defensePct}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full rounded-full"
                  style={{ background: 'linear-gradient(90deg, #f54a4a80, #f54a4a)' }}
                />
              </div>
            </div>
          </div>
          <div className="text-center py-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)' }}>
            <span className="text-xs text-zinc-500 uppercase tracking-wider">Cost Ratio</span>
            <p className="font-mono text-xl font-bold text-white mt-0.5">{op.analysis.costAnalysis.ratio}</p>
          </div>
        </Section>

        {/* Two-column grid for Strategic / Tactical */}
        <div className="grid sm:grid-cols-2 gap-4 mt-4">
          <Section icon={Target} title="Strategic Significance" delay={0.15}>
            <p className="text-sm text-zinc-400 leading-relaxed">{op.analysis.strategicSignificance}</p>
          </Section>
          <Section icon={Zap} title="Tactical Innovation" delay={0.2}>
            <p className="text-sm text-zinc-400 leading-relaxed">{op.analysis.tacticalInnovation}</p>
          </Section>
        </div>

        {/* Drones Employed */}
        <div className="mt-4">
          <Section icon={Shield} title="Drones Employed" delay={0.25}>
            <div className="space-y-3">
              {op.dronesEmployed.map(d => {
                const drone = drones.find(dr => dr.id === d.droneId)
                return (
                  <div key={d.droneId} className="flex items-center justify-between gap-3 py-2 border-b border-zinc-800/60 last:border-0">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-white truncate">{drone?.name || d.droneId}</p>
                      <p className="text-xs text-zinc-500">{d.role}</p>
                    </div>
                    <span className="shrink-0 font-mono text-sm text-accent-blue">×{d.quantity}</span>
                  </div>
                )
              })}
            </div>
          </Section>
        </div>

        {/* Terrain & Weather */}
        <div className="mt-4">
          <Section icon={CloudRain} title="Terrain & Weather" delay={0.3}>
            <p className="text-sm text-zinc-400 leading-relaxed mb-3">{op.analysis.terrainAdvantage}</p>
            {op.analysis.weatherNotes && (
              <p className="text-sm text-zinc-500 leading-relaxed italic">{op.analysis.weatherNotes}</p>
            )}
          </Section>
        </div>

        {/* Lessons Learned */}
        <div className="mt-4">
          <Section icon={BookOpen} title="Lessons Learned" delay={0.35}>
            <ul className="space-y-2.5">
              {op.analysis.lessonsLearned.map((lesson, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-zinc-400">
                  <span className="font-mono text-accent-blue shrink-0 mt-0.5 text-xs w-5 text-right">{String(i + 1).padStart(2, '0')}</span>
                  <span className="leading-relaxed">{lesson}</span>
                </li>
              ))}
            </ul>
          </Section>
        </div>

        {/* Sources */}
        <div className="mt-4 mb-16">
          <Section icon={ExternalLink} title="Sources" delay={0.4}>
            <div className="space-y-2">
              {op.sources.map((src, i) => (
                <a
                  key={i}
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sm text-zinc-400 hover:text-accent-blue transition-colors py-1.5 min-h-[44px]"
                >
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{src.title}</span>
                </a>
              ))}
            </div>
          </Section>
        </div>
      </div>
    </div>
  )
}
