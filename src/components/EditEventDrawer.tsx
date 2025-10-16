import React, { useState, useEffect } from 'react'
import { Event } from '../types'
import { mockApi } from '../services/mockApi'
import Button from './Button'
import Drawer from './Drawer'

type Props = { open: boolean; onClose: () => void; event?: Event; onSuccess?: () => void }

export default function EditEventDrawer({ open, onClose, event, onSuccess }: Props) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [venue, setVenue] = useState('')
  const [startTime, setStartTime] = useState('')
  const [endTime, setEndTime] = useState('')
  const [capacity, setCapacity] = useState('1')
  const [coverUrl, setCoverUrl] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (event) {
      setTitle(event.title)
      setDescription(event.description)
      setVenue(event.venue)
      setStartTime(new Date(event.startTime).toISOString().slice(0, 16))
      setEndTime(new Date(event.endTime).toISOString().slice(0, 16))
      setCapacity(String(event.capacity))
      setCoverUrl(event.coverUrl || '')
    }
  }, [event])

  async function save() {
    if (!event) return
    setLoading(true)
    await mockApi.updateEvent(event.id, {
      title,
      description,
      venue,
      startTime: new Date(startTime).toISOString(),
      endTime: new Date(endTime).toISOString(),
      capacity: parseInt(capacity, 10),
      coverUrl: coverUrl || undefined
    })
    setLoading(false)
    onSuccess?.()
    onClose()
  }

  return (
    <Drawer open={open} onClose={onClose}>
      <h3 className="text-xl font-bold mb-4">Edit Event</h3>
      <div className="space-y-3">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" className="w-full p-3 rounded-md bg-white/5 border border-white/10 text-slate-100" />
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" rows={3} className="w-full p-3 rounded-md bg-white/5 border border-white/10 text-slate-100" />
        <input value={venue} onChange={(e) => setVenue(e.target.value)} placeholder="Venue" className="w-full p-3 rounded-md bg-white/5 border border-white/10 text-slate-100" />
        <div className="grid grid-cols-2 gap-3">
          <input type="datetime-local" value={startTime} onChange={(e) => setStartTime(e.target.value)} className="p-3 rounded-md bg-white/5 border border-white/10 text-slate-100" />
          <input type="datetime-local" value={endTime} onChange={(e) => setEndTime(e.target.value)} className="p-3 rounded-md bg-white/5 border border-white/10 text-slate-100" />
        </div>
        <input value={capacity} onChange={(e) => setCapacity(e.target.value)} type="number" placeholder="Capacity" className="w-full p-3 rounded-md bg-white/5 border border-white/10 text-slate-100" />
        <input value={coverUrl} onChange={(e) => setCoverUrl(e.target.value)} placeholder="Cover URL (optional)" className="w-full p-3 rounded-md bg-white/5 border border-white/10 text-slate-100" />
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={save} disabled={loading}>
            {loading ? 'Saving...' : 'Save'}
          </Button>
        </div>
      </div>
    </Drawer>
  )
}
