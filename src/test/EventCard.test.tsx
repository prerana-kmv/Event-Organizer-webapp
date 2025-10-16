import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import EventCard from '../components/EventCard'
import { Event } from '../types'

describe('EventCard', () => {
  const mockEvent: Event = {
    id: 'evt-test',
    title: 'Test Event',
    description: 'A test event description.',
    venue: 'Main Hall',
    startTime: '2025-10-20T10:00:00.000Z',
    endTime: '2025-10-20T14:00:00.000Z',
    capacity: 100,
    seatsTaken: 30,
    status: 'published',
    coverUrl: 'https://via.placeholder.com/400'
  }

  it('renders event title and venue', () => {
    render(<EventCard event={mockEvent} />)
    expect(screen.getByText('Test Event')).toBeInTheDocument()
    expect(screen.getByText('Main Hall')).toBeInTheDocument()
  })

  it('shows Register button when seats available', () => {
    render(<EventCard event={mockEvent} />)
    expect(screen.getByText('Register')).toBeInTheDocument()
  })

  it('shows Full button when seats full', () => {
    const fullEvent = { ...mockEvent, seatsTaken: 100 }
    render(<EventCard event={fullEvent} />)
    expect(screen.getByText('Full')).toBeInTheDocument()
  })
})
