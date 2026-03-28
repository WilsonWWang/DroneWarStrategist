import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/layout/Header.tsx'
import Footer from './components/layout/Footer.tsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'instant' : 'smooth' })
  }, [pathname])
  return null
}

const Landing = lazy(() => import('./pages/Landing.tsx'))
const MapPage = lazy(() => import('./pages/MapPage.tsx'))
const DroneDatabasePage = lazy(() => import('./pages/DroneDatabasePage.tsx'))
const OperationsPage = lazy(() => import('./pages/OperationsPage.tsx'))
const OperationDetailPage = lazy(() => import('./pages/OperationDetailPage.tsx'))
const AnalysisPage = lazy(() => import('./pages/AnalysisPage.tsx'))
const AboutPage = lazy(() => import('./pages/AboutPage.tsx'))

function LoadingFallback() {
  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-accent-blue border-t-transparent rounded-full animate-spin" />
    </div>
  )
}

export default function App() {
  const location = useLocation()
  const isFullscreen = location.pathname === '/map'
  const isDetailPage = location.pathname.startsWith('/operations/')

  return (
    <div className="min-h-screen bg-bg-primary" style={{ overflowX: 'hidden' }}>
      <ScrollToTop />
      <Header />
      <Suspense fallback={<LoadingFallback />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Landing />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/drones" element={<DroneDatabasePage />} />
          <Route path="/operations" element={<OperationsPage />} />
          <Route path="/operations/:id" element={<OperationDetailPage />} />
          <Route path="/analysis" element={<AnalysisPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </Suspense>
      {!isFullscreen && !isDetailPage && <Footer />}
    </div>
  )
}
