import type { BoundaryEstimate } from './boundaryEstimator'
import type { ColorPair } from './colorPairs'
import { hueAt } from './hueColor'
import { t } from './i18n/t'

const FULL_CIRCLE_DEGREES = 360

/** Share of the range; a steady run of answers lands clearly below it. */
const CERTAIN_DEVIATION_LIMIT = 0.06

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

export const describeBoundary = (pair: ColorPair, { position, deviation }: BoundaryEstimate) => {
  const firstName = t(`color.${pair.first}`)
  const secondName = t(`color.${pair.second}`)
  const boundaryHue = Math.round(hueAt(pair, position)) % FULL_CIRCLE_DEGREES
  const deviationDegrees = Math.max(1, Math.round(deviation * (pair.secondHue - pair.firstHue)))
  const firstShare = Math.round(position * 100)
  const certaintyKey =
    deviation < CERTAIN_DEVIATION_LIMIT ? 'result.certain' : 'result.uncertain'

  return {
    firstName,
    secondName,
    heading: t('result.heading', { hue: boundaryHue }),
    share: t('result.share', {
      first: capitalize(firstName),
      second: secondName,
      firstShare,
      secondShare: 100 - firstShare,
    }),
    certainty: t(certaintyKey, { deviation: deviationDegrees }),
  }
}
