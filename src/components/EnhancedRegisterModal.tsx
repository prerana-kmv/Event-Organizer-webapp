import React, { useState } from 'react'
import { Event } from '../types'
import { mockApi } from '../services/mockApi'
import { validateName, validateEmail } from '../utils/validators'
import Modal from './Modal'
import Button from './Button'
import { Upload, CheckCircle, QrCode } from 'lucide-react'

type Props = {
  open: boolean
  onClose: () => void
  event: Event
}

export default function EnhancedRegisterModal({ open, onClose, event }: Props) {
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [successRef, setSuccessRef] = useState<string | null>(null)

  // Team fields
  const [teamName, setTeamName] = useState('')
  const [teamMembers, setTeamMembers] = useState<Array<{ name: string; usn: string; email: string }>>([
    { name: '', usn: '', email: '' }
  ])

  // Individual fields
  const [name, setName] = useState('')
  const [usn, setUsn] = useState('')
  const [email, setEmail] = useState('')

  // Payment
  const [paymentScreenshot, setPaymentScreenshot] = useState<string | null>(null)
  const [fileName, setFileName] = useState('')

  const isTeamEvent = event.eventType === 'team'
  const teamSize = event.teamSize || 1

  function addTeamMember() {
    if (teamMembers.length < teamSize) {
      setTeamMembers([...teamMembers, { name: '', usn: '', email: '' }])
    }
  }

  function updateTeamMember(index: number, field: string, value: string) {
    const updated = [...teamMembers]
    updated[index] = { ...updated[index], [field]: value }
    setTeamMembers(updated)
  }

  function removeTeamMember(index: number) {
    if (teamMembers.length > 1) {
      setTeamMembers(teamMembers.filter((_, i) => i !== index))
    }
  }

  function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) {
      setFileName(file.name)
      const reader = new FileReader()
      reader.onload = () => {
        setPaymentScreenshot(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  function validateForm() {
    if (isTeamEvent) {
      if (!teamName.trim()) return false
      for (const member of teamMembers) {
        if (!validateName(member.name) || !member.usn.trim() || !validateEmail(member.email)) {
          return false
        }
      }
    } else {
      if (!validateName(name) || !usn.trim() || !validateEmail(email)) {
        return false
      }
    }
    if (event.registrationFee && event.registrationFee > 0 && !paymentScreenshot) {
      return false
    }
    return true
  }

  async function submit() {
    if (!validateForm()) return
    setLoading(true)

    const payload = {
      name: isTeamEvent ? teamName : name,
      email: isTeamEvent ? teamMembers[0].email : email,
      phone: '0000000000', // placeholder
      studentId: isTeamEvent ? teamMembers[0].usn : usn,
      teamName: isTeamEvent ? teamName : undefined,
      teamMembers: isTeamEvent ? teamMembers : undefined,
      paymentScreenshot: paymentScreenshot || undefined
    }

    const reg = await mockApi.registerForEvent(event.id, payload)
    setLoading(false)
    setSuccessRef(reg.id)
    setStep(2)
  }

  function reset() {
    setStep(1)
    setTeamName('')
    setTeamMembers([{ name: '', usn: '', email: '' }])
    setName('')
    setUsn('')
    setEmail('')
    setPaymentScreenshot(null)
    setFileName('')
    setSuccessRef(null)
  }

  function handleClose() {
    reset()
    onClose()
  }

  if (!open) return null

  return (
    <Modal open={open} onClose={handleClose}>
      {step === 1 ? (
        <div className="space-y-4">
          <h3 className="text-2xl font-bold">Register for {event.title}</h3>
          <p className="text-sm text-slate-400">
            {isTeamEvent ? `Team event (${teamSize} members)` : 'Individual event'} • Fee: ₹
            {event.registrationFee || 0}
          </p>

          <div className="max-h-[60vh] overflow-y-auto pr-2 space-y-4">
            {isTeamEvent ? (
              <>
                <div>
                  <label className="block text-sm font-medium mb-2">Team Name</label>
                  <input
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    placeholder="Enter team name"
                    className="w-full p-3 rounded-md bg-white/5 border border-white/10 text-slate-100 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none"
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="block text-sm font-medium">Team Members ({teamMembers.length}/{teamSize})</label>
                    {teamMembers.length < teamSize && (
                      <button
                        onClick={addTeamMember}
                        className="text-xs text-cyan-400 hover:text-cyan-300"
                      >
                        + Add Member
                      </button>
                    )}
                  </div>

                  {teamMembers.map((member, index) => (
                    <div key={index} className="glass p-4 rounded-lg space-y-2">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-semibold">Member {index + 1}</span>
                        {teamMembers.length > 1 && (
                          <button
                            onClick={() => removeTeamMember(index)}
                            className="text-xs text-rose-400 hover:text-rose-300"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                      <input
                        value={member.name}
                        onChange={(e) => updateTeamMember(index, 'name', e.target.value)}
                        placeholder="Full Name"
                        className="w-full p-2 rounded-md bg-white/5 border border-white/10 text-slate-100 text-sm"
                      />
                      <input
                        value={member.usn}
                        onChange={(e) => updateTeamMember(index, 'usn', e.target.value)}
                        placeholder="USN"
                        className="w-full p-2 rounded-md bg-white/5 border border-white/10 text-slate-100 text-sm"
                      />
                      <input
                        value={member.email}
                        onChange={(e) => updateTeamMember(index, 'email', e.target.value)}
                        placeholder="Email"
                        type="email"
                        className="w-full p-2 rounded-md bg-white/5 border border-white/10 text-slate-100 text-sm"
                      />
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name</label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full p-3 rounded-md bg-white/5 border border-white/10 text-slate-100 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">USN</label>
                  <input
                    value={usn}
                    onChange={(e) => setUsn(e.target.value)}
                    placeholder="Enter your USN"
                    className="w-full p-3 rounded-md bg-white/5 border border-white/10 text-slate-100 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your.email@college.edu"
                    type="email"
                    className="w-full p-3 rounded-md bg-white/5 border border-white/10 text-slate-100 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none"
                  />
                </div>
              </>
            )}

            {event.registrationFee && event.registrationFee > 0 && (
              <div className="glass p-4 rounded-lg space-y-3">
                <div className="flex items-center gap-2 text-lg font-bold">
                  <QrCode className="text-cyan-400" size={20} />
                  Payment
                </div>
                <p className="text-sm text-slate-400">
                  Scan the QR code below and upload the transaction screenshot
                </p>

                {/* QR Code Placeholder */}
                <div className="bg-white p-4 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <QrCode className="mx-auto mb-2" size={120} />
                    <p className="text-xs text-slate-600">UPI Payment QR Code</p>
                    <p className="text-xs font-mono text-slate-700">event@upi</p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Upload Transaction Screenshot</label>
                  <label className="flex items-center justify-center gap-2 w-full p-4 border-2 border-dashed border-white/20 rounded-lg hover:border-cyan-400 cursor-pointer transition-colors">
                    <Upload size={20} className="text-cyan-400" />
                    <span className="text-sm">{fileName || 'Choose file...'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                  {paymentScreenshot && (
                    <div className="mt-2 flex items-center gap-2 text-sm text-emerald-400">
                      <CheckCircle size={16} /> Screenshot uploaded
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t border-white/10">
            <Button variant="secondary" onClick={handleClose}>
              Cancel
            </Button>
            <Button onClick={submit} disabled={loading || !validateForm()}>
              {loading ? 'Submitting...' : 'Submit Registration'}
            </Button>
          </div>
        </div>
      ) : (
        <div className="text-center space-y-4 py-6">
          <div className="flex justify-center">
            <CheckCircle className="text-emerald-400" size={64} />
          </div>
          <h3 className="text-2xl font-bold">Registration Successful!</h3>
          <p className="text-slate-300">
            Your registration has been confirmed. Your reference ID is:
          </p>
          <div className="glass p-4 rounded-lg">
            <code className="text-lg font-mono text-cyan-400">{successRef}</code>
          </div>
          <p className="text-sm text-slate-400">Please save this reference ID for future correspondence.</p>
          <Button onClick={handleClose}>Close</Button>
        </div>
      )}
    </Modal>
  )
}
