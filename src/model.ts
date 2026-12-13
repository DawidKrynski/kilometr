export const car = { name: 'Golf GTI', make: 'Volkswagen', plate: 'KR 842LM', km: 84230 }

export const reminders = [
  { id: 'oil', name: 'Olej i filtr', days: 4 },
  { id: 'inspection', name: 'Badanie techniczne', days: 18 },
  { id: 'policy', name: 'Odnowienie OC', days: 37 },
] as const
export type Reminder = typeof reminders[number]
export type Id = Reminder['id']

export const costs = [
  { fuel: 340, service: 90 },
  { fuel: 398, service: 240 },
  { fuel: 302, service: 0 },
  { fuel: 408, service: 420 },
  { fuel: 370, service: 190 },
  { fuel: 356, service: 112 },
]
export const total = (row: typeof costs[number]) => row.fuel + row.service
export const peak = Math.max(...costs.map(total))
export const tips = [
  'Porównaj pełne miesiące. Bieżący obejmuje tylko wydatki do dziś.',
  'Wybierz słupek, żeby sprawdzić, ile z tej kwoty poszło na paliwo.',
  'Najdroższy miesiąc? Sprawdź, czy wtedy auto trafiło do serwisu.',
  'Koszt paliwa łatwiej porównać, gdy zapisujesz też przebieg przy tankowaniu.',
]
export function nextTip(last: number, random = Math.random) {
  const count = tips.length
  if (last < 0) return Math.floor(random() * count)
  return (last + 1 + Math.floor(random() * (count - 1))) % count
}

export function toggle(done: Id[], id: Id): Id[] {
  return done.includes(id) ? done.filter(item => item !== id) : [...done, id]
}
export function readDone(value: string | null): Id[] {
  if (!value) return []
  try {
    const ids: unknown = JSON.parse(value)
    return Array.isArray(ids) ? reminders.map(r => r.id).filter(id => ids.includes(id)) : []
  } catch {
    return []
  }
}

export function monthAt(index: number, today = new Date()) {
  return new Date(today.getFullYear(), today.getMonth() - costs.length + 1 + index, 1)
}

function calendarDay(date: Date) {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000
}

export function remaining(days: number, start: Date, now: Date) {
  return days + calendarDay(start) - calendarDay(now)
}

export function countdown(days: number) {
  if (days === 0) return 'dzisiaj'
  if (days === 1) return 'jutro'
  if (days < 0) return days === -1 ? '1 dzień po terminie' : -days + ' dni po terminie'
  return 'za ' + days + ' dni'
}

export function dueDate(days: number, start = new Date()) {
  const due = new Date(start)
  due.setDate(due.getDate() + days)
  return due.toLocaleDateString('pl-PL', { day: 'numeric', month: 'long' })
}
export const number = (n: number) => n.toLocaleString('pl-PL')
