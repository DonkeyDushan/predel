import type { BoundaryEstimate } from '../boundaryEstimator'
import type { ColorPair } from '../colorPairs'
import { describeBoundary } from '../describeBoundary'
import { t } from '../i18n/t'
import { CopyImageButton } from './CopyImageButton'
import { HueArc } from './HueArc'

interface BoundaryResultProps {
  pair: ColorPair
  estimate: BoundaryEstimate
  onRetry: () => void
  onLeave: () => void
}

const focusOnMount = (element: HTMLElement | null) => element?.focus()

export const BoundaryResult = ({ pair, estimate, onRetry, onLeave }: BoundaryResultProps) => {
  const { firstName, secondName, heading, share, certainty } = describeBoundary(pair, estimate)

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
        {heading}
      </h1>
      <p>{share}</p>
      <p className="note">{certainty}</p>
      <CopyImageButton pair={pair} estimate={estimate} />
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
