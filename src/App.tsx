import { useState } from 'react'
import { estimateBoundary, pickSamplePosition, type TrialAnswer } from './boundaryEstimator'
import type { ColorPair } from './colorPairs'
import { BoundaryResult } from './components/BoundaryResult'
import { ColorTrial } from './components/ColorTrial'
import { PairPicker } from './components/PairPicker'
import { TRIAL_COUNT } from './trialCount'

interface TestRun {
  pair: ColorPair
  answers: readonly TrialAnswer[]
  samplePosition: number
}

const startRun = (pair: ColorPair): TestRun => ({
  pair,
  answers: [],
  samplePosition: pickSamplePosition([], Math.random()),
})

export const App = () => {
  const [testRun, setTestRun] = useState<TestRun | null>(null)

  const handlePairSelect = (pair: ColorPair) => setTestRun(startRun(pair))
  const handleLeave = () => setTestRun(null)

  if (!testRun) return <PairPicker onSelect={handlePairSelect} />

  const { pair, answers, samplePosition } = testRun

  const handleAnswer = (isFirstColor: boolean) => {
    const nextAnswers = [...answers, { position: samplePosition, isFirstColor }]

    setTestRun({
      pair,
      answers: nextAnswers,
      samplePosition: pickSamplePosition(nextAnswers, Math.random()),
    })
  }

  if (answers.length >= TRIAL_COUNT) {
    return (
      <BoundaryResult
        pair={pair}
        estimate={estimateBoundary(answers)}
        onRetry={() => handlePairSelect(pair)}
        onLeave={handleLeave}
      />
    )
  }

  return (
    <ColorTrial
      pair={pair}
      samplePosition={samplePosition}
      trialNumber={answers.length + 1}
      onAnswer={handleAnswer}
      onLeave={handleLeave}
    />
  )
}
