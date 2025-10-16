import React, { useState, useEffect } from 'react'
import { Event } from '../types'
import { useEventsContext } from '../state/EventsContext'
import { mockApi } from '../services/mockApi'
import CreateEventForm from './CreateEventForm'
import EditEventDrawer from './EditEventDrawer'
import Badge from './Badge'
import Button from './Button'
import { Pencil, Trash2, Eye } from 'lucide-react'

export default function OrganizerPanel() {
  const { events, reload } = useEventsContext()
  const [editEvent, setEditEvent] = useState<Event | undefined>()
  const [editOpen, setEditOpen] = useState(false)
  const [organizerId, setOrganizerId] = useState<string | null>(null)

  useEffect(() => {
    async function loadSession() {
      const session = await mockApi.getOrganizerSession()
      if (session.organizerId) {
        setOrganizerId(session.organizerId)
      }
    }
    loadSession()
  }, [])

  // Filter events by organizerId
  const myEvents = events.filter((e) => e.organizerId === organizerId)
  const drafts = myEvents.filter((e) => e.status === 'draft')
  const published = myEvents.filter((e) => e.status === 'published')

  async function togglePublish(event: Event) {
    await mockApi.publishEvent(event.id, event.status === 'draft')
    reload()
  }

  async function deleteEvent(event: Event) {
    if (event.status !== 'draft') return
    await mockApi.deleteEvent(event.id)
    reload()
  }

  function openEdit(event: Event) {
    setEditEvent(event)
    setEditOpen(true)
  }

  return (
    <div className="mt-8 glass rounded-xl p-6 shadow-[0_0_20px_rgba(147,51,234,0.3)] border border-magenta/20">
      <h2 className="text-2xl font-bold mb-4 text-magenta">🎛️ Organizer Panel</h2>
      <CreateEventForm
        onSuccess={() => {
          reload()
        }}
        organizerId={organizerId || ''}
      />
      <hr className="my-6 border-white/10" />
      <h3 className="text-lg font-bold mb-3">Manage Events</h3>
      {myEvents.length === 0 ? (
        <div className="text-center py-8 text-slate-400">
          <p>You haven't created any events yet.</p>
          <p className="text-sm mt-2">Create your first event above!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {drafts.map((e) => (
            <div key={e.id} className="flex items-center justify-between bg-white/5 p-3 rounded-md">
              <div>
                <div className="font-semibold">{e.title}</div>
                <Badge variant="draft">Draft</Badge>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="secondary" onClick={() => openEdit(e)}>
                  <Pencil size={14} />
                </Button>
                <Button size="sm" variant="secondary" onClick={() => togglePublish(e)}>
                  Publish
                </Button>
                <Button size="sm" variant="ghost" onClick={() => deleteEvent(e)}>
                  <Trash2 size={14} />
                </Button>
              </div>
            </div>
          ))}
          {published.map((e) => (
            <div key={e.id} className="flex items-center justify-between bg-white/5 p-3 rounded-md">
              <div>
                <div className="font-semibold">{e.title}</div>
                <Badge variant="success">Live</Badge>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="secondary" onClick={() => openEdit(e)}>
                  <Pencil size={14} />
                </Button>
                <Button size="sm" variant="ghost" onClick={() => togglePublish(e)}>
                  Unpublish
                </Button>
                <Button size="sm" variant="ghost">
                  <Eye size={14} /> Registrations
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
      <EditEventDrawer
        open={editOpen}
        onClose={() => {
          setEditOpen(false)
          setEditEvent(undefined)
        }}
        event={editEvent}
        onSuccess={() => {
          reload()
        }}
      />
    </div>
  )
}
