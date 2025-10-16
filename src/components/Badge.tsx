import React from 'react'

type BadgeProps = { variant: 'success' | 'info' | 'neutral' | 'draft'; children: React.ReactNode }

export default function Badge({ variant, children }: BadgeProps) {
  const colors = {
    success: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/20',
    info: 'bg-sky-500/20 text-sky-300 border-sky-400/20',
    neutral: 'bg-zinc-500/20 text-zinc-300 border-zinc-400/20',
    draft: 'bg-neutral-600/20 text-neutral-300 border-neutral-500/20'
  }
  return <span className={`inline-block px-2 py-0.5 rounded-full text-xs border ${colors[variant]}`}>{children}</span>
}
