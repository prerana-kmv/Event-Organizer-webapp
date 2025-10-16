import eventsSeed from '../mocks/events.json'
import { Event as EventType, Registration, OrganizerSession, Organizer } from '../types'

const STORAGE_KEY = 'eo_events_v1'
const REG_KEY = 'eo_regs_v1'
const ORG_KEY = 'eo_org_v1'
const ORGANIZERS_KEY = 'eo_organizers_v1'

interface AuthResponse {
  success: boolean
  message: string
  organizerId?: string
}

function loadEvents(): EventType[] {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(eventsSeed))
    return (eventsSeed as unknown) as EventType[]
  }
  return JSON.parse(raw) as EventType[]
}

function saveEvents(evts: EventType[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(evts))
}

function delay<T>(res: T, ms = 400): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(res), ms))
}

export const mockApi = {
  async getEvents() {
    return delay(loadEvents())
  },
  async createEvent(input: Partial<EventType>) {
    const evts = loadEvents()
    const id = 'evt-' + Date.now()
    const ev: EventType = {
      id,
      title: input.title || 'Untitled',
      description: input.description || '',
      venue: input.venue || '',
      startTime: input.startTime || new Date().toISOString(),
      endTime: input.endTime || new Date().toISOString(),
      capacity: input.capacity || 1,
      seatsTaken: input.seatsTaken || 0,
      status: input.status || 'draft',
      coverUrl: input.coverUrl || undefined
    }
    evts.push(ev)
    saveEvents(evts)
    return delay(ev)
  },
  async updateEvent(id: string, input: Partial<EventType>) {
    const evts = loadEvents()
    const idx = evts.findIndex((e) => e.id === id)
    if (idx === -1) throw new Error('Not found')
    evts[idx] = { ...evts[idx], ...input }
    saveEvents(evts)
    return delay(evts[idx])
  },
  async publishEvent(id: string, publish: boolean) {
    const evts = loadEvents()
    const idx = evts.findIndex((e) => e.id === id)
    if (idx === -1) throw new Error('Not found')
    evts[idx].status = publish ? 'published' : 'draft'
    saveEvents(evts)
    return delay(evts[idx])
  },
  async deleteEvent(id: string) {
    const evts = loadEvents()
    const idx = evts.findIndex((e) => e.id === id)
    if (idx === -1) throw new Error('Not found')
    if (evts[idx].status !== 'draft') throw new Error('Only drafts can be deleted')
    evts.splice(idx, 1)
    saveEvents(evts)
    return delay(true)
  },
  async registerForEvent(eventId: string, payload: Omit<Registration, 'id' | 'createdAt'>) {
    const regsRaw = localStorage.getItem(REG_KEY)
    const regs: Registration[] = regsRaw ? JSON.parse(regsRaw) : []
    const reg: Registration = {
      id: 'reg-' + Date.now(),
      eventId,
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      studentId: payload.studentId,
      createdAt: new Date().toISOString(),
      teamName: payload.teamName,
      teamMembers: payload.teamMembers,
      paymentScreenshot: payload.paymentScreenshot
    }
    regs.push(reg)
    localStorage.setItem(REG_KEY, JSON.stringify(regs))

    // increment seatsTaken
    const evts = loadEvents()
    const ev = evts.find((e) => e.id === eventId)
    if (ev) {
      ev.seatsTaken = Math.min(ev.capacity, ev.seatsTaken + 1)
      saveEvents(evts)
    }

    return delay(reg)
  },
  
  async signupOrganizer(name: string, email: string, password: string): Promise<AuthResponse> {
    const organizersRaw = localStorage.getItem(ORGANIZERS_KEY)
    const organizers: Organizer[] = organizersRaw ? JSON.parse(organizersRaw) : []
    
    // Check if email already exists
    if (organizers.find((o) => o.email === email)) {
      return delay({ success: false, message: 'Email already registered' }, 400)
    }
    
    const newOrganizer: Organizer = {
      id: 'org-' + Date.now(),
      name,
      email,
      password, // In production, hash this!
      createdAt: new Date().toISOString()
    }
    
    organizers.push(newOrganizer)
    localStorage.setItem(ORGANIZERS_KEY, JSON.stringify(organizers))
    
    // Set session
    const sess: OrganizerSession = {
      active: true,
      issuedAt: new Date().toISOString(),
      organizerId: newOrganizer.id,
      organizerName: newOrganizer.name
    }
    localStorage.setItem(ORG_KEY, JSON.stringify(sess))
    
    return delay({ success: true, organizerId: newOrganizer.id, message: 'Account created successfully' }, 600)
  },
  
  async loginOrganizer(email: string, password: string): Promise<AuthResponse> {
    const organizersRaw = localStorage.getItem(ORGANIZERS_KEY)
    const organizers: Organizer[] = organizersRaw ? JSON.parse(organizersRaw) : []
    
    const organizer = organizers.find((o) => o.email === email && o.password === password)
    
    if (!organizer) {
      return delay({ success: false, message: 'Invalid email or password' }, 500)
    }
    
    // Set session
    const sess: OrganizerSession = {
      active: true,
      issuedAt: new Date().toISOString(),
      organizerId: organizer.id,
      organizerName: organizer.name
    }
    localStorage.setItem(ORG_KEY, JSON.stringify(sess))
    
    return delay({ success: true, organizerId: organizer.id, message: 'Login successful' }, 600)
  },
  
  async getOrganizerSession() {
    const raw = localStorage.getItem(ORG_KEY)
    if (!raw) return delay({ active: false } as OrganizerSession, 100)
    const sess = JSON.parse(raw) as OrganizerSession
    return delay(sess, 100)
  }
}
