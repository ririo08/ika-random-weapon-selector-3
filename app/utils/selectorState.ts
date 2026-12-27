import type { Weapon } from '../types/Weapon'

export const categoryKeys: Record<string, string> = {
  シューター: 'shooter',
  ローラー: 'roller',
  チャージャー: 'charger',
  スロッシャー: 'slosher',
  スピナー: 'splatling',
  マニューバー: 'dualies',
  シェルター: 'brella',
  ブラスター: 'blaster',
  フデ: 'brush',
  ストリンガー: 'stringer',
  ワイパー: 'splatana',
}

export const allCategories = Object.keys(categoryKeys)

export const categoriesFromQuery = (query: unknown): string[] => {
  if (query === 'none') return []
  if (typeof query !== 'string') return [...allCategories]

  const keys = query.split(',')
  const selected = allCategories.filter((category) => keys.includes(categoryKeys[category]!))
  // An unrecognized link must not accidentally disable every category.
  return selected.length > 0 ? selected : [...allCategories]
}

export const categoriesToQuery = (categories: readonly string[]): string | undefined => {
  const selected = allCategories.filter((category) => categories.includes(category))
  if (selected.length === allCategories.length) return undefined
  if (selected.length === 0) return 'none'
  return selected.map((category) => categoryKeys[category]).join(',')
}

export const weaponFromQuery = (weapons: readonly Weapon[], query: unknown): Weapon | undefined =>
  typeof query === 'string' ? weapons.find((weapon) => weapon.FileName === query) : undefined
