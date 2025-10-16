import React, { useState } from 'react'
import { validateName, validateEmail, validatePhone, validateStudentId } from '../utils/validators'
import { mockApi } from '../services/mockApi'

export default function RegisterModal({ open, onClose, eventId }: { open: boolean; onClose: () => void; eventId?: string }) {
  const [step, setStep] = useState(1)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [studentId, setStudentId] = useState('')
  const [loading, setLoading] = useState(false)
  const [successRef, setSuccessRef] = useState<string | null>(null)

  async function submit() {
    if (!eventId) return
    if (!validateName(name) || !validateEmail(email) || !validatePhone(phone) || !validateStudentId(studentId)) return
    setLoading(true)
    const reg = await mockApi.registerForEvent(eventId, { name, email, phone, studentId })
    setLoading(false)
    setSuccessRef(reg.id)
    setStep(2)
  }

  if (!open) return null
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="glass p-6 rounded-xl w-[520px] z-10">
        {step === 1 ? (
          <div>
            <h3 className="text-xl font-bold">Register</h3>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} className="p-3 rounded-md bg-transparent border border-white/5" />
              <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="p-3 rounded-md bg-transparent border border-white/5" />
              <input placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} className="p-3 rounded-md bg-transparent border border-white/5" />
              <input placeholder="Student ID" value={studentId} onChange={(e) => setStudentId(e.target.value)} className="p-3 rounded-md bg-transparent border border-white/5" />
            </div>
            <div className="mt-4 flex justify-end">
              <button onClick={submit} disabled={loading} className="px-4 py-2 rounded-md bg-gradient-to-br from-primaryStart to-primaryEnd text-white">Next</button>
            </div>
          </div>
        ) : (
          <div>
            <h3 className="text-xl font-bold">Success</h3>
            <p className="mt-2 text-slate-300">Your registration is complete. Reference: {successRef}</p>
            <div className="mt-4 flex justify-end">
              <button onClick={onClose} className="px-4 py-2 rounded-md bg-white/6">Close</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
