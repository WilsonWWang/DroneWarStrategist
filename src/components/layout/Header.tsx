import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { path: '/map',        label: 'Theater Map' },
  { path: '/drones',     label: 'Drones' },
  { path: '/operations', label: 'Operations' },
  { path: '/analysis',   label: 'Analysis' },
  { path: '/about',      label: 'About' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMobileOpen(false) }, [location])

  return (
    <header
      className="fixed top-0 left-0 right-0 z-[100] transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(8,8,16,0.92)' : 'rgba(8,8,16,0.6)',
        backdropFilter: 'blur(20px) saturate(180%)',
        WebkitBackdropFilter: 'blur(20px) saturate(180%)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        paddingTop: 'env(safe-area-inset-top, 0px)',
      }}
    >
      <div
        className="flex items-center justify-between gap-4 md:grid md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-center md:gap-x-6 lg:gap-x-10 xl:gap-x-14 2xl:gap-x-20"
        style={{
          maxWidth: 1600,
          marginLeft: 'auto',
          marginRight: 'auto',
          minHeight: 64,
          paddingLeft: 'max(16px, env(safe-area-inset-left))',
          paddingRight: 'max(16px, env(safe-area-inset-right))',
          paddingTop: 10,
          paddingBottom: 10,
        }}
      >
        <Link
          to="/"
          className="flex items-center gap-2.5 shrink-0 justify-self-start rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080810]"
        >
          <svg viewBox="0 0 28 28" fill="none" className="w-7 h-7 shrink-0" aria-hidden>
            <circle cx="14" cy="14" r="3.5" fill="#4a90f5" />
            <rect x="3" y="12" width="22" height="4" rx="2" fill="#4a90f5" opacity="0.7" />
            <rect x="12" y="3" width="4" height="22" rx="2" fill="#4a90f5" opacity="0.7" />
            <circle cx="5" cy="5" r="2.5" fill="#4a90f5" opacity="0.4" />
            <circle cx="23" cy="5" r="2.5" fill="#4a90f5" opacity="0.4" />
            <circle cx="5" cy="23" r="2.5" fill="#4a90f5" opacity="0.4" />
            <circle cx="23" cy="23" r="2.5" fill="#4a90f5" opacity="0.4" />
          </svg>
          <span className="text-base md:text-[17px] font-extrabold tracking-tight text-white whitespace-nowrap">
            DRONEWAR<span className="text-accent-blue font-semibold ml-1">Strategist</span>
          </span>
        </Link>

        <nav
          className="hidden md:flex items-center justify-center justify-self-center flex-wrap gap-x-5 gap-y-2 lg:gap-x-7 xl:gap-x-9 2xl:gap-x-11 min-w-0 px-2 lg:px-4"
          aria-label="Main"
        >
          {navLinks.map(link => {
            const active = location.pathname === link.path ||
              (link.path !== '/' && location.pathname.startsWith(link.path))
            return (
              <Link
                key={link.path}
                to={link.path}
                aria-current={active ? 'page' : undefined}
                className={`relative px-5 py-2.5 lg:px-6 xl:px-7 rounded-xl text-[14px] lg:text-[15px] font-semibold transition-colors whitespace-nowrap min-h-[44px] flex items-center ${
                  active ? 'text-white' : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {active && (
                  <motion.div
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-xl"
                    style={{
                      background: 'rgba(74,144,245,0.22)',
                      border: '2px solid rgba(74,144,245,0.45)',
                      boxShadow: '0 0 20px rgba(74,144,245,0.12)',
                    }}
                    transition={{ type: 'spring', bounce: 0.15, duration: 0.4 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center justify-end gap-3 shrink-0 justify-self-end">
          <span className="hidden xl:inline text-[10px] font-mono uppercase tracking-[0.18em] text-zinc-400 border-2 border-zinc-600/80 rounded-lg px-3 py-1.5 whitespace-nowrap font-semibold">
            UNCLASSIFIED
          </span>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-zinc-300 hover:text-white hover:bg-white/8 transition-colors"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden border-t border-zinc-800"
            style={{ background: 'rgba(8,8,16,0.98)' }}
          >
            <nav className="flex flex-col p-3 gap-2"
              style={{ paddingBottom: 'max(12px, env(safe-area-inset-bottom))' }}
              aria-label="Mobile main"
            >
              {navLinks.map(link => {
                const active = location.pathname === link.path ||
                  (link.path !== '/' && location.pathname.startsWith(link.path))
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`px-4 py-3.5 rounded-xl text-base font-semibold transition-colors min-h-[48px] flex items-center ${
                      active
                        ? 'text-white bg-accent-blue/18 border-2 border-accent-blue/45 shadow-[0_0_20px_rgba(74,144,245,0.12)]'
                        : 'text-zinc-300 border border-transparent active:bg-white/8'
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
