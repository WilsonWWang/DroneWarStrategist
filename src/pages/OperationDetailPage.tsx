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

    return () => { observer.disconnect(); mapRef.current?.remove(); mapRef.current = null }
  }, [lng, lat])

  return <div ref={containerRef} className="w-full h-full" />
}

// Section card component
function Section({ icon: Icon, title, children, delay = 0 }: {
  icon: typeof Target; title: string; children: React.ReactNode; delay?: number
}) {
  return (
    <AnimatedSection delay={delay}>
      <div className="rounded-2xl p-5 sm:p-6 md:p-7" style={{ background: 'rgba(14,14,26,0.55)', border: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="flex items-center gap-2.5 mb-5">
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
    <div
      className="min-h-screen bg-bg-primary"
      style={{
        paddingTop: 'calc(64px + env(safe-area-inset-top, 0px))',
        paddingLeft: 'max(0px, env(safe-area-inset-left))',
        paddingRight: 'max(0px, env(safe-area-inset-right))',
      }}
    >
      {/* Single centered column — same width as map + body so the page reads as one platform-aligned stack */}
      <div style={{ maxWidth: 1000, marginLeft: 'auto', marginRight: 'auto', paddingLeft: 'clamp(24px, 4vw, 56px)', paddingRight: 'clamp(24px, 4vw, 56px)', paddingBottom: 80, paddingTop: 20 }}>
        <Link
          to="/operations"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-zinc-400 hover:text-white transition-colors min-h-[44px] mb-6 sm:mb-8"
          style={{ background: 'rgba(14,14,26,0.9)', border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden />
          All operations
        </Link>

        {/* Map card — constrained to column, not full-bleed (avoids empty “right half” vs narrow text) */}
        <AnimatedSection>
          <div
            className="relative w-full rounded-2xl overflow-hidden border border-white/[0.08] shadow-[0_24px_80px_rgba(0,0,0,0.45)] ring-1 ring-white/[0.04]"
            style={{ height: 'clamp(220px, 34vh, 380px)' }}
          >
            <OperationMap lng={op.location.coordinates[0]} lat={op.location.coordinates[1]} />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-bg-primary via-bg-primary/70 to-transparent pointer-events-none" />
          </div>
        </AnimatedSection>

        {/* Operation header — centered for balance with the map card */}
        <AnimatedSection delay={0.04}>
          <header className="text-center mt-10 sm:mt-12 md:mt-14 mb-10 sm:mb-12 space-y-5">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
              <span
                className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider px-3 py-1.5 rounded-full"
                style={{ background: `${conflictColor}18`, color: conflictColor, border: `1px solid ${conflictColor}35` }}
              >
                {op.conflictId.replace(/-/g, ' ')}
              </span>
              {outcome && (
                <span
                  className="text-[10px] sm:text-[11px] font-mono uppercase px-3 py-1.5 rounded-full inline-flex items-center gap-2"
                  style={{ background: `${outcome.color}15`, color: outcome.color, border: `1px solid ${outcome.color}35` }}
                >
                  <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: outcome.color }} />
                  {outcome.label}
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.15] text-white max-w-4xl mx-auto tracking-tight px-1">
              {op.name}
            </h1>

            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm sm:text-base text-zinc-400">
              <span className="inline-flex items-center justify-center gap-2">
                <Calendar className="w-4 h-4 shrink-0 text-zinc-500" aria-hidden />
                {op.dateStart}{op.dateEnd ? ` → ${op.dateEnd}` : ''}
              </span>
              <span className="inline-flex items-center justify-center gap-2">
                <MapPin className="w-4 h-4 shrink-0 text-zinc-500" aria-hidden />
                {op.location.name}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              {op.location.terrainTypes.map(t => (
                <span key={t} className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-bg-tertiary/70 text-zinc-500 border border-white/[0.06] capitalize">
                  {t}
                </span>
              ))}
            </div>
          </header>
        </AnimatedSection>

        {/* Description — centered, comfortable measure */}
        <AnimatedSection delay={0.06}>
          <p className="text-base sm:text-lg md:text-xl text-zinc-300 leading-relaxed text-center max-w-3xl mx-auto mb-12 sm:mb-14 md:mb-16">
            {op.description}
          </p>
        </AnimatedSection>

        <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8 md:space-y-10 lg:space-y-12 w-full">

        {/* Cost Analysis - prominent card */}
        <Section icon={DollarSign} title="Cost Analysis" delay={0.1}>
          <p className="text-sm sm:text-base text-zinc-400 mb-6 leading-relaxed">{op.analysis.costAnalysis.description}</p>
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
        <div className="grid sm:grid-cols-2 gap-5 sm:gap-6">
          <Section icon={Target} title="Strategic Significance" delay={0.15}>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">{op.analysis.strategicSignificance}</p>
          </Section>
          <Section icon={Zap} title="Tactical Innovation" delay={0.2}>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">{op.analysis.tacticalInnovation}</p>
          </Section>
        </div>

        {/* Drones Employed */}
        <div>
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
        <div>
          <Section icon={CloudRain} title="Terrain & Weather" delay={0.3}>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-3">{op.analysis.terrainAdvantage}</p>
            {op.analysis.weatherNotes && (
              <p className="text-sm sm:text-base text-zinc-500 leading-relaxed italic">{op.analysis.weatherNotes}</p>
            )}
          </Section>
        </div>

        {/* Lessons Learned */}
        <div>
          <Section icon={BookOpen} title="Lessons Learned" delay={0.35}>
            <ul className="space-y-3 sm:space-y-3.5">
              {op.analysis.lessonsLearned.map((lesson, i) => (
                <li key={i} className="flex items-start gap-3 text-sm sm:text-base text-zinc-400">
                  <span className="font-mono text-accent-blue shrink-0 mt-0.5 text-xs w-5 text-right">{String(i + 1).padStart(2, '0')}</span>
                  <span className="leading-relaxed">{lesson}</span>
                </li>
              ))}
            </ul>
          </Section>
        </div>

        {/* Sources */}
        <div className="pb-4">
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
    </div>
  )
}
