import React from 'react'

type PanelProps = { children: React.ReactNode; className?: string }

export default function Panel({ children, className = '' }: PanelProps) {
  return <div className={`glass rounded-xl p-6 shadow-glass ${className}`}>{children}</div>
}
