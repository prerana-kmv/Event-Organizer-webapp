import React, { useState } from 'react'
import { useOrganizerMode } from '../hooks/useOrganizerMode'

export default function PassKeyModal({ open, onClose, onSuccess }: { open: boolean; onClose: () => void; onSuccess?: () => void }) {
  const [key, setKey] = useState('')
  const [error, setError] = useState<string | null>(null)
  const { unlock } = useOrganizerMode()

  async function submit() {
    const res = await unlock(key)
    if (res.active) {
      onSuccess?.()
      onClose()
    } else {
      setError('Invalid pass key')
    }
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="glass p-6 rounded-xl w-[420px] z-10">
        <h3 className="text-xl font-bold">Organizer Pass Key</h3>
        <p className="text-sm text-slate-400 mt-2">Enter your organizer key to unlock the panel.</p>
        <input value={key} onChange={(e) => setKey(e.target.value)} className="w-full mt-4 p-3 rounded-md bg-transparent border border-white/5" placeholder="Pass key" />
        {error && <div className="text-sm text-rose-400 mt-2">{error}</div>}
        <div className="mt-4 flex justify-end">
          <button onClick={submit} className="px-4 py-2 rounded-md bg-gradient-to-br from-primaryStart to-primaryEnd text-white">Unlock</button>
        </div>
      </div>
    </div>
  )
}
