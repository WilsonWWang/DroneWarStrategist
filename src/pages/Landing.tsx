import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ChevronRight, ArrowDown, Target, Zap, Shield, DollarSign, BarChart2, Globe } from 'lucide-react'
import AnimatedSection from '@/components/common/AnimatedSection.tsx'
import StatCounter from '@/components/common/StatCounter.tsx'
import { drones } from '@/data/drones.ts'
import { operations } from '@/data/operations.ts'
import { lessons } from '@/data/analysis/lessons.ts'

const featuredOps = operations.slice(0, 3)
const featuredDrones = drones.slice(0, 9)
const featuredLessons = lessons.slice(0, 6)

const OUTCOME_COLORS: Record<string, string> = {
  decisive_victory: '#10d98c',
  tactical_success: '#4a90f5',
  ongoing: '#f5a623',
  pyrrhic_victory: '#f54a4a',
}

const CONFLICT_COLORS: Record<string, string> = {
  'russia-ukraine': '#4a90f5',
  'nagorno-karabakh-2020': '#f5a623',
  'us-war-on-terror': '#10d98c',
  'red-sea-2024': '#f54a4a',
}

const TYPE_COLORS: Record<string, { bg: string; text: string }> = {
  UCAV:      { bg: 'rgba(74,144,245,0.12)',  text: '#4a90f5' },
  Loitering: { bg: 'rgba(245,166,35,0.12)',  text: '#f5a623' },
  FPV:       { bg: 'rgba(245,74,74,0.12)',   text: '#f54a4a' },
  Naval:     { bg: 'rgba(6,200,232,0.12)',   text: '#06c8e8' },
  ISR:       { bg: 'rgba(16,217,140,0.12)',  text: '#10d98c' },
}

const CATEGORY_ICONS: Record<string, typeof Zap> = {
  economic: DollarSign,
  tactical: Zap,
  strategic: Shield,
  technological: BarChart2,
  logistical: Globe,
}

function formatCost(n: number) {
  if (n >= 1_000_000_000) return `$${(n / 1_000_000_000).toFixed(1)}B`
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(0)}M`
  if (n >= 1_000) return `$${(n / 1_000).toFixed(0)}K`
  return `$${n}`
}

// ── Drone SVG silhouette ───────────────────────────────────────────────────
function DroneSilhouette({ size = 40, opacity = 0.15 }: { size?: number; opacity?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" style={{ opacity }}>
      <ellipse cx="40" cy="40" rx="8" ry="6" fill="#4a90f5" />
      <rect x="12" y="37" width="56" height="6" rx="3" fill="#4a90f5" />
      <rect x="37" y="12" width="6" height="56" rx="3" fill="#4a90f5" />
      <circle cx="14" cy="14" r="5" fill="#4a90f5" />
      <circle cx="66" cy="14" r="5" fill="#4a90f5" />
      <circle cx="14" cy="66" r="5" fill="#4a90f5" />
      <circle cx="66" cy="66" r="5" fill="#4a90f5" />
    </svg>
  )
}

// ── Animated crosshair ─────────────────────────────────────────────────────
function Crosshair() {
  return (
    <div className="relative w-56 h-56 mx-auto">
      {/* Outer ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 border border-accent-blue/20 rounded-full"
      />
      {/* Inner ring */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-6 border border-accent-blue/30 rounded-full"
        style={{ borderStyle: 'dashed' }}
      />
      {/* Center dot */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-3 h-3 rounded-full bg-accent-blue shadow-lg"
          style={{ boxShadow: '0 0 20px rgba(74,144,245,0.8)' }}
        />
      </div>
      {/* Cross lines */}
      <div className="absolute inset-0 flex items-center">
        <div className="w-full h-px bg-accent-blue/25" />
      </div>
      <div className="absolute inset-0 flex justify-center">
        <div className="h-full w-px bg-accent-blue/25" />
      </div>
      {/* Corner ticks */}
      {[0, 90, 180, 270].map(deg => (
        <div
          key={deg}
          className="absolute inset-0 flex items-center justify-end"
          style={{ transform: `rotate(${deg}deg)` }}
        >
          <div className="w-3 h-px bg-accent-blue/60 mr-0.5" />
        </div>
      ))}
      {/* Orbiting drone */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0"
        style={{ transformOrigin: '50% 50%' }}
      >
        <div style={{ position: 'absolute', top: 8, left: '50%', transform: 'translateX(-50%)' }}>
          <DroneSilhouette size={16} opacity={0.7} />
        </div>
      </motion.div>
    </div>
  )
}

// ── Floating particle dots ─────────────────────────────────────────────────
function Particles() {
  const positions = [
    { x: '8%', y: '20%', delay: 0 },
    { x: '92%', y: '15%', delay: 1.5 },
    { x: '5%', y: '65%', delay: 0.8 },
    { x: '88%', y: '70%', delay: 2.2 },
    { x: '20%', y: '85%', delay: 1.2 },
    { x: '75%', y: '88%', delay: 0.4 },
    { x: '50%', y: '10%', delay: 1.8 },
    { x: '15%', y: '45%', delay: 2.8 },
    { x: '85%', y: '42%', delay: 3.1 },
  ]
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {positions.map((p, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ left: p.x, top: p.y }}
          animate={{ y: [0, -20, 0], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 4 + i * 0.5, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="w-1.5 h-1.5 rounded-full bg-accent-blue/60" style={{ boxShadow: '0 0 8px rgba(74,144,245,0.8)' }} />
        </motion.div>
      ))}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────
export default function Landing() {
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])

  return (
    <div>
      {/* ── HERO ──────────────────────────────────────────────────── */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-grid bg-hero-glow">
        <Particles />

        {/* Background drone silhouettes */}
        <div className="absolute inset-0 pointer-events-none">
          {[
            { size: 120, opacity: 0.04, x: '5%', y: '15%' },
            { size: 80, opacity: 0.05, x: '88%', y: '20%' },
            { size: 60, opacity: 0.04, x: '12%', y: '80%' },
            { size: 100, opacity: 0.03, x: '82%', y: '72%' },
          ].map((d, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{ left: d.x, top: d.y }}
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 10 + i * 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <DroneSilhouette size={d.size} opacity={d.opacity} />
            </motion.div>
          ))}
        </div>

        <motion.div style={{ opacity: heroOpacity, y: heroY }} className="relative z-10 text-center px-6" style={{ maxWidth: 960, marginLeft: 'auto', marginRight: 'auto' }}>
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-3 mb-8"
          >
            <div className="h-px w-12 bg-accent-blue/50" />
            <span className="tac-label tac-label--centered">Open-Source Intelligence Platform</span>
            <div className="h-px w-12 bg-accent-blue/50" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl sm:text-7xl lg:text-8xl xl:text-[5.25rem] font-bold leading-[1.08] tracking-tight mb-8"
          >
            <span className="text-gradient">Drone Warfare</span>
            <br />
            <span className="text-gradient-blue">Redefined.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl md:text-2xl text-text-secondary max-w-2xl mx-auto mb-12 leading-[1.75]"
          >
            Comprehensive analysis of how unmanned systems are reshaping global conflict—from Ukraine&apos;s Black Sea campaign to Houthi Red Sea operations—
            grounded in <span className="text-text-primary/90 font-medium">public official reporting</span> and a wide{' '}
            <span className="text-text-primary/90 font-medium">open-source lens</span> that includes corroborated material from platforms like X and Reddit.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            <Link to="/map" className="group btn-primary-cta">
              <Globe className="w-5 h-5 shrink-0" aria-hidden />
              Open Theater Map
              <ChevronRight className="w-5 h-5 shrink-0 group-hover:translate-x-1 transition-transform" aria-hidden />
            </Link>
            <Link to="/operations" className="btn-secondary-cta">
              <Target className="w-5 h-5 shrink-0" aria-hidden />
              Browse Operations
            </Link>
          </motion.div>

          {/* Animated crosshair */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
          >
            <Crosshair />
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-text-secondary font-semibold">Scroll</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown className="w-5 h-5 text-accent-blue/80" aria-hidden />
          </motion.div>
        </motion.div>
      </section>

      {/* ── STATS BAR ─────────────────────────────────────────────── */}
      <section className="py-20 md:py-24 border-y border-border-subtle relative overflow-hidden">
        <div className="absolute inset-0 bg-bg-secondary" />
        <div className="absolute inset-0 bg-grid-fine" />
        <div className="relative px-6" style={{ maxWidth: 1152, marginLeft: 'auto', marginRight: 'auto' }}>
          <AnimatedSection>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-14 xl:gap-20">
              <div className="text-center">
                <StatCounter end={10} suffix="+" className="text-4xl md:text-5xl font-bold font-mono text-text-primary" />
                <p className="mt-3 text-base text-text-secondary uppercase tracking-wider font-medium">Operations Analyzed</p>
              </div>
              <div className="text-center">
                <StatCounter end={15} suffix="+" className="text-4xl md:text-5xl font-bold font-mono text-text-primary" />
                <p className="mt-3 text-base text-text-secondary uppercase tracking-wider font-medium">Drone Systems</p>
              </div>
              <div className="text-center">
                <StatCounter end={4} className="text-4xl md:text-5xl font-bold font-mono text-text-primary" />
                <p className="mt-3 text-base text-text-secondary uppercase tracking-wider font-medium">Active Theaters</p>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold font-mono">
                  <span style={{ color: '#10d98c' }}>6000</span>
                  <span className="text-text-tertiary text-2xl">:1</span>
                </div>
                <p className="mt-3 text-base text-text-secondary uppercase tracking-wider font-medium">Max Cost Ratio</p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── COST REVOLUTION ───────────────────────────────────────── */}
      <section className="py-32 md:py-40 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="absolute right-0 top-0 w-96 h-96 rounded-full" style={{ background: 'radial-gradient(circle, rgba(245,74,74,0.06) 0%, transparent 70%)' }} />
        <div className="absolute left-0 bottom-0 w-80 h-80 rounded-full" style={{ background: 'radial-gradient(circle, rgba(16,217,140,0.05) 0%, transparent 70%)' }} />

        <div className="relative px-6" style={{ maxWidth: 1152, marginLeft: 'auto', marginRight: 'auto' }}>
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <AnimatedSection direction="right">
              <p className="tac-label mb-4">The Economics of Modern War</p>
              <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.12] mb-8">
                <span style={{ color: '#10d98c' }}>$500</span>
                <span className="text-text-secondary text-2xl md:text-4xl"> vs</span>
                <br />
                <span style={{ color: '#f54a4a' }}>$3,000,000</span>
              </h2>
              <p className="text-xl md:text-2xl text-text-secondary leading-[1.75] mb-6">
                An FPV drone costing $500 can destroy a main battle tank worth millions.
                This cost asymmetry is the defining strategic reality of 21st century warfare.
              </p>
              <p className="text-lg text-text-secondary leading-[1.75]">
                Defending forces must now spend extraordinary resources intercepting cheap drones,
                while attackers can sustain operations at a fraction of the cost.
              </p>
            </AnimatedSection>

            <AnimatedSection direction="left" delay={0.15}>
              <div className="space-y-6 lg:space-y-8">
                {[
                  { label: 'FPV Drone', cost: 500, max: 750_000_000, color: '#10d98c' },
                  { label: 'Shahed-136 Kamikaze', cost: 20_000, max: 750_000_000, color: '#4a90f5' },
                  { label: 'Patriot PAC-3 Interceptor', cost: 4_000_000, max: 750_000_000, color: '#f5a623' },
                  { label: 'Cruiser Moskva (sunk)', cost: 750_000_000, max: 750_000_000, color: '#f54a4a' },
                ].map((item, i) => (
                  <div key={item.label}>
                    <div className="flex justify-between text-base mb-2 font-medium">
                      <span className="text-text-secondary">{item.label}</span>
                      <span className="font-mono font-semibold" style={{ color: item.color }}>{formatCost(item.cost)}</span>
                    </div>
                    <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${Math.max(0.5, (item.cost / item.max) * 100)}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full rounded-full"
                        style={{ background: `linear-gradient(90deg, ${item.color}80, ${item.color})` }}
                      />
                    </div>
                  </div>
                ))}
                <p className="text-xs text-text-tertiary mt-4">
                  * Bars scaled logarithmically relative to Moskva's $750M value
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── FEATURED OPERATIONS ───────────────────────────────────── */}
      <section className="py-32 md:py-40 relative">
        <div className="absolute inset-0 bg-bg-secondary" />
        <div className="absolute inset-0 bg-grid-fine opacity-60" />
        <div className="relative px-6" style={{ maxWidth: 1200, marginLeft: 'auto', marginRight: 'auto' }}>
          <AnimatedSection className="text-center mb-20 md:mb-28">
            <p className="tac-label tac-label--centered mb-5 md:mb-6">Combat Record</p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 md:mb-7 tracking-tight leading-[1.12] max-w-4xl mx-auto">
              Defining Operations
            </h2>
            <p className="text-text-secondary text-lg md:text-xl max-w-2xl mx-auto leading-[1.8] px-2">
              The engagements that rewrote the rules of modern warfare.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-10 xl:gap-12">
            {featuredOps.map((op, i) => {
              const conflictColor = CONFLICT_COLORS[op.conflictId] ?? '#9090b8'
              const outcomeColor = OUTCOME_COLORS[op.outcome] ?? '#9090b8'
              return (
                <AnimatedSection key={op.id} delay={i * 0.12}>
                  <Link to={`/operations/${op.id}`} className="block h-full group">
                    <div
                      className="glass-card h-full pt-8 px-7 pb-7 md:px-8 md:pb-8 hover-glow transition-all"
                      style={{ background: `linear-gradient(145deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)` }}
                    >
                      {/* Color strip top */}
                      <div className="h-0.5 rounded-full mb-6" style={{ background: `linear-gradient(90deg, ${conflictColor}60, transparent)` }} />

                      <div className="flex items-center justify-between mb-5">
                        <span
                          className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full"
                          style={{ background: `${conflictColor}18`, color: conflictColor }}
                        >
                          {op.conflictId.replace(/-/g, ' ')}
                        </span>
                        <span className="text-[10px] text-text-tertiary font-mono">{op.dateStart.slice(0, 7)}</span>
                      </div>

                      <h3 className="text-xl font-bold mb-4 group-hover:text-accent-blue transition-colors leading-snug">{op.name}</h3>
                      <p className="text-[15px] md:text-base text-zinc-400 mb-7 line-clamp-3 leading-[1.75]">{op.description}</p>

                      <div className="flex items-center justify-between pt-6 border-t border-border-subtle">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full" style={{ background: outcomeColor }} />
                          <span className="text-xs font-mono text-text-tertiary uppercase">{op.outcome.replace(/_/g, ' ')}</span>
                        </div>
                        <span className="text-xs font-mono text-text-tertiary">
                          {op.analysis.costAnalysis.ratio}
                        </span>
                      </div>
                    </div>
                  </Link>
                </AnimatedSection>
              )
            })}
          </div>

          <AnimatedSection className="text-center mt-20 md:mt-28">
            <Link
              to="/operations"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 border-border-medium text-text-primary hover:text-accent-blue hover:border-accent-blue/50 hover:bg-accent-blue/08 transition-all text-base font-bold min-h-[48px]"
            >
              View all {operations.length} operations <ChevronRight className="w-5 h-5" aria-hidden />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* ── DRONE SHOWCASE ────────────────────────────────────────── */}
      <section className="py-32 md:py-40 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="relative">
          <div className="px-6" style={{ maxWidth: 1200, marginLeft: 'auto', marginRight: 'auto' }}>
            <AnimatedSection className="text-center mb-20 md:mb-24">
              <p className="tac-label tac-label--centered mb-5 md:mb-6">Systems Database</p>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 md:mb-7 tracking-tight leading-[1.12] max-w-4xl mx-auto">
                Weapons Reshaping the Battlefield
              </h2>
              <p className="text-text-secondary text-lg md:text-xl leading-[1.8] max-w-2xl mx-auto px-2">
                From $500 FPV drones to $32M Reapers.
              </p>
            </AnimatedSection>
          </div>

          {/* Horizontal scroll */}
          <div className="flex gap-5 md:gap-6 overflow-x-auto pb-10 pt-2 px-6 md:px-12 snap-x scrollbar-none" style={{ scrollbarWidth: 'none' }}>
            {featuredDrones.map((drone, i) => {
              const tc = TYPE_COLORS[drone.type] ?? { bg: 'rgba(255,255,255,0.06)', text: '#9090b8' }
              return (
                <AnimatedSection key={drone.id} delay={i * 0.06}>
                  <Link to="/drones" className="block snap-start">
                    <div
                      className="glass-card p-5 hover-glow transition-all"
                      style={{ width: 220, minWidth: 220 }}
                    >
                      {/* Drone silhouette */}
                      <div className="flex justify-center mb-4 h-12 items-center">
                        <DroneSilhouette size={48} opacity={0.4} />
                      </div>

                      <span
                        className="inline-block text-[10px] font-mono px-2 py-0.5 rounded-full mb-2"
                        style={{ background: tc.bg, color: tc.text }}
                      >
                        {drone.type}
                      </span>
                      <h3 className="font-bold text-base mb-1 leading-snug">{drone.name}</h3>
                      <p className="text-sm text-text-tertiary mb-4">{drone.countryOfOrigin}</p>

                      <div className="space-y-2">
                        <div>
                          <div className="flex justify-between text-[10px] mb-1">
                            <span className="text-text-tertiary">Range</span>
                            <span className="font-mono">{drone.specs.rangeKm.toLocaleString()} km</span>
                          </div>
                          <div className="h-0.5 rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
                            <div className="h-full rounded-full" style={{ width: `${Math.min(100, (drone.specs.rangeKm / 1850) * 100)}%`, background: tc.text }} />
                          </div>
                        </div>
                        <div className="flex justify-between text-[10px]">
                          <span className="text-text-tertiary">Cost</span>
                          <span className="font-mono font-semibold" style={{ color: tc.text }}>{formatCost(drone.costs.unitCostUsd)}</span>
                        </div>
                        <div className="flex justify-between text-[10px]">
                          <span className="text-text-tertiary">Speed</span>
                          <span className="font-mono">{drone.specs.maxSpeedKmh} km/h</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </AnimatedSection>
              )
            })}

            {/* View all card */}
            <AnimatedSection delay={0.5}>
              <Link to="/drones" className="snap-start block">
                <div
                  className="glass-card flex flex-col items-center justify-center hover-glow transition-all"
                  style={{ width: 220, minWidth: 220, height: '100%', minHeight: 240 }}
                >
                  <div className="w-12 h-12 rounded-full border border-accent-blue/30 flex items-center justify-center mb-3">
                    <ChevronRight className="w-5 h-5 text-accent-blue" />
                  </div>
                  <p className="text-sm font-medium text-accent-blue">View All Drones</p>
                  <p className="text-xs text-text-tertiary mt-1">{drones.length} systems</p>
                </div>
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── STRATEGIC LESSONS ─────────────────────────────────────── */}
      <section className="py-32 md:py-40 relative">
        <div className="absolute inset-0 bg-bg-secondary" />
        <div className="absolute inset-0 bg-grid-fine opacity-50" />
        <div className="relative px-6" style={{ maxWidth: 1200, marginLeft: 'auto', marginRight: 'auto' }}>
          <AnimatedSection className="text-center mb-20 md:mb-28">
            <p className="tac-label tac-label--centered mb-5 md:mb-6">Intelligence Analysis</p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 md:mb-7 tracking-tight leading-[1.12] max-w-4xl mx-auto">
              Strategic Lessons
            </h2>
            <p className="text-text-secondary text-lg md:text-xl max-w-2xl mx-auto leading-[1.8] px-2">
              Critical insights distilled from modern drone warfare.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7 md:gap-9 xl:gap-10">
            {featuredLessons.map((lesson, i) => {
              const Icon = CATEGORY_ICONS[lesson.category] ?? Shield
              const importanceColor =
                lesson.importance === 'critical' ? '#f54a4a' :
                lesson.importance === 'high' ? '#f5a623' : '#5a5a80'
              return (
                <AnimatedSection key={lesson.id} delay={i * 0.08}>
                  <div className="glass-card p-7 md:p-8 h-full hover-glow transition-all">
                    <div className="flex items-center gap-3 mb-5">
                      <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                        style={{ background: `${importanceColor}15`, border: `1px solid ${importanceColor}30` }}
                      >
                        <Icon className="w-4 h-4" style={{ color: importanceColor }} />
                      </div>
                      <div>
                        <p className="text-[10px] font-mono uppercase" style={{ color: importanceColor }}>{lesson.importance}</p>
                        <p className="text-[10px] text-text-tertiary capitalize">{lesson.category}</p>
                      </div>
                    </div>
                    <h3 className="font-bold text-base mb-3 leading-snug text-text-primary">{lesson.title}</h3>
                    <p className="text-sm text-zinc-400 line-clamp-4 leading-[1.75]">{lesson.description}</p>
                  </div>
                </AnimatedSection>
              )
            })}
          </div>

          <AnimatedSection className="text-center mt-20 md:mt-28">
            <Link
              to="/analysis"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 border-border-medium text-text-primary hover:text-accent-blue hover:border-accent-blue/50 hover:bg-accent-blue/08 transition-all text-base font-bold min-h-[48px]"
            >
              <BarChart2 className="w-5 h-5" aria-hidden />
              Full Strategic Analysis <ChevronRight className="w-5 h-5" aria-hidden />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* ── NEWSLETTER CTA ────────────────────────────────────────── */}
      <section className="py-36 md:py-44 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute inset-0 bg-radial-glow-center" />
        <div className="relative w-full px-6 sm:px-8 text-center" style={{ maxWidth: 768, marginLeft: 'auto', marginRight: 'auto' }}>
          <AnimatedSection>
            <div className="glass-card p-10 md:p-16 w-full">
              <div className="w-12 h-12 rounded-2xl bg-accent-blue/15 border border-accent-blue/30 flex items-center justify-center mx-auto mb-8">
                <Target className="w-6 h-6 text-accent-blue" />
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 md:mb-7 tracking-tight leading-[1.12]">
                Intelligence Brief
              </h2>
              <p className="text-zinc-400 text-lg md:text-xl mb-10 md:mb-12 leading-[1.8] max-w-xl mx-auto">
                Weekly drone warfare analysis delivered to your inbox. Tactical updates, strategic insights, equipment losses.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                <input
                  type="email"
                  placeholder="analyst@defense.org"
                  autoComplete="email"
                  className="flex-1 px-5 py-4 bg-bg-secondary border-2 border-border-subtle rounded-xl text-base text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent-blue/60 transition-colors min-h-[52px]"
                />
                <button type="button" className="btn-primary-cta shrink-0 px-8">
                  Subscribe
                </button>
              </div>
              <p className="text-xs text-zinc-500 mt-6 leading-relaxed">Unclassified · Free · No spam</p>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
