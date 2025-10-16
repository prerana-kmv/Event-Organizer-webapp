import React from 'react'

type ProgressProps = { value: number; max: number }

export default function Progress({ value, max }: ProgressProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100))
  return (
    <div className="relative w-full h-2 bg-white/5 rounded-full overflow-hidden">
      <div style={{ width: `${pct}%` }} className="absolute inset-y-0 left-0 bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full transition-all" />
    </div>
  )
}
