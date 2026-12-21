export interface TrialAnswer {
  /** 0 = first colour of the pair, 1 = second. */
  position: number
  isFirstColor: boolean
}

export interface BoundaryEstimate {
  position: number
  deviation: number
}

const GRID_STEPS = 200

/** Weak pull to the middle, so one odd answer cannot throw the estimate to an edge. */
const PRIOR_DEVIATION = 0.3

/** Candidate widths of the coin-toss zone; a single fixed width would understate the deviation. */
const ANSWER_SLOPES = [0.015, 0.03, 0.06, 0.12, 0.2]

/** Chance of a misclick. */
const LAPSE_RATE = 0.03

/** Sampling away from the median keeps samples varied and hard to second-guess. */
const MIN_SAMPLE_QUANTILE = 0.2
const MAX_SAMPLE_QUANTILE = 0.8

const answerLikelihood = (answer: TrialAnswer, boundary: number, slope: number) => {
  const cleanProbability = 1 / (1 + Math.exp((answer.position - boundary) / slope))
  const firstColorProbability = LAPSE_RATE + (1 - 2 * LAPSE_RATE) * cleanProbability

  return answer.isFirstColor ? firstColorProbability : 1 - firstColorProbability
}

const boundaryWeights = (answers: readonly TrialAnswer[]) => {
  const weights = Array.from({ length: GRID_STEPS + 1 }, (_, step) => {
    const boundary = step / GRID_STEPS
    const prior = Math.exp(-0.5 * ((boundary - 0.5) / PRIOR_DEVIATION) ** 2)

    return ANSWER_SLOPES.reduce(
      (weight, slope) =>
        weight +
        answers.reduce(
          (likelihood, answer) => likelihood * answerLikelihood(answer, boundary, slope),
          prior,
        ),
      0,
    )
  })
  const total = weights.reduce((sum, weight) => sum + weight, 0)

  return weights.map((weight) => weight / total)
}

export const estimateBoundary = (answers: readonly TrialAnswer[]): BoundaryEstimate => {
  const weights = boundaryWeights(answers)
  const position = weights.reduce((sum, weight, step) => sum + weight * (step / GRID_STEPS), 0)
  const variance = weights.reduce(
    (sum, weight, step) => sum + weight * (step / GRID_STEPS - position) ** 2,
    0,
  )

  return { position, deviation: Math.sqrt(variance) }
}

/** `randomValue` (0–1) is injected to keep the function pure. */
export const pickSamplePosition = (answers: readonly TrialAnswer[], randomValue: number) => {
  const quantile = MIN_SAMPLE_QUANTILE + (MAX_SAMPLE_QUANTILE - MIN_SAMPLE_QUANTILE) * randomValue
  let cumulativeWeight = 0

  const sampleStep = boundaryWeights(answers).findIndex((weight) => {
    cumulativeWeight += weight

    return cumulativeWeight >= quantile
  })

  return sampleStep / GRID_STEPS
}
