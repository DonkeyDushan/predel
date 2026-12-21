import { useEffect, useState } from 'react'
import type { ColorPair } from '../colorPairs'
import { hueAt, hueToCss } from '../hueColor'
import { t } from '../i18n/t'
import { TRIAL_COUNT } from '../trialCount'

/** Neutral pause so the previous sample's afterimage fades. */
const REVEAL_DELAY_MS = 450

interface ColorTrialProps {
  pair: ColorPair
  samplePosition: number
  trialNumber: number
  onAnswer: (isFirstColor: boolean) => void
  onLeave: () => void
}

export const ColorTrial = ({
  pair,
  samplePosition,
  trialNumber,
  onAnswer,
  onLeave,
}: ColorTrialProps) => {
  const [revealedTrialNumber, setRevealedTrialNumber] = useState(0)

  const isRevealed = revealedTrialNumber === trialNumber
  const sampleColor = hueToCss(hueAt(pair, samplePosition))

  const handleAnswer = (isFirstColor: boolean) => {
    if (isRevealed) onAnswer(isFirstColor)
  }

  useEffect(() => {
    const revealTimer = window.setTimeout(
      () => setRevealedTrialNumber(trialNumber),
      REVEAL_DELAY_MS,
    )

    return () => window.clearTimeout(revealTimer)
  }, [trialNumber])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.repeat) return
      if (event.key === 'ArrowLeft') handleAnswer(true)
      if (event.key === 'ArrowRight') handleAnswer(false)
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => window.removeEventListener('keydown', handleKeyDown)
  })

  return (
    <main className="trial">
      <header className="trial-header">
        <button type="button" className="text-button" onClick={onLeave}>
          {t('action.otherPair')}
        </button>
        <p aria-live="polite">
          {t('trial.progress', { current: trialNumber, total: TRIAL_COUNT })}
        </p>
      </header>
      <div className="sample" style={isRevealed ? { backgroundColor: sampleColor } : undefined} />
      <div className="trial-controls">
        <h1>{t('trial.question')}</h1>
        <div className="answers">
          <button type="button" aria-disabled={!isRevealed} onClick={() => handleAnswer(true)}>
            {t(`color.${pair.first}`)}
          </button>
          <button type="button" aria-disabled={!isRevealed} onClick={() => handleAnswer(false)}>
            {t(`color.${pair.second}`)}
          </button>
        </div>
        <p className="note keyboard-note">{t('trial.keyboard')}</p>
      </div>
    </main>
  )
}
