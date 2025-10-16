export type EventStatus = 'draft' | 'published'
export type EventType = 'individual' | 'team'

export type Event = {
  id: string
  title: string
  description: string
  venue: string
  startTime: string
  endTime: string
  capacity: number
  seatsTaken: number
  status: EventStatus
  coverUrl?: string
  eventType?: EventType
  teamSize?: number
  registrationFee?: number
  prize?: string
  posterUrl?: string
  organizerId?: string
}

export type Registration = {
  id: string
  eventId: string
  name: string
  email: string
  phone: string
  studentId: string
  createdAt: string
  teamName?: string
  teamMembers?: Array<{ name: string; usn: string; email: string }>
  paymentScreenshot?: string
}

export type OrganizerSession = {
  active: boolean
  issuedAt?: string
  organizerId?: string
  organizerName?: string
}

export type Organizer = {
  id: string
  name: string
  email: string
  password: string
  createdAt: string
}
