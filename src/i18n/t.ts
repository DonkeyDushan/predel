import translations from './cs.json'

export type TranslationKey = keyof typeof translations

export const t = (key: TranslationKey, values: Record<string, string | number> = {}) =>
  translations[key].replace(/\{(\w+)\}/g, (placeholder, name: string) =>
    String(values[name] ?? placeholder),
  )
