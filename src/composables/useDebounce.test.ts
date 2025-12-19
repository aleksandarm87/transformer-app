import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { ref, nextTick } from 'vue'
import { useDebounce } from './useDebounce'

describe('useDebounce', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('initializes with source value', () => {
    const source = ref('initial')
    const debouncedValue = useDebounce(source)

    expect(debouncedValue.value).toBe('initial')
  })

  it('debounces changes with default wait time', async () => {
    const source = ref('initial')
    const debouncedValue = useDebounce(source)

    debouncedValue.value = 'changed'
    await nextTick()

    expect(source.value).toBe('initial')

    vi.advanceTimersByTime(299)
    expect(source.value).toBe('initial')

    vi.advanceTimersByTime(1)
    expect(source.value).toBe('changed')
  })

  it('respects custom wait time', async () => {
    const source = ref('initial')
    const debouncedValue = useDebounce(source, 500)

    debouncedValue.value = 'changed'
    await nextTick()

    vi.advanceTimersByTime(499)
    expect(source.value).toBe('initial')

    vi.advanceTimersByTime(1)
    expect(source.value).toBe('changed')
  })

  it('resets timer on changes', async () => {
    const source = ref('initial')
    const debouncedValue = useDebounce(source, 300)

    debouncedValue.value = 'first'
    await nextTick()
    vi.advanceTimersByTime(200)

    debouncedValue.value = 'second'
    await nextTick()
    vi.advanceTimersByTime(200)

    expect(source.value).toBe('initial')

    vi.advanceTimersByTime(100)
    expect(source.value).toBe('second')
  })

  it('syncs when source changes externally', async () => {
    const source = ref('initial')
    const debouncedValue = useDebounce(source)

    source.value = 'changed from source'
    await nextTick()

    expect(debouncedValue.value).toBe('changed from source')
  })
})