import dayjs from 'dayjs'

export function isOngoing(event, now = dayjs()) {
  return dayjs(event.startTime).isBefore(now) && dayjs(event.endTime).isAfter(now)
}

export function isUpcoming(event, now = dayjs()) {
  return dayjs(event.startTime).isAfter(now)
}

export function seatsLeft(event) {
  return Math.max(0, event.capacity - event.seatsTaken)
}
