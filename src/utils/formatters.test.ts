import { describe, it, expect } from 'vitest'
import { formatTransformerName } from './formatters'

describe('formatTransformerName', () => {
  it('removes Transformer from string', () => {
    expect(formatTransformerName('MyTransformer')).toBe('My')
  })

  it('removes transformer case insensitive', () => {
    expect(formatTransformerName('transformer')).toBe('')
    expect(formatTransformerName('TRANSFORMER')).toBe('')
  })

  it('trims whitespace after removal', () => {
    expect(formatTransformerName('My Transformer')).toBe('My')
    expect(formatTransformerName('Transformer Test')).toBe('Test')
  })

  it('handles empty string', () => {
    expect(formatTransformerName('')).toBe('')
  })

  it('leaves string unchanged if no Transformer word', () => {
    expect(formatTransformerName('MyClass')).toBe('MyClass')
  })
})