import test from 'node:test'
import assert from 'node:assert/strict'
import { costs, countdown, remaining, dueDate, monthAt, nextTip, peak, readDone, tips, toggle, total } from '../src/model'

test('two taps restore the previous checklist', () => {
  assert.deepEqual(toggle(toggle(['policy'], 'oil'), 'oil'), ['policy'])
})
test('old and corrupted data never complete an unknown item', () => {
  assert.deepEqual(readDone('["oil","oil","brakes"]'), ['oil'])
  for (const raw of [null, '{}', 'oops']) assert.deepEqual(readDone(raw), [])
})
test('each possible random slot avoids the previous tip', () => {
  for (let last = -1; last < tips.length; last++) {
    const slots = tips.length - Number(last >= 0)
    const result = Array.from({ length: slots }, (_, i) => nextTip(last, () => i / slots))
    assert.ok(result.every(i => i !== last && tips[i]))
    assert.equal(new Set(result).size, slots)
  }
})
test('month selection crosses New Year and ignores day 31', () => {
  const first = monthAt(0, new Date(2027, 0, 31))
  assert.equal(first.getFullYear(), 2026)
  assert.equal(first.getMonth(), 7)
  assert.match(dueDate(4, new Date(2026, 11, 30)), /3 stycznia/)
})
test('chart and total share the same source', () => {
  assert.equal(peak, 828)
  assert.equal(total(costs[costs.length - 1]!), 468)
})

test('deadline counts local dates, even on a short day and after midnight', () => {
  const start = new Date(2026, 2, 28, 23)
  assert.equal(remaining(4, start, new Date(2026, 2, 30, 1)), 2)
  assert.equal(countdown(1), 'jutro')
  assert.equal(countdown(0), 'dzisiaj')
  assert.equal(countdown(remaining(4, start, new Date(2026, 3, 2))), '1 dzień po terminie')
})
