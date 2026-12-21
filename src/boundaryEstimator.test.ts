import { describe, expect, it } from 'vitest'
import { estimateBoundary, pickSamplePosition, type TrialAnswer } from './boundaryEstimator'
import { TRIAL_COUNT } from './trialCount'

const RANDOM_VALUES = [0.1, 0.9, 0.4, 0.7, 0.25, 0.6]

const simulateAnswers = (decide: (position: number) => boolean) => {
  const answers: TrialAnswer[] = []

  for (let trialIndex = 0; trialIndex < TRIAL_COUNT; trialIndex += 1) {
    const randomValue = RANDOM_VALUES[trialIndex % RANDOM_VALUES.length] ?? 0.5
    const position = pickSamplePosition(answers, randomValue)
    answers.push({ position, isFirstColor: decide(position) })
  }

  return answers
}

describe('boundaryEstimator', () => {
  it.each([0.2, 0.35, 0.5, 0.65, 0.8])('finds a consistent boundary at %s', (boundary) => {
    const estimate = estimateBoundary(simulateAnswers((position) => position < boundary))

    expect(Math.abs(estimate.position - boundary)).toBeLessThan(0.06)
    expect(estimate.deviation).toBeLessThan(0.08)
  })

  it('moves to the matching edge when every answer is the same', () => {
    expect(estimateBoundary(simulateAnswers(() => true)).position).toBeGreaterThan(0.85)
    expect(estimateBoundary(simulateAnswers(() => false)).position).toBeLessThan(0.15)
  })

  it('reports a larger deviation when answers contradict each other', () => {
    const positions = [0.3, 0.4, 0.45, 0.5, 0.55, 0.6, 0.7]
    const contradictingPositions = new Set([0.4, 0.6])
    const steadyAnswers = positions.map((position) => ({ position, isFirstColor: position < 0.5 }))
    const waveringAnswers = steadyAnswers.map(({ position, isFirstColor }) => ({
      position,
      isFirstColor: contradictingPositions.has(position) ? !isFirstColor : isFirstColor,
    }))

    expect(estimateBoundary(waveringAnswers).deviation).toBeGreaterThan(
      estimateBoundary(steadyAnswers).deviation * 1.3,
    )
  })

  it('keeps samples inside the range for extreme random values', () => {
    expect(pickSamplePosition([], 0)).toBeGreaterThan(0)
    expect(pickSamplePosition([], 1)).toBeLessThan(1)
  })
})
