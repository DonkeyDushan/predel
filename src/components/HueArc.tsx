import type { BoundaryEstimate } from '../boundaryEstimator'
import type { ColorPair } from '../colorPairs'
import { hueAt, hueToCss } from '../hueColor'
import { t } from '../i18n/t'

const CENTER_X = 200
const CENTER_Y = 200
const RING_RADIUS = 140
const RING_WIDTH = 64
const DEVIATION_RADIUS = 184
const NEEDLE_INNER_RADIUS = 98
const NEEDLE_OUTER_RADIUS = 192
const SLICE_COUNT = 60

/** Slices overlap slightly to hide antialiasing seams. */
const SLICE_OVERLAP = 0.004

interface HueArcProps {
  pair: ColorPair
  estimate: BoundaryEstimate
}

const clampPosition = (position: number) => Math.min(1, Math.max(0, position))

const pointAt = (position: number, radius: number) => {
  const angle = Math.PI * (1 - position)

  return `${(CENTER_X + radius * Math.cos(angle)).toFixed(2)} ${(CENTER_Y - radius * Math.sin(angle)).toFixed(2)}`
}

const arcPath = (start: number, end: number, radius: number) =>
  `M ${pointAt(clampPosition(start), radius)} A ${radius} ${radius} 0 0 1 ${pointAt(clampPosition(end), radius)}`

export const HueArc = ({ pair, estimate }: HueArcProps) => {
  const { position, deviation } = estimate
  const needlePath = `M ${pointAt(position, NEEDLE_INNER_RADIUS)} L ${pointAt(position, NEEDLE_OUTER_RADIUS)}`
  const arcLabel = t('result.arcLabel', {
    first: t(`color.${pair.first}`),
    second: t(`color.${pair.second}`),
  })

  return (
    <svg className="hue-arc" viewBox="0 0 400 208" role="img" aria-label={arcLabel}>
      {Array.from({ length: SLICE_COUNT }, (_, sliceIndex) => (
        <path
          key={sliceIndex}
          d={arcPath(
            sliceIndex / SLICE_COUNT,
            (sliceIndex + 1) / SLICE_COUNT + SLICE_OVERLAP,
            RING_RADIUS,
          )}
          stroke={hueToCss(hueAt(pair, (sliceIndex + 0.5) / SLICE_COUNT))}
          strokeWidth={RING_WIDTH}
          fill="none"
        />
      ))}
      <path
        className="arc-deviation"
        d={arcPath(position - deviation, position + deviation, DEVIATION_RADIUS)}
      />
      <path className="arc-needle-outline" d={needlePath} />
      <path className="arc-needle" d={needlePath} />
      <circle cx={CENTER_X} cy={CENTER_Y - 42} r={36} fill={hueToCss(hueAt(pair, position))} />
    </svg>
  )
}
