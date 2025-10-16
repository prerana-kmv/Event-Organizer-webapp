import React from 'react'

type ModalProps = { open: boolean; onClose: () => void; children: React.ReactNode }

export default function Modal({ open, onClose, children }: ModalProps) {
  if (!open) return null
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="glass rounded-xl p-6 z-10 max-w-xl w-full mx-4 shadow-2xl">{children}</div>
    </div>
  )
}
