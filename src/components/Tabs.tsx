import React from 'react'

type Tab = { key: string; label: string }

export default function Tabs({ tabs, active, onChange }: { tabs: Tab[]; active: string; onChange: (key: string) => void }) {
  return (
    <div className="flex items-center gap-2 bg-white/5 rounded-lg p-1">
      {tabs.map((t) => (
        <button
          key={t.key}
          onClick={() => onChange(t.key)}
          className={`px-4 py-2 rounded-md text-sm transition-all ${active === t.key ? 'bg-gradient-to-br from-primaryStart to-primaryEnd text-white' : 'text-slate-300 hover:bg-white/5'}`}
        >
          {t.label}
        </button>
      ))}
    </div>
  )
}
