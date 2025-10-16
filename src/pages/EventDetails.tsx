import React, { useState, useEffect } from 'react'
import { useEventsContext } from '../state/EventsContext'
import { Event } from '../types'
import { ArrowLeft, Calendar, MapPin, Users, IndianRupee, Trophy, Clock } from 'lucide-react'
import dayjs from 'dayjs'
import Button from '../components/Button'
import Badge from '../components/Badge'
import EnhancedRegisterModal from '../components/EnhancedRegisterModal'
import { useModal } from '../hooks/useModal'

type Props = {
  eventId: string
  onBack: () => void
}

export default function EventDetails({ eventId, onBack }: Props) {
  const { events } = useEventsContext()
  const [event, setEvent] = useState<Event | null>(null)
  const registerModal = useModal()

  useEffect(() => {
    const found = events.find((e) => e.id === eventId)
    setEvent(found || null)
  }, [eventId, events])

  if (!event) {
    return (
      <div className="min-h-screen pt-28 px-4">
        <div className="max-w-4xl mx-auto">
          <Button variant="ghost" onClick={onBack}>
            <ArrowLeft size={16} /> Back
          </Button>
          <div className="text-center py-12 text-slate-400">Event not found</div>
        </div>
      </div>
    )
  }

  const seatsLeft = event.capacity - event.seatsTaken
  const isFull = seatsLeft <= 0

  return (
    <div className="min-h-screen pt-28 px-4 pb-12">
      <div className="max-w-4xl mx-auto">
        <Button variant="ghost" onClick={onBack} className="mb-6">
          <ArrowLeft size={16} className="mr-2" /> Back to Events
        </Button>

        {/* Poster/Cover */}
        <div className="glass rounded-xl overflow-hidden shadow-glass mb-6">
          <div
            className="h-96 bg-slate-700 bg-cover bg-center relative"
            style={{ backgroundImage: `url(${event.posterUrl || event.coverUrl})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="flex items-center gap-2 mb-3">
                <Badge variant={event.status === 'published' ? 'success' : 'draft'}>
                  {event.status === 'published' ? 'Live' : 'Draft'}
                </Badge>
                {event.eventType && (
                  <Badge variant="info">{event.eventType === 'team' ? 'Team Event' : 'Individual Event'}</Badge>
                )}
              </div>
              <h1 className="text-5xl font-extrabold text-white mb-2">{event.title}</h1>
            </div>
          </div>
        </div>

        {/* Event Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Left Column */}
          <div className="glass rounded-xl p-6 shadow-glass space-y-4">
            <div className="flex items-start gap-3">
              <Calendar className="text-cyan-400 mt-1" size={20} />
              <div>
                <div className="text-sm text-slate-400">Date & Time</div>
                <div className="font-semibold">{dayjs(event.startTime).format('MMM D, YYYY')}</div>
                <div className="text-sm text-slate-300">
                  {dayjs(event.startTime).format('h:mm A')} - {dayjs(event.endTime).format('h:mm A')}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="text-cyan-400 mt-1" size={20} />
              <div>
                <div className="text-sm text-slate-400">Venue</div>
                <div className="font-semibold">{event.venue}</div>
              </div>
            </div>

            {event.teamSize && (
              <div className="flex items-start gap-3">
                <Users className="text-cyan-400 mt-1" size={20} />
                <div>
                  <div className="text-sm text-slate-400">Team Size</div>
                  <div className="font-semibold">{event.teamSize} members per team</div>
                </div>
              </div>
            )}

            {event.registrationFee !== undefined && (
              <div className="flex items-start gap-3">
                <IndianRupee className="text-cyan-400 mt-1" size={20} />
                <div>
                  <div className="text-sm text-slate-400">Registration Fee</div>
                  <div className="font-semibold">₹{event.registrationFee}</div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column */}
          <div className="glass rounded-xl p-6 shadow-glass space-y-4">
            {event.prize && (
              <div className="flex items-start gap-3">
                <Trophy className="text-yellow-400 mt-1" size={20} />
                <div>
                  <div className="text-sm text-slate-400">Prize</div>
                  <div className="font-semibold text-yellow-400">{event.prize}</div>
                </div>
              </div>
            )}

            <div className="flex items-start gap-3">
              <Clock className="text-cyan-400 mt-1" size={20} />
              <div>
                <div className="text-sm text-slate-400">Seats Available</div>
                <div className="font-semibold">
                  {seatsLeft} of {event.capacity} seats remaining
                </div>
                <div className="mt-2 w-full bg-white/5 rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all"
                    style={{ width: `${((event.capacity - seatsLeft) / event.capacity) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="glass rounded-xl p-6 shadow-glass mb-6">
          <h2 className="text-2xl font-bold mb-4">About the Event</h2>
          <p className="text-slate-300 leading-relaxed whitespace-pre-line">{event.description}</p>
        </div>

        {/* Register Button */}
        <div className="glass rounded-xl p-6 shadow-glass flex items-center justify-between">
          <div>
            <div className="text-lg font-bold">Ready to participate?</div>
            <div className="text-sm text-slate-400">
              {isFull ? 'Registration is closed' : 'Register now to secure your spot'}
            </div>
          </div>
          <Button onClick={registerModal.openModal} disabled={isFull} className="flex items-center gap-2">
            {isFull ? 'Event Full' : 'Register Now'}
          </Button>
        </div>
      </div>

      <EnhancedRegisterModal
        open={registerModal.open}
        onClose={registerModal.closeModal}
        event={event}
      />
    </div>
  )
}
