import React from 'react'

type DrawerProps = { open: boolean; onClose: () => void; children: React.ReactNode }

export default function Drawer({ open, onClose, children }: DrawerProps) {
  if (!open) return null
  return (
    <div className="fixed inset-0 flex items-end sm:items-center justify-center z-50">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="glass rounded-t-xl sm:rounded-xl p-6 z-10 max-w-3xl w-full mx-4 shadow-2xl max-h-[90vh] overflow-y-auto">{children}</div>
    </div>
  )
}
