import type { BoundaryEstimate } from '../boundaryEstimator'
import type { ColorPair } from '../colorPairs'
import { hueAt } from '../hueColor'
import { t } from '../i18n/t'
import { HueArc } from './HueArc'

const FULL_CIRCLE_DEGREES = 360

/** Share of the range; a steady run of answers lands clearly below it. */
const CERTAIN_DEVIATION_LIMIT = 0.06

interface BoundaryResultProps {
  pair: ColorPair
  estimate: BoundaryEstimate
  onRetry: () => void
  onLeave: () => void
}

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

const focusOnMount = (element: HTMLElement | null) => element?.focus()

export const BoundaryResult = ({ pair, estimate, onRetry, onLeave }: BoundaryResultProps) => {
  const firstName = t(`color.${pair.first}`)
  const secondName = t(`color.${pair.second}`)
  const boundaryHue = Math.round(hueAt(pair, estimate.position)) % FULL_CIRCLE_DEGREES
  const deviationDegrees = Math.max(
    1,
    Math.round(estimate.deviation * (pair.secondHue - pair.firstHue)),
  )
  const firstShare = Math.round(estimate.position * 100)
  const certaintyKey =
    estimate.deviation < CERTAIN_DEVIATION_LIMIT ? 'result.certain' : 'result.uncertain'

  return (
    <main className="result">
      <figure>
        <HueArc pair={pair} estimate={estimate} />
        <figcaption>
          <span>{firstName}</span>
          <span>{secondName}</span>
        </figcaption>
      </figure>
      <h1 tabIndex={-1} ref={focusOnMount}>
        {t('result.heading', { hue: boundaryHue })}
      </h1>
      <p>
        {t('result.share', {
          first: capitalize(firstName),
          second: secondName,
          firstShare,
          secondShare: 100 - firstShare,
        })}
      </p>
      <p className="note">{t(certaintyKey, { deviation: deviationDegrees })}</p>
      <div className="answers">
        <button type="button" onClick={onRetry}>
          {t('result.retry')}
        </button>
        <button type="button" onClick={onLeave}>
          {t('action.otherPair')}
        </button>
      </div>
    </main>
  )
}
