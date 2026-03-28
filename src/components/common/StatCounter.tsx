import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

interface Props {
  end: number
  prefix?: string
  suffix?: string
  duration?: number
  label?: string
  className?: string
}

export default function StatCounter({ end, prefix = '', suffix = '', duration = 2000, label, className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return
    const startTime = Date.now()
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * end))
      if (progress >= 1) clearInterval(timer)
    }, 16)
    return () => clearInterval(timer)
  }, [isInView, end, duration])

  return (
    <div ref={ref}>
      <div className={className || 'text-4xl md:text-5xl font-bold font-mono text-text-primary'}>
        {prefix}{count.toLocaleString()}{suffix}
      </div>
      {label && <div className="mt-2 text-sm text-text-tertiary uppercase tracking-wider">{label}</div>}
    </div>
  )
}
