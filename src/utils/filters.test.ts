import { describe, it, expect } from 'vitest'
import { matchesSearch, matchesFilter, matchesAllFilters, sortRows } from './filters'
import type { Transformer, TransformerFilters } from '@/types/transformer'

const mockTransformer: Transformer = {
  assetId: 1,
  name: 'Transformer Alpha',
  region: 'London',
  health: 'Good',
  lastTenVoltageReadings: [
    { timestamp: '2024-01-01T10:00:00Z', voltage: 220 }
  ]
}

describe('matchesSearch', () => {
  it('returns true when query is empty', () => {
    expect(matchesSearch(mockTransformer, '')).toBe(true)
  })

  it('finds match in default name field', () => {
    expect(matchesSearch(mockTransformer, 'alpha')).toBe(true)
  })

  it('returns false when no match', () => {
    expect(matchesSearch(mockTransformer, 'xyz')).toBe(false)
  })

  it('searches in specified field', () => {
    expect(matchesSearch(mockTransformer, 'london', 'region')).toBe(true)
  })
})

describe('matchesFilter', () => {
  it('returns true for empty filter', () => {
    expect(matchesFilter(mockTransformer, 'region', '')).toBe(true)
  })

  it('matches single string filter', () => {
    expect(matchesFilter(mockTransformer, 'health', 'good')).toBe(true)
  })

  it('matches array filter', () => {
    expect(matchesFilter(mockTransformer, 'health', ['Good', 'Excellent'])).toBe(true)
  })

  it('returns false when no match in array', () => {
    expect(matchesFilter(mockTransformer, 'health', ['Poor', 'Critical'])).toBe(false)
  })

  it('handles empty array as no filter', () => {
    expect(matchesFilter(mockTransformer, 'region', [])).toBe(true)
  })
})

describe('matchesAllFilters', () => {
  it('returns true for empty filters object', () => {
    expect(matchesAllFilters(mockTransformer, {})).toBe(true)
  })

  it('matches all filters when they all pass', () => {
    const filters: TransformerFilters = {
      region: 'london',
      health: 'good'
    }
    expect(matchesAllFilters(mockTransformer, filters)).toBe(true)
  })

  it('returns false when any filter fails', () => {
    const filters: TransformerFilters = {
      region: 'manchester',
      health: 'good'
    }
    expect(matchesAllFilters(mockTransformer, filters)).toBe(false)
  })
})

describe('sortRows', () => {
  const rows: Transformer[] = [
    {
      assetId: 3,
      name: 'Transformer Echo',
      region: 'Manchester',
      health: 'Good',
      lastTenVoltageReadings: []
    },
    {
      assetId: 1,
      name: 'Transformer Bravo',
      region: 'Birmingham',
      health: 'Excellent',
      lastTenVoltageReadings: []
    },
    {
      assetId: 2,
      name: 'Transformer Delta',
      region: 'Liverpool',
      health: 'Critical',
      lastTenVoltageReadings: []
    }
  ]

  it('returns original array when no sort config', () => {
    expect(sortRows(rows, null)).toBe(rows)
  })

  it('sorts ascending by name', () => {
    const sorted = sortRows(rows, { key: 'name', dir: 'asc' })
    expect(sorted[0]?.name).toBe('Transformer Bravo')
    expect(sorted[2]?.name).toBe('Transformer Echo')
  })

  it('sorts descending by name', () => {
    const sorted = sortRows(rows, { key: 'name', dir: 'desc' })
    expect(sorted[0]?.name).toBe('Transformer Echo')
    expect(sorted[2]?.name).toBe('Transformer Bravo')
  })

  it('sorts by region', () => {
    const sorted = sortRows(rows, { key: 'region', dir: 'asc' })
    expect(sorted[0]?.region).toBe('Birmingham')
    expect(sorted[2]?.region).toBe('Manchester')
  })

  it('does not mutate original array', () => {
    const original = [...rows]
    sortRows(rows, { key: 'name', dir: 'asc' })
    expect(rows).toEqual(original)
  })
})