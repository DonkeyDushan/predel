export type CopyOutcome = 'copied' | 'downloaded'

const downloadImage = (image: Blob, fileName: string) => {
  const imageUrl = URL.createObjectURL(image)
  const link = document.createElement('a')

  link.href = imageUrl
  link.download = fileName
  link.click()
  // Revoking in the same task can cancel the download.
  window.setTimeout(() => URL.revokeObjectURL(imageUrl))
}

/** Takes a promise: Safari allows the clipboard only synchronously within the click. */
export const copyOrDownloadImage = async (
  imagePromise: Promise<Blob>,
  fileName: string,
): Promise<CopyOutcome> => {
  try {
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': imagePromise })])

    return 'copied'
  } catch {
    downloadImage(await imagePromise, fileName)

    return 'downloaded'
  }
}
