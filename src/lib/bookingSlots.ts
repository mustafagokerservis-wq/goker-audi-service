/// <reference types="vite/client" />
// Mustafa GÖKER Audi Service — 30 Dakikalık Randevu Saatleri ve Slot Kilitleme Yardımcıları

export const BOOKED_SLOTS_STORAGE_KEY = 'mustafa_goker_booked_slots_v1'

export type BookedSlotsMap = Record<string, string[]>

export interface SlotGroup {
  id: 'sabah' | 'ogle' | 'aksam'
  label: string
  slots: string[]
}

const REMOTE_API_URL =
  (import.meta.env.VITE_BOOKING_SLOTS_API_URL as string | undefined)?.trim() ||
  '/api/booking-slots.php'

export interface ReserveServerResult {
  status: 'reserved' | 'conflict' | 'offline'
  bookedSlots?: BookedSlotsMap
  message?: string
}

export function formatLocalIsoDate(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function parseLocalIsoDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map((part) => Number(part))
  return new Date(y || 1970, (m || 1) - 1, d || 1)
}

export function generateHalfHourSlots(
  startHour: number,
  startMin: number,
  endHour: number,
  endMin: number
): string[] {
  const slots: string[] = []
  let current = startHour * 60 + startMin
  const end = endHour * 60 + endMin

  while (current <= end) {
    const h = String(Math.floor(current / 60)).padStart(2, '0')
    const m = String(current % 60).padStart(2, '0')
    slots.push(`${h}:${m}`)
    current += 30
  }

  return slots
}

export const WEEKDAY_TIME_SLOTS = generateHalfHourSlots(8, 30, 21, 30)
export const SATURDAY_TIME_SLOTS = generateHalfHourSlots(8, 30, 19, 30)

export function getSlotsForDate(isoDate: string): readonly string[] {
  if (!isoDate) return WEEKDAY_TIME_SLOTS
  const day = parseLocalIsoDate(isoDate).getDay()
  if (day === 0) return []
  if (day === 6) return SATURDAY_TIME_SLOTS
  return WEEKDAY_TIME_SLOTS
}

export function groupSlotsByPeriod(slots: readonly string[]): SlotGroup[] {
  const groups: SlotGroup[] = [
    {
      id: 'sabah',
      label: 'Sabah',
      slots: slots.filter((s) => s < '12:00'),
    },
    {
      id: 'ogle',
      label: 'Öğle',
      slots: slots.filter((s) => s >= '12:00' && s < '17:00'),
    },
    {
      id: 'aksam',
      label: 'Akşam',
      slots: slots.filter((s) => s >= '17:00'),
    },
  ]

  return groups.filter((group) => group.slots.length > 0)
}

export function isSlotInPast(
  isoDate: string,
  slot: string,
  now = new Date(),
  bufferMinutes = 30
): boolean {
  if (!isoDate || isoDate !== formatLocalIsoDate(now)) return false
  const [h, m] = slot.split(':').map((part) => Number(part))
  if (Number.isNaN(h) || Number.isNaN(m)) return false
  const slotMinutes = h * 60 + m
  const cutoffMinutes = now.getHours() * 60 + now.getMinutes() + bufferMinutes
  return slotMinutes <= cutoffMinutes
}

export function prunePastBookedDates(
  map: BookedSlotsMap,
  todayIso = formatLocalIsoDate(new Date())
): BookedSlotsMap {
  const pruned: BookedSlotsMap = {}
  for (const [dateKey, slots] of Object.entries(map)) {
    if (dateKey >= todayIso && Array.isArray(slots) && slots.length > 0) {
      pruned[dateKey] = Array.from(new Set(slots)).sort()
    }
  }
  return pruned
}

export function loadBookedSlots(): BookedSlotsMap {
  try {
    const raw = localStorage.getItem(BOOKED_SLOTS_STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw) as unknown
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {}
    return prunePastBookedDates(parsed as BookedSlotsMap)
  } catch {
    return {}
  }
}

export function saveBookedSlots(map: BookedSlotsMap): void {
  try {
    const pruned = prunePastBookedDates(map)
    localStorage.setItem(BOOKED_SLOTS_STORAGE_KEY, JSON.stringify(pruned))
  } catch {
    // ignore storage quota errors
  }
}

export function isSlotBooked(map: BookedSlotsMap, isoDate: string, slot: string): boolean {
  return Boolean(map[isoDate]?.includes(slot))
}

export function reserveSlotLocally(isoDate: string, slot: string): BookedSlotsMap {
  const current = loadBookedSlots()
  const existing = current[isoDate] ?? []
  const merged = Array.from(new Set([...existing, slot])).sort()
  const next = prunePastBookedDates({
    ...current,
    [isoDate]: merged,
  })
  saveBookedSlots(next)
  return next
}

export function getAvailableSlotsForDate(
  isoDate: string,
  bookedMap: BookedSlotsMap,
  now = new Date()
): string[] {
  return getSlotsForDate(isoDate).filter(
    (slot) => !isSlotBooked(bookedMap, isoDate, slot) && !isSlotInPast(isoDate, slot, now)
  )
}

export async function fetchRemoteBookedSlots(): Promise<BookedSlotsMap | null> {
  if (!REMOTE_API_URL) return null
  try {
    const res = await fetch(REMOTE_API_URL, {
      method: 'GET',
      cache: 'no-store',
      headers: { Accept: 'application/json' },
    })
    const ct = res.headers.get('content-type') ?? ''
    if (!res.ok || !ct.includes('application/json')) return null
    const payload = (await res.json()) as { bookedSlots?: BookedSlotsMap } | BookedSlotsMap
    const remoteMap =
      payload && typeof payload === 'object' && 'bookedSlots' in payload && payload.bookedSlots
        ? payload.bookedSlots
        : (payload as BookedSlotsMap)
    if (!remoteMap || typeof remoteMap !== 'object' || Array.isArray(remoteMap)) return null

    const pruned = prunePastBookedDates(remoteMap)
    saveBookedSlots(pruned)
    return pruned
  } catch {
    return null
  }
}

export async function reserveSlotOnServer(
  isoDate: string,
  slot: string,
  code: string
): Promise<ReserveServerResult> {
  if (!REMOTE_API_URL) return { status: 'offline' }
  try {
    const res = await fetch(REMOTE_API_URL, {
      method: 'POST',
      cache: 'no-store',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ date: isoDate, time: slot, code }),
    })
    const ct = res.headers.get('content-type') ?? ''
    if (!ct.includes('application/json')) {
      return { status: 'offline' }
    }
    const payload = (await res.json()) as {
      ok?: boolean
      conflict?: boolean
      message?: string
      bookedSlots?: BookedSlotsMap
    }

    const normalizedMap =
      payload.bookedSlots && typeof payload.bookedSlots === 'object' && !Array.isArray(payload.bookedSlots)
        ? prunePastBookedDates(payload.bookedSlots)
        : undefined

    if (res.status === 409 || payload.conflict) {
      if (normalizedMap) {
        saveBookedSlots(normalizedMap)
      }
      return {
        status: 'conflict',
        bookedSlots: normalizedMap,
        message: payload.message,
      }
    }

    if (res.ok && payload.ok) {
      if (normalizedMap) {
        saveBookedSlots(normalizedMap)
      }
      return {
        status: 'reserved',
        bookedSlots: normalizedMap,
      }
    }

    return { status: 'offline' }
  } catch {
    return { status: 'offline' }
  }
}
