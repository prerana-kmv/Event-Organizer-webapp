import React, { createContext, useContext, useEffect, useState } from 'react'
import { Event } from '../types'
import { mockApi } from '../services/mockApi'

type EventsContextType = {
  events: Event[]
  loading: boolean
  reload: () => Promise<void>
}

const EventsContext = createContext<EventsContextType | undefined>(undefined)

export const EventsProvider = ({ children }: { children: React.ReactNode }) => {
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)

  const reload = async () => {
    setLoading(true)
    const evts = await mockApi.getEvents()
    setEvents(evts)
    setLoading(false)
  }

  useEffect(() => {
    reload()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <EventsContext.Provider value={{ events, loading, reload }}>
      {children}
    </EventsContext.Provider>
  )
}

export function useEventsContext() {
  const ctx = useContext(EventsContext)
  if (!ctx) throw new Error('useEventsContext must be used within EventsProvider')
  return ctx
}
