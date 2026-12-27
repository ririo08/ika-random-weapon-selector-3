import { describe, expect, test } from 'bun:test'
import { allCategories, categoriesFromQuery, categoriesToQuery, weaponFromQuery } from '../app/utils/selectorState'

describe('selector URL state', () => {
  test('omits URL filters when every category is selected', () => {
    expect(categoriesToQuery(allCategories)).toBeUndefined()
    expect(categoriesFromQuery(undefined)).toEqual(allCategories)
  })

  test('preserves an explicitly empty filter', () => {
    expect(categoriesToQuery([])).toBe('none')
    expect(categoriesFromQuery('none')).toEqual([])
  })

  test('round trips known categories in a stable order', () => {
    expect(categoriesToQuery(['ローラー', 'シューター', 'シューター'])).toBe('shooter,roller')
    expect(categoriesFromQuery('roller,unknown,shooter,shooter')).toEqual(['シューター', 'ローラー'])
  })

  test('treats malformed links as defaults', () => {
    expect(categoriesFromQuery('')).toEqual(allCategories)
    expect(categoriesFromQuery('invalid')).toEqual(allCategories)
    expect(categoriesFromQuery(['roller', 'none'])).toEqual(allCategories)
  })

  test('only resolves weapons that exist in the current roster', () => {
    const weapons = [{ Category: 'シューター', Name: 'スプラシューター', FileName: 'シューター_スプラシューター.webp' }]
    expect(weaponFromQuery(weapons, weapons[0]!.FileName)).toEqual(weapons[0]!)
    expect(weaponFromQuery(weapons, '../unknown.webp')).toBeUndefined()
    expect(weaponFromQuery(weapons, [weapons[0]!.FileName])).toBeUndefined()
  })
})
