import { type ReactNode } from 'react'

interface Props {
  children: ReactNode
  className?: string
  hover?: boolean
  onClick?: () => void
  accentColor?: string
}

export default function GlassCard({ children, className = '', hover = true, onClick, accentColor }: Props) {
  return (
    <div
      onClick={onClick}
      className={`glass-card p-6 md:p-8 ${hover ? 'hover-glow' : ''} ${className}`}
      style={accentColor ? { borderColor: `${accentColor}30` } : undefined}
    >
      {accentColor && (
        <div
          className="h-px rounded-full -mx-6 md:-mx-8 -mt-6 md:-mt-8 mb-5"
          style={{ background: `linear-gradient(90deg, ${accentColor}70, transparent)` }}
        />
      )}
      {children}
    </div>
  )
}
