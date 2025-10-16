import React from 'react'
import { Event } from '../types'
import dayjs from 'dayjs'
import { MapPin, Clock, Lock } from 'lucide-react'
import { seatsLeft } from '../utils/time'
import Badge from './Badge'

export default function EventCard({ event, onRegister, onClick }: { event: Event; onRegister?: () => void; onClick?: () => void }) {
  const start = dayjs(event.startTime).format('MMM D, HH:mm')
  const end = dayjs(event.endTime).format('HH:mm')
  const seats = seatsLeft(event)
  const full = seats <= 0

  return (
    <article className="card-hover glass rounded-xl overflow-hidden shadow-glass cursor-pointer" onClick={onClick}>
      <div className="h-40 bg-slate-700 relative" style={{ backgroundImage: `url(${event.coverUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="absolute top-2 right-2">
          <Badge variant={event.status === 'draft' ? 'draft' : 'success'}>{event.status === 'draft' ? 'Draft' : 'Live'}</Badge>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-lg">{event.title}</h3>
        <p className="text-slate-300 text-sm mt-2 line-clamp-2">{event.description}</p>
        <div className="flex items-center gap-4 mt-3 text-slate-300 text-xs">
          <div className="flex items-center gap-1">
            <MapPin size={14} /> <span>{event.venue}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock size={14} /> <span>{start} - {end}</span>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <div className="text-xs text-slate-400">
            Seats left: <span className="font-semibold text-emerald-400">{seats}</span>
          </div>
          {full && (
            <div className="px-3 py-1 rounded-full text-sm flex items-center gap-1 bg-slate-600 text-slate-400">
              <Lock size={12} /> Full
            </div>
          )}
        </div>
      </div>
    </article>
  )
}

