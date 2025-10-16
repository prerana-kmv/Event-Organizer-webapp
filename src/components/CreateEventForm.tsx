import React, { useState } from 'react'
import { mockApi } from '../services/mockApi'
import { Event } from '../types'
import Button from './Button'

export default function CreateEventForm({ 
  organizerId,
  onSuccess 
}: { 
  organizerId: string;
  onSuccess?: () => void 
}) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [venue, setVenue] = useState('')
  const [startTime, setStartTime] = useState('')
  const [endTime, setEndTime] = useState('')
  const [capacity, setCapacity] = useState('50')
  const [coverUrl, setCoverUrl] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit() {
    setLoading(true)
    const payload: Partial<Event> = {
      title,
      description,
      venue,
      startTime: new Date(startTime).toISOString(),
      endTime: new Date(endTime).toISOString(),
      capacity: parseInt(capacity, 10),
      coverUrl: coverUrl || undefined,
      status: 'draft',
      organizerId
    }
    await mockApi.createEvent(payload)
    setLoading(false)
    onSuccess?.()
  }

  return (
    <div className="space-y-3">
      <h3 className="text-lg font-bold">Create Event</h3>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" className="w-full p-3 rounded-md bg-white/5 border border-white/10 text-slate-100" />
      <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description (max 600 chars)" rows={3} className="w-full p-3 rounded-md bg-white/5 border border-white/10 text-slate-100" />
      <input value={venue} onChange={(e) => setVenue(e.target.value)} placeholder="Venue" className="w-full p-3 rounded-md bg-white/5 border border-white/10 text-slate-100" />
      <div className="grid grid-cols-2 gap-3">
        <input type="datetime-local" value={startTime} onChange={(e) => setStartTime(e.target.value)} className="p-3 rounded-md bg-white/5 border border-white/10 text-slate-100" />
        <input type="datetime-local" value={endTime} onChange={(e) => setEndTime(e.target.value)} className="p-3 rounded-md bg-white/5 border border-white/10 text-slate-100" />
      </div>
      <input value={capacity} onChange={(e) => setCapacity(e.target.value)} placeholder="Capacity" type="number" className="w-full p-3 rounded-md bg-white/5 border border-white/10 text-slate-100" />
      <input value={coverUrl} onChange={(e) => setCoverUrl(e.target.value)} placeholder="Cover URL (optional)" className="w-full p-3 rounded-md bg-white/5 border border-white/10 text-slate-100" />
      <Button onClick={submit} disabled={loading}>
        {loading ? 'Creating...' : 'Create Draft'}
      </Button>
    </div>
  )
}
