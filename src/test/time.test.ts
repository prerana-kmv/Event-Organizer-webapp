import { describe, it, expect } from 'vitest'
import dayjs from 'dayjs'
import { isOngoing, isUpcoming, seatsLeft } from '../utils/time'

describe('time helpers', () => {
  it('isOngoing returns true when now is between start and end', () => {
    const now = dayjs('2025-10-10T12:00:00.000Z')
    const event = {
      startTime: '2025-10-10T09:00:00.000Z',
      endTime: '2025-10-11T09:00:00.000Z'
    }
    expect(isOngoing(event, now)).toBe(true)
  })

  it('isOngoing returns false when now is before start', () => {
    const now = dayjs('2025-10-09T12:00:00.000Z')
    const event = {
      startTime: '2025-10-10T09:00:00.000Z',
      endTime: '2025-10-11T09:00:00.000Z'
    }
    expect(isOngoing(event, now)).toBe(false)
  })

  it('isUpcoming returns true when start is after now', () => {
    const now = dayjs('2025-10-09T12:00:00.000Z')
    const event = { startTime: '2025-11-05T13:00:00.000Z' }
    expect(isUpcoming(event, now)).toBe(true)
  })

  it('seatsLeft returns capacity minus seatsTaken', () => {
    expect(seatsLeft({ capacity: 100, seatsTaken: 30 })).toBe(70)
    expect(seatsLeft({ capacity: 100, seatsTaken: 100 })).toBe(0)
  })
})
