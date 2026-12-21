import type { BoundaryEstimate } from '../boundaryEstimator'
import type { ColorPair } from '../colorPairs'
import {
  ARC_VIEW_HEIGHT,
  ARC_VIEW_WIDTH,
  hueArcShapes,
  NEEDLE_OUTLINE_WIDTH,
  NEEDLE_WIDTH,
  RING_WIDTH,
} from '../hueArcShapes'
import { t } from '../i18n/t'

interface HueArcProps {
  pair: ColorPair
  estimate: BoundaryEstimate
}

export const HueArc = ({ pair, estimate }: HueArcProps) => {
  const { slices, deviationPath, needlePath, sample } = hueArcShapes(pair, estimate)
  const arcLabel = t('result.arcLabel', {
    first: t(`color.${pair.first}`),
    second: t(`color.${pair.second}`),
  })

  return (
    <svg
      className="hue-arc"
      viewBox={`0 0 ${ARC_VIEW_WIDTH} ${ARC_VIEW_HEIGHT}`}
      role="img"
      aria-label={arcLabel}
    >
      {slices.map(({ path, color }) => (
        <path key={path} d={path} stroke={color} strokeWidth={RING_WIDTH} />
      ))}
      <path className="arc-line" d={deviationPath} strokeWidth={NEEDLE_WIDTH} />
      <path className="arc-line-outline" d={needlePath} strokeWidth={NEEDLE_OUTLINE_WIDTH} />
      <path className="arc-line" d={needlePath} strokeWidth={NEEDLE_WIDTH} />
      <circle cx={sample.centerX} cy={sample.centerY} r={sample.radius} fill={sample.color} />
    </svg>
  )
}
