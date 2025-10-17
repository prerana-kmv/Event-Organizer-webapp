import { useState } from 'react'
import { mockApi } from '../services/mockApi'

export function useOrganizerMode() {
  const [organizer, setOrganizer] = useState(() => {
    try {
      const raw = localStorage.getItem('eo_org_v1')
      if (!raw) return false
      const obj = JSON.parse(raw)
      return !!obj.active
    } catch {
      return false
    }
  })

  async function unlock(passKey) {
    const res = await mockApi.exchangePassKey(passKey)
    setOrganizer(!!res.active)
    return res
  }

  return { organizer, unlock }
}
