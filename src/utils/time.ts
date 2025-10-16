import dayjs from 'dayjs'

export function isOngoing(event: { startTime: string; endTime: string }, now = dayjs()) {
  return dayjs(event.startTime).isBefore(now) && dayjs(event.endTime).isAfter(now)
}

export function isUpcoming(event: { startTime: string }, now = dayjs()) {
  return dayjs(event.startTime).isAfter(now)
}

export function seatsLeft(event: { capacity: number; seatsTaken: number }) {
  return Math.max(0, event.capacity - event.seatsTaken)
}
