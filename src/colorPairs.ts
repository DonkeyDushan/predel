export type ColorName = 'red' | 'orange' | 'yellow' | 'green' | 'blue' | 'purple' | 'pink'

export interface ColorPair {
  id: `${ColorName}-${ColorName}`
  first: ColorName
  second: ColorName
  firstHue: number
  /** Always above `firstHue`; may reach 360 so the range never wraps. */
  secondHue: number
}

/** Only neighbours on the hue circle: other pairs would pass through a third colour. */
export const COLOR_PAIRS: readonly ColorPair[] = [
  { id: 'red-orange', first: 'red', second: 'orange', firstHue: 0, secondHue: 34 },
  { id: 'orange-yellow', first: 'orange', second: 'yellow', firstHue: 28, secondHue: 58 },
  { id: 'yellow-green', first: 'yellow', second: 'green', firstHue: 54, secondHue: 120 },
  { id: 'green-blue', first: 'green', second: 'blue', firstHue: 140, secondHue: 220 },
  { id: 'blue-purple', first: 'blue', second: 'purple', firstHue: 220, secondHue: 280 },
  { id: 'purple-pink', first: 'purple', second: 'pink', firstHue: 275, secondHue: 325 },
  { id: 'pink-red', first: 'pink', second: 'red', firstHue: 325, secondHue: 360 },
]
