import { useState } from 'react'
import type { BoundaryEstimate } from '../boundaryEstimator'
import type { ColorPair } from '../colorPairs'
import { copyOrDownloadImage, type CopyOutcome } from '../copyOrDownloadImage'
import { t } from '../i18n/t'
import { renderBoundaryImage } from '../renderBoundaryImage'

interface CopyImageButtonProps {
  pair: ColorPair
  estimate: BoundaryEstimate
}

export const CopyImageButton = ({ pair, estimate }: CopyImageButtonProps) => {
  const [copyStatus, setCopyStatus] = useState<CopyOutcome | 'idle' | 'failed'>('idle')

  const handleCopy = async () => {
    setCopyStatus('idle')

    try {
      const imagePromise = renderBoundaryImage(pair, estimate)

      setCopyStatus(await copyOrDownloadImage(imagePromise, `predel-${pair.id}.png`))
    } catch {
      setCopyStatus('failed')
    }
  }

  return (
    <div className="copy-image">
      <button type="button" className="primary-button" onClick={handleCopy}>
        {t('share.copyImage')}
      </button>
      <p className="note" role="status">
        {copyStatus !== 'idle' && t(`share.${copyStatus}`)}
      </p>
    </div>
  )
}
