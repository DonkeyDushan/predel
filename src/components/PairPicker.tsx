import type { CSSProperties } from 'react'
import { COLOR_PAIRS, type ColorPair } from '../colorPairs'
import { pairGradientStops } from '../hueColor'
import { t } from '../i18n/t'

interface PairPickerProps {
  onSelect: (pair: ColorPair) => void
}

export const PairPicker = ({ onSelect }: PairPickerProps) => (
  <main className="picker">
    <header className="picker-intro">
      <p className="wordmark">{t('appName')}</p>
      <h1>{t('home.question')}</h1>
      <p>{t('home.instructions')}</p>
    </header>
    <ul className="pair-list">
      {COLOR_PAIRS.map((pair) => (
        <li key={pair.id}>
          <button
            type="button"
            className="pair-button"
            style={{ '--pair-stops': pairGradientStops(pair) } as CSSProperties}
            onClick={() => onSelect(pair)}
          >
            <span className="pair-strip" aria-hidden="true" />
            <span className="pair-names">
              <span>{t(`color.${pair.first}`)}</span>
              <span>{t(`color.${pair.second}`)}</span>
            </span>
          </button>
        </li>
      ))}
    </ul>
    <p className="note">{t('home.note')}</p>
  </main>
)
