import React, { useState } from 'react'
import { EventsProvider, useEventsContext } from '../state/EventsContext'
import { useModal } from '../hooks/useModal'
import Navbar from '../components/Navbar'
import Tabs from '../components/Tabs'
import EventCard from '../components/EventCard'
import RegisterModal from '../components/RegisterModal'
import OrganizerPanel from '../components/OrganizerPanel'
import EventDetails from './EventDetails'
import OrganizerAuth from './OrganizerAuth'
import { isOngoing, isUpcoming } from '../utils/time'
import dayjs from 'dayjs'

function Inner() {
  const { events, loading, reload } = useEventsContext()
  const [tab, setTab] = useState<'ongoing' | 'upcoming'>('ongoing')
  const registerModal = useModal()
  const [registerEventId, setRegisterEventId] = useState<string | undefined>()
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null)
  const [showOrganizerAuth, setShowOrganizerAuth] = useState(false)
  const [organizerId, setOrganizerId] = useState<string | null>(null)

  const now = dayjs()
  const filtered = events.filter((e) => {
    if (e.status !== 'published') return false
    return tab === 'ongoing' ? isOngoing(e, now) : isUpcoming(e, now)
  })

  function handleRegister(eventId: string) {
    setRegisterEventId(eventId)
    registerModal.openModal()
  }

  function handleEventClick(eventId: string) {
    setSelectedEventId(eventId)
  }

  function handleOrganizerClick() {
    setShowOrganizerAuth(true)
  }

  function handleAuthSuccess(orgId: string) {
    setOrganizerId(orgId)
    setShowOrganizerAuth(false)
  }

  if (showOrganizerAuth) {
    return <OrganizerAuth onSuccess={handleAuthSuccess} onBack={() => setShowOrganizerAuth(false)} />
  }

  if (selectedEventId) {
    return <EventDetails eventId={selectedEventId} onBack={() => setSelectedEventId(null)} />
  }

  return (
    <div className="min-h-screen pt-28 px-4 pb-12">
      <Navbar onOpenOrganizer={handleOrganizerClick} />
      <div className="max-w-6xl mx-auto">
        <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <h1 className="text-4xl font-extrabold">Explore Events</h1>
          <Tabs
            tabs={[
              { key: 'ongoing', label: 'Ongoing' },
              { key: 'upcoming', label: 'Upcoming' }
            ]}
            active={tab}
            onChange={(k) => setTab(k as 'ongoing' | 'upcoming')}
          />
        </div>

        {loading ? (
          <div className="text-center py-12 text-slate-400">Loading events...</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-12 text-slate-400">No {tab} events at the moment.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((e) => (
              <EventCard key={e.id} event={e} onClick={() => handleEventClick(e.id)} onRegister={() => handleRegister(e.id)} />
            ))}
          </div>
        )}

        {organizerId && <OrganizerPanel />}
      </div>

      <RegisterModal
        open={registerModal.open}
        onClose={() => {
          registerModal.closeModal()
          reload()
        }}
        eventId={registerEventId}
      />
    </div>
  )
}

export default function Dashboard() {
  return (
    <EventsProvider>
      <Inner />
    </EventsProvider>
  )
}

