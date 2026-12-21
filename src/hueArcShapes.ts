import type { BoundaryEstimate } from './boundaryEstimator'
import type { ColorPair } from './colorPairs'
import { hueAt, hueToCss } from './hueColor'

export const ARC_VIEW_WIDTH = 400
export const ARC_VIEW_HEIGHT = 208
export const RING_WIDTH = 64
export const NEEDLE_WIDTH = 4
export const NEEDLE_OUTLINE_WIDTH = 10

const CENTER_X = 200
const CENTER_Y = 200
const RING_RADIUS = 140
const DEVIATION_RADIUS = 184
const NEEDLE_INNER_RADIUS = 98
const NEEDLE_OUTER_RADIUS = 192
const SLICE_COUNT = 60

/** Slices overlap slightly to hide antialiasing seams. */
const SLICE_OVERLAP = 0.004

const clampPosition = (position: number) => Math.min(1, Math.max(0, position))

const pointAt = (position: number, radius: number) => {
  const angle = Math.PI * (1 - position)

  return `${(CENTER_X + radius * Math.cos(angle)).toFixed(2)} ${(CENTER_Y - radius * Math.sin(angle)).toFixed(2)}`
}

const arcPath = (start: number, end: number, radius: number) =>
  `M ${pointAt(clampPosition(start), radius)} A ${radius} ${radius} 0 0 1 ${pointAt(clampPosition(end), radius)}`

/** SVG path data, shared by the on-page SVG and the canvas image. */
export const hueArcShapes = (pair: ColorPair, { position, deviation }: BoundaryEstimate) => ({
  slices: Array.from({ length: SLICE_COUNT }, (_, sliceIndex) => ({
    path: arcPath(
      sliceIndex / SLICE_COUNT,
      (sliceIndex + 1) / SLICE_COUNT + SLICE_OVERLAP,
      RING_RADIUS,
    ),
    color: hueToCss(hueAt(pair, (sliceIndex + 0.5) / SLICE_COUNT)),
  })),
  deviationPath: arcPath(position - deviation, position + deviation, DEVIATION_RADIUS),
  needlePath: `M ${pointAt(position, NEEDLE_INNER_RADIUS)} L ${pointAt(position, NEEDLE_OUTER_RADIUS)}`,
  sample: {
    centerX: CENTER_X,
    centerY: CENTER_Y - 42,
    radius: 36,
    color: hueToCss(hueAt(pair, position)),
  },
})
