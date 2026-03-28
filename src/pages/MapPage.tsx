import { useEffect, useRef, useState, useCallback } from 'react'
import maplibregl from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import { Link } from 'react-router-dom'
import { MapPin, ChevronRight, Target, X, Info, AlertTriangle } from 'lucide-react'
import { operations } from '@/data/operations.ts'
import type { Operation } from '@/data/types/index.ts'

const HEADER_H = 64
const FILTER_H = 44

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

const CONFLICT_LABELS: Record<string, string> = {
  'all': 'All Theaters',
  'russia-ukraine': 'Russia–Ukraine',
  'nagorno-karabakh-2020': 'Nagorno-Karabakh',
  'us-war-on-terror': 'War on Terror',
  'red-sea-2024': 'Red Sea 2024',
}

function formatCost(n: number) {
  if (n >= 1_000_000_000) return `$${(n / 1_000_000_000).toFixed(1)}B`
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(0)}M`
  if (n >= 1_000) return `$${(n / 1_000).toFixed(0)}K`
  return `$${n}`
}

export default function MapPage() {
  const mapContainer = useRef<HTMLDivElement>(null)
  const map = useRef<maplibregl.Map | null>(null)
  const markersRef = useRef<maplibregl.Marker[]>([])
  const [selectedOp, setSelectedOp] = useState<Operation | null>(null)
  const [mapReady, setMapReady] = useState(false)
  const [mapError, setMapError] = useState<string | null>(null)
  const [activeConflict, setActiveConflict] = useState('all')
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const filteredOps = activeConflict === 'all'
    ? operations
    : operations.filter(op => op.conflictId === activeConflict)

  // Initialize map
  useEffect(() => {
    if (!mapContainer.current || map.current) return

    try {
      const m = new maplibregl.Map({
        container: mapContainer.current,
        style: {
          version: 8,
          sources: {
            'carto-dark': {
              type: 'raster',
              tiles: [
                'https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png',
                'https://b.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png',
                'https://c.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png',
              ],
              tileSize: 256,
              attribution: '&copy; <a href="https://carto.com">CARTO</a> &copy; <a href="https://openstreetmap.org">OSM</a>',
              maxzoom: 18,
            },
          },
          layers: [{
            id: 'carto-dark-layer',
            type: 'raster',
            source: 'carto-dark',
            paint: {
              'raster-brightness-max': 0.85,
              'raster-saturation': -0.3,
              'raster-hue-rotate': 220,
            },
          }],
        },
        center: [35, 35],
        zoom: 3,
        minZoom: 1.5,
        maxZoom: 16,
        attributionControl: false,
      })

      map.current = m

      m.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-right')
      m.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'bottom-right')

      m.on('load', () => {
        setMapReady(true)
        m.resize()
      })

      m.on('error', (e) => {
        console.error('Map error:', e)
        setMapError('Map tiles failed to load. Check your internet connection.')
      })

      // Aggressively resize until the map fills its container
      const timers = [50, 150, 300, 500, 1000, 2000].map(ms =>
        setTimeout(() => { if (map.current) map.current.resize() }, ms)
      )

      return () => {
        timers.forEach(clearTimeout)
        markersRef.current.forEach(mk => mk.remove())
        markersRef.current = []
        m.remove()
        map.current = null
      }
    } catch (err) {
      console.error('Map init error:', err)
      setMapError('Failed to initialize the map.')
    }
  }, [])

  // Update markers
  useEffect(() => {
    if (!mapReady || !map.current) return

    markersRef.current.forEach(m => m.remove())
    markersRef.current = []

    filteredOps.forEach(op => {
      const [lng, lat] = op.location.coordinates
      const color = CONFLICT_COLORS[op.conflictId] ?? '#9090b8'
      const outcomeColor = OUTCOME_COLORS[op.outcome] ?? '#9090b8'

      const el = document.createElement('button')
      el.setAttribute('aria-label', op.name)
      el.style.cssText = 'width:32px;height:32px;position:relative;cursor:pointer;background:none;border:none;padding:0;outline:none;'
      el.innerHTML = `
        <div style="width:32px;height:32px;border-radius:50%;border:2px solid ${color};background:rgba(8,8,16,0.85);display:flex;align-items:center;justify-content:center;box-shadow:0 0 12px ${color}44;transition:transform 0.2s,box-shadow 0.2s;backdrop-filter:blur(8px);">
          <div style="width:8px;height:8px;border-radius:50%;background:${color};"></div>
        </div>
        <div style="position:absolute;bottom:-2px;right:-2px;width:8px;height:8px;border-radius:50%;background:${outcomeColor};border:2px solid #080810;"></div>
      `
      el.onmouseenter = () => { const d = el.firstElementChild as HTMLElement; if(d){d.style.transform='scale(1.25)';d.style.boxShadow=`0 0 20px ${color}88`} }
      el.onmouseleave = () => { const d = el.firstElementChild as HTMLElement; if(d){d.style.transform='scale(1)';d.style.boxShadow=`0 0 12px ${color}44`} }
      el.onclick = () => {
        setSelectedOp(op)
        map.current?.flyTo({ center: [lng, lat], zoom: 6.5, duration: 1200 })
      }

      const marker = new maplibregl.Marker({ element: el }).setLngLat([lng, lat]).addTo(map.current!)
      markersRef.current.push(marker)
    })
  }, [mapReady, filteredOps])

  const flyToOp = useCallback((op: Operation) => {
    setSelectedOp(op)
    const [lng, lat] = op.location.coordinates
    map.current?.flyTo({ center: [lng, lat], zoom: 6.5, duration: 1200 })
    if (window.innerWidth < 1024) setSidebarOpen(false)
  }, [])

  // ─── LAYOUT: all absolute/fixed positioning for guaranteed dimensions ────
  return (
    <>
      {/* Filter bar — fixed band below header */}
      <div
        style={{
          position: 'fixed',
          top: HEADER_H,
          left: 0,
          right: 0,
          height: FILTER_H,
          zIndex: 30,
          background: 'rgba(8,8,16,0.95)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          display: 'flex',
          alignItems: 'center',
          overflowX: 'auto',
          paddingLeft: 12,
          paddingRight: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 'max-content' }}>
          {Object.entries(CONFLICT_LABELS).map(([id, label]) => {
            const color = id === 'all' ? '#9090b8' : (CONFLICT_COLORS[id] ?? '#9090b8')
            const isActive = activeConflict === id
            return (
              <button
                key={id}
                onClick={() => setActiveConflict(id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  padding: '6px 12px', borderRadius: 8, fontSize: 12, fontWeight: 500,
                  border: isActive ? `1px solid ${color}50` : '1px solid transparent',
                  color: isActive ? color : '#5a5a80',
                  background: isActive ? `${color}15` : 'transparent',
                  cursor: 'pointer', whiteSpace: 'nowrap', minHeight: 36,
                }}
              >
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: color, opacity: isActive ? 1 : 0.3 }} />
                {label}
              </button>
            )
          })}
          <span style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: '#5a5a80', marginLeft: 12 }}>
            {filteredOps.length} ops
          </span>
        </div>
      </div>

      {/* Main content area — fixed below header + filter bar */}
      <div
        style={{
          position: 'fixed',
          top: HEADER_H + FILTER_H,
          left: 0,
          right: 0,
          bottom: 0,
          display: 'flex',
        }}
      >
        {/* Sidebar */}
        <div
          style={{
            width: sidebarOpen ? (window.innerWidth >= 1024 ? 280 : 256) : 0,
            transition: 'width 0.3s',
            overflow: 'hidden',
            background: 'rgba(8,8,16,0.95)',
            borderRight: '1px solid rgba(255,255,255,0.06)',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div style={{ padding: 12, borderBottom: '1px solid rgba(255,255,255,0.06)', flexShrink: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 10, fontFamily: 'var(--font-mono)', color: '#5a5a80', textTransform: 'uppercase', letterSpacing: '0.15em' }}>
              <Target style={{ width: 12, height: 12, color: '#4a90f5' }} />
              Operations
            </div>
          </div>
          <div style={{ flex: 1, overflowY: 'auto' }}>
            {filteredOps.map(op => {
              const color = CONFLICT_COLORS[op.conflictId] ?? '#9090b8'
              const outcomeColor = OUTCOME_COLORS[op.outcome] ?? '#9090b8'
              const isSelected = selectedOp?.id === op.id
              return (
                <button
                  key={op.id}
                  onClick={() => flyToOp(op)}
                  style={{
                    width: '100%', textAlign: 'left', padding: 12, minHeight: 60,
                    background: isSelected ? `${color}08` : 'transparent',
                    borderLeft: `2px solid ${isSelected ? color : 'transparent'}`,
                    borderBottom: '1px solid rgba(255,255,255,0.04)',
                    cursor: 'pointer', border: 'none',
                    borderLeftWidth: 2, borderLeftStyle: 'solid',
                    borderLeftColor: isSelected ? color : 'transparent',
                    borderBottomWidth: 1, borderBottomStyle: 'solid',
                    borderBottomColor: 'rgba(255,255,255,0.04)',
                  }}
                >
                  <p style={{ fontSize: 12, fontWeight: 600, color: '#f0f0ff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{op.name}</p>
                  <p style={{ fontSize: 10, color: '#5a5a80', display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
                    <MapPin style={{ width: 10, height: 10, flexShrink: 0 }} />{op.location.name}
                  </p>
                  <div style={{ marginTop: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ fontSize: 9, fontFamily: 'var(--font-mono)', padding: '2px 6px', borderRadius: 4, background: `${color}15`, color }}>{op.conflictId.replace(/-/g, ' ').slice(0, 20)}</span>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: outcomeColor }} />
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Map area — takes remaining width, full height */}
        <div style={{ flex: 1, position: 'relative' }}>
          {/* THE MAP — position absolute, inset 0, guaranteed to fill parent */}
          <div
            ref={mapContainer}
            style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
          />

          {/* Mobile sidebar toggle */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden"
            style={{
              position: 'absolute', top: 12, left: 12, zIndex: 10,
              padding: '8px 12px', borderRadius: 12, fontSize: 12, fontWeight: 500,
              background: 'rgba(8,8,16,0.9)', border: '1px solid rgba(255,255,255,0.1)',
              backdropFilter: 'blur(12px)', color: '#d4d4d8', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 6, minHeight: 44,
            }}
          >
            <Target style={{ width: 14, height: 14, color: '#4a90f5' }} />
            {sidebarOpen ? 'Hide' : 'Ops'}
          </button>

          {/* Loading overlay */}
          {!mapReady && !mapError && (
            <div style={{ position: 'absolute', inset: 0, background: '#080810', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 5 }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ width: 40, height: 40, border: '2px solid #4a90f5', borderTopColor: 'transparent', borderRadius: '50%', animation: 'radar-spin 1s linear infinite', margin: '0 auto 16px' }} />
                <p style={{ color: '#9090b8', fontSize: 14 }}>Loading theater map…</p>
              </div>
            </div>
          )}

          {/* Error */}
          {mapError && (
            <div style={{ position: 'absolute', inset: 0, background: '#080810', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 5 }}>
              <div style={{ textAlign: 'center', maxWidth: 320, padding: 24 }}>
                <AlertTriangle style={{ width: 40, height: 40, color: '#f5a623', margin: '0 auto 16px' }} />
                <p style={{ color: '#d4d4d8', fontSize: 14, marginBottom: 8 }}>{mapError}</p>
                <button onClick={() => window.location.reload()} style={{ color: '#4a90f5', fontSize: 14, textDecoration: 'underline', background: 'none', border: 'none', cursor: 'pointer' }}>
                  Reload page
                </button>
              </div>
            </div>
          )}

          {/* Hint */}
          {!selectedOp && mapReady && (
            <div style={{
              position: 'absolute', bottom: 24, left: '50%', transform: 'translateX(-50%)', zIndex: 5,
              padding: '10px 16px', borderRadius: 12, fontSize: 12, color: '#5a5a80',
              background: 'rgba(8,8,16,0.85)', border: '1px solid rgba(255,255,255,0.06)',
              backdropFilter: 'blur(12px)', whiteSpace: 'nowrap', pointerEvents: 'none',
            }}>
              Click a marker to view operation details
            </div>
          )}

          {/* Selected operation detail panel */}
          {selectedOp && (
            <div style={{
              position: 'absolute', top: 0, right: 0, bottom: 0, width: 320,
              background: 'rgba(8,8,16,0.95)', backdropFilter: 'blur(20px)',
              borderLeft: '1px solid rgba(255,255,255,0.08)',
              overflowY: 'auto', zIndex: 10,
            }}>
              <div style={{ padding: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, marginBottom: 12 }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 10, fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.15em', color: CONFLICT_COLORS[selectedOp.conflictId], marginBottom: 4 }}>
                      {selectedOp.conflictId.replace(/-/g, ' ')}
                    </p>
                    <h2 style={{ fontSize: 14, fontWeight: 700, color: '#f0f0ff', lineHeight: 1.3 }}>{selectedOp.name}</h2>
                    <p style={{ fontSize: 10, color: '#5a5a80', marginTop: 2, display: 'flex', alignItems: 'center', gap: 4 }}>
                      <MapPin style={{ width: 10, height: 10, flexShrink: 0 }} />{selectedOp.location.name}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedOp(null)}
                    style={{ padding: 8, borderRadius: 8, color: '#5a5a80', background: 'none', border: 'none', cursor: 'pointer', minWidth: 44, minHeight: 44, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    <X style={{ width: 16, height: 16 }} />
                  </button>
                </div>

                {/* Outcome */}
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                  padding: '4px 8px', borderRadius: 4, fontSize: 10, fontFamily: 'var(--font-mono)',
                  background: `${OUTCOME_COLORS[selectedOp.outcome]}15`, color: OUTCOME_COLORS[selectedOp.outcome],
                  marginBottom: 12,
                }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: OUTCOME_COLORS[selectedOp.outcome] }} />
                  {selectedOp.outcome.replace(/_/g, ' ').toUpperCase()}
                </div>

                <p style={{ fontSize: 12, color: '#9090b8', lineHeight: 1.6, marginBottom: 16 }}>{selectedOp.description}</p>

                {/* Cost */}
                <div style={{ borderRadius: 12, padding: 12, background: 'rgba(255,255,255,0.03)', marginBottom: 12 }}>
                  <p style={{ fontSize: 10, fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.15em', color: '#4a90f5', marginBottom: 8 }}>Cost Analysis</p>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 8 }}>
                    <div>
                      <p style={{ fontSize: 9, color: '#5a5a80', textTransform: 'uppercase' }}>Attack</p>
                      <p style={{ fontSize: 14, fontWeight: 700, fontFamily: 'var(--font-mono)', color: '#10d98c' }}>{formatCost(selectedOp.analysis.costAnalysis.attackCostUsd)}</p>
                    </div>
                    <div>
                      <p style={{ fontSize: 9, color: '#5a5a80', textTransform: 'uppercase' }}>Defense</p>
                      <p style={{ fontSize: 14, fontWeight: 700, fontFamily: 'var(--font-mono)', color: '#f54a4a' }}>{formatCost(selectedOp.analysis.costAnalysis.defenseCostUsd)}</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 10, color: '#5a5a80' }}>
                    <Info style={{ width: 12, height: 12, flexShrink: 0 }} />
                    Ratio: <span style={{ color: '#f0f0ff', fontFamily: 'var(--font-mono)' }}>{selectedOp.analysis.costAnalysis.ratio}</span>
                  </div>
                </div>

                {/* Lessons */}
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 16px' }}>
                  {selectedOp.analysis.lessonsLearned.slice(0, 3).map((l, i) => (
                    <li key={i} style={{ display: 'flex', gap: 8, fontSize: 11, color: '#9090b8', marginBottom: 6 }}>
                      <span style={{ fontFamily: 'var(--font-mono)', color: '#4a90f5', flexShrink: 0, fontSize: 10, marginTop: 1 }}>{String(i+1).padStart(2,'0')}</span>
                      <span style={{ lineHeight: 1.5 }}>{l}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to={`/operations/${selectedOp.id}`}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                    width: '100%', padding: '10px 0', borderRadius: 12, fontSize: 14, fontWeight: 500,
                    background: 'rgba(74,144,245,0.1)', border: '1px solid rgba(74,144,245,0.25)', color: '#4a90f5',
                    textDecoration: 'none', minHeight: 44,
                  }}
                >
                  Full Analysis <ChevronRight style={{ width: 16, height: 16 }} />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
