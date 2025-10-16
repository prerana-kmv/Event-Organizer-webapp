import React from 'react'
import { Key } from 'lucide-react'

export default function Navbar({ onOpenOrganizer }: { onOpenOrganizer?: () => void }) {
  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 w-[94%] max-w-6xl glass rounded-xl p-3 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="text-2xl font-extrabold">Event<span className="text-cyan-400">Hub</span></div>
        <div className="text-sm text-slate-400">College single-dashboard</div>
      </div>
      <div className="flex items-center gap-2">
        <button onClick={onOpenOrganizer} className="px-3 py-2 rounded-md bg-gradient-to-br from-primaryStart to-primaryEnd text-white flex items-center gap-2">
          <Key size={16} /> Organizer
        </button>
      </div>
    </div>
  )
}
