import { results, RESULT_ORDER } from '../data/results.js'

export const EMPTY_SCORES = {
  bun: 0,
  zoomer: 0,
  philosopher: 0,
  hunter: 0,
  king: 0,
}

export function applyPoints(scores, points, sign = 1) {
  const next = { ...scores }
  for (const key of Object.keys(points)) {
    if (Object.prototype.hasOwnProperty.call(next, key)) {
      next[key] += sign * points[key]
    }
  }
  return next
}

export function hasAnyScore(scores) {
  return RESULT_ORDER.some((key) => (scores[key] || 0) > 0)
}

export function getWinner(scores) {
  let max = -Infinity
  for (const key of RESULT_ORDER) {
    if (scores[key] > max) max = scores[key]
  }

  const leaders = RESULT_ORDER.filter((key) => scores[key] === max)

  if (leaders.length === 1) {
    return { key: leaders[0], tie: false, leaders }
  }

  return { key: leaders[0], tie: true, leaders }
}

export function calcPercents(scores) {
  const total = RESULT_ORDER.reduce((sum, key) => sum + (scores[key] || 0), 0)
  const out = {}
  for (const key of RESULT_ORDER) {
    out[key] = total > 0 ? Math.round(((scores[key] || 0) / total) * 100) : 0
  }
  return out
}

export function getResultByKey(key) {
  return results[key] || results.bun
}
