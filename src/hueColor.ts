import type { ColorPair } from './colorPairs'

const SATURATION_PERCENT = 95
const LIGHTNESS_PERCENT = 50

/** Dense enough that sRGB blending between stops stays close to a pure hue sweep. */
const GRADIENT_STEPS = 16

export const hueAt = (pair: ColorPair, position: number) =>
  pair.firstHue + (pair.secondHue - pair.firstHue) * position

export const hueToCss = (hue: number) =>
  `hsl(${hue.toFixed(1)} ${SATURATION_PERCENT}% ${LIGHTNESS_PERCENT}%)`

export const pairGradientStops = (pair: ColorPair) =>
  Array.from({ length: GRADIENT_STEPS + 1 }, (_, step) =>
    hueToCss(hueAt(pair, step / GRADIENT_STEPS)),
  ).join(', ')
