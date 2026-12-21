import type { BoundaryEstimate } from './boundaryEstimator'
import type { ColorPair } from './colorPairs'
import { describeBoundary } from './describeBoundary'
import {
  ARC_VIEW_WIDTH,
  hueArcShapes,
  NEEDLE_OUTLINE_WIDTH,
  NEEDLE_WIDTH,
  RING_WIDTH,
} from './hueArcShapes'
import { t } from './i18n/t'

const IMAGE_WIDTH = 640
const IMAGE_HEIGHT = 580

/** Keeps text crisp on dense screens and after chat apps downscale it. */
const PIXEL_RATIO = 2

const ARC_SCALE = 1.4
const ARC_LEFT = (IMAGE_WIDTH - ARC_VIEW_WIDTH * ARC_SCALE) / 2
const ARC_TOP = 24

/** Lines the names up with the ring's ends. */
const NAME_INSET = 79

interface ImageText {
  text: string
  x: number
  baseline: number
  font: string
  color: string
  align: CanvasTextAlign
}

const drawArc = (
  context: CanvasRenderingContext2D,
  shapes: ReturnType<typeof hueArcShapes>,
  textColor: string,
  surroundColor: string,
) => {
  const strokePath = (path: string, color: string, width: number) => {
    context.strokeStyle = color
    context.lineWidth = width
    context.stroke(new Path2D(path))
  }
  const { slices, deviationPath, needlePath, sample } = shapes

  context.save()
  context.translate(ARC_LEFT, ARC_TOP)
  context.scale(ARC_SCALE, ARC_SCALE)

  for (const { path, color } of slices) strokePath(path, color, RING_WIDTH)

  strokePath(deviationPath, textColor, NEEDLE_WIDTH)
  strokePath(needlePath, surroundColor, NEEDLE_OUTLINE_WIDTH)
  strokePath(needlePath, textColor, NEEDLE_WIDTH)

  context.fillStyle = sample.color
  context.beginPath()
  context.arc(sample.centerX, sample.centerY, sample.radius, 0, 2 * Math.PI)
  context.fill()
  context.restore()
}

const canvasToPng = (canvas: HTMLCanvasElement) =>
  new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) return resolve(blob)

      reject(new Error('Canvas export failed'))
    }, 'image/png')
  })

export const renderBoundaryImage = async (pair: ColorPair, estimate: BoundaryEstimate) => {
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d')

  if (!context) throw new Error('Canvas 2D is not available')

  const rootStyle = getComputedStyle(document.documentElement)
  const surroundColor = rootStyle.getPropertyValue('--surround')
  const textColor = rootStyle.getPropertyValue('--text')
  const quietColor = rootStyle.getPropertyValue('--text-quiet')
  const fontFamily = rootStyle.fontFamily
  const centerX = IMAGE_WIDTH / 2
  const description = describeBoundary(pair, estimate)

  const texts: ImageText[] = [
    {
      text: description.firstName,
      x: NAME_INSET,
      baseline: 340,
      font: `400 17px ${fontFamily}`,
      color: textColor,
      align: 'left',
    },
    {
      text: description.secondName,
      x: IMAGE_WIDTH - NAME_INSET,
      baseline: 340,
      font: `400 17px ${fontFamily}`,
      color: textColor,
      align: 'right',
    },
    {
      text: description.heading,
      x: centerX,
      baseline: 412,
      font: `650 35px ${fontFamily}`,
      color: textColor,
      align: 'center',
    },
    {
      text: description.share,
      x: centerX,
      baseline: 454,
      font: `400 17px ${fontFamily}`,
      color: textColor,
      align: 'center',
    },
    {
      text: description.certainty,
      x: centerX,
      baseline: 488,
      font: `400 15px ${fontFamily}`,
      color: quietColor,
      align: 'center',
    },
    {
      text: t('appName'),
      x: centerX,
      baseline: 546,
      font: `700 17px ${fontFamily}`,
      color: textColor,
      align: 'center',
    },
  ]

  // Canvas silently falls back to a system font when a needed subset is not loaded yet.
  await Promise.all(texts.map(({ font, text }) => document.fonts.load(font, text)))

  canvas.width = IMAGE_WIDTH * PIXEL_RATIO
  canvas.height = IMAGE_HEIGHT * PIXEL_RATIO
  context.scale(PIXEL_RATIO, PIXEL_RATIO)
  context.fillStyle = surroundColor
  context.fillRect(0, 0, IMAGE_WIDTH, IMAGE_HEIGHT)
  drawArc(context, hueArcShapes(pair, estimate), textColor, surroundColor)

  for (const { text, x, baseline, font, color, align } of texts) {
    context.font = font
    context.fillStyle = color
    context.textAlign = align
    context.fillText(text, x, baseline)
  }

  return canvasToPng(canvas)
}
