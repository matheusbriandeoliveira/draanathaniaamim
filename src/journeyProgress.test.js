import assert from 'node:assert/strict'
import test from 'node:test'
import { journeyProgress } from './journeyProgress.js'

const documentCenters = [1200, 1380, 1560, 1740]
function at(scrollTop, options = {}) {
  return journeyProgress({ centers: documentCenters.map((center) => center - scrollTop), viewportHeight: 800, scrollHeight: 2300, scrollTop, ...options })
}

test('starts empty and reaches each number as the gold line advances', () => {
  assert.equal(at(0).progress, 0)
  assert.equal(at(0).currentStep, -1)
  const start = 1200 - 800 * 0.72
  const end = 1740 - 800 * 0.4
  for (let index = 0; index < 4; index += 1) {
    const progress = index / 3
    const result = at(start + (end - start) * progress)
    assert(Math.abs(result.progress - progress) < 0.00001)
    assert.equal(result.currentStep, index)
  }
})

test('reverses when scrolling upward and clamps after the section', () => {
  assert(at(1100).progress > at(900).progress)
  assert.equal(at(1500).progress, 1)
  assert.equal(at(1500).currentStep, 3)
})

test('finishes at the bottom even on a short page and supports reduced motion', () => {
  const result = at(1250, { scrollHeight: 2050 })
  assert.equal(result.progress, 1)
  assert.equal(result.currentStep, 3)
  assert.equal(at(0, { reducedMotion: true }).progress, 1)
  assert.equal(at(0, { reducedMotion: true }).currentStep, 3)
})
