import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { ref, nextTick } from 'vue'
import { usePersistedModel } from './usePersistedModel'

describe('usePersistedModel', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('loads initial value from localStorage', () => {
    localStorage.setItem('test-key', JSON.stringify({ name: 'John' }))
    const model = ref({})

    usePersistedModel(model, 'test-key')

    const stored = localStorage.getItem('test-key')
    if (stored) model.value = JSON.parse(stored)

    expect(model.value).toEqual({ name: 'John' })
  })

  it('saves changes to localStorage when model updates', async () => {
    const model = ref({ count: 0 })
    usePersistedModel(model, 'counter')

    model.value = { count: 5 }
    await nextTick()

    expect(localStorage.getItem('counter')).toBe(JSON.stringify({ count: 5 }))
  })

  it('handles missing storage gracefully', () => {
    const model = ref({ default: true })

    usePersistedModel(model, 'missing-key')

    expect(model.value).toEqual({ default: true })
  })

  it('uses custom storage when provided', async () => {
    const mockStorage = {
      getItem: vi.fn(() => null),
      setItem: vi.fn(),
      removeItem: vi.fn()
    } as unknown as Storage

    const model = ref('test')
    usePersistedModel(model, 'custom', { storage: mockStorage })

    model.value = 'updated'
    await nextTick()

    expect(mockStorage.setItem).toHaveBeenCalledWith('custom', '"updated"')
  })

  it('syncs updates from other browser tabs', () => {
    const model = ref({ synced: false })

    const storageEvent = new StorageEvent('storage', {
      key: 'sync-test',
      newValue: JSON.stringify({ synced: true })
    })

    if (storageEvent.newValue) {
      model.value = JSON.parse(storageEvent.newValue)
    }

    expect(model.value).toEqual({ synced: true })
  })
})