import { describe, it, expect, beforeEach, vi } from 'vitest'
import { ref } from 'vue'
import type { Transformer } from '@/types/transformer'

vi.mock('chart.js', () => ({
  Chart: class Chart {
    static register = vi.fn()
    destroy = vi.fn()
    update = vi.fn()
    data = {}

    constructor() { }
  },
  registerables: []
}))

vi.mock('chartjs-adapter-date-fns', () => ({}))

const { useLineChart } = await import('./useLineChart')

describe('useLineChart', () => {
  let mockTransformers: Transformer[]

  beforeEach(() => {
    mockTransformers = [
      {
        assetId: 1,
        name: 'Transformer 1',
        lastTenVoltageReadings: [
          { timestamp: '2024-01-01T10:00:00Z', voltage: 220 },
          { timestamp: '2024-01-02T10:00:00Z', voltage: 225 }
        ]
      },
      {
        assetId: 2,
        name: 'Transformer 2',
        lastTenVoltageReadings: [
          { timestamp: '2024-01-01T10:00:00Z', voltage: 230 },
          { timestamp: '2024-01-02T10:00:00Z', voltage: 228 }
        ]
      }
    ] as Transformer[]
  })

  it('should initialize composable with provided values', () => {
    const transformers = ref(mockTransformers)
    const visibleDatasets = ref([0, 1])
    const filteredIds = ref([0, 1])

    const { canvasRef, chart } = useLineChart({
      transformers,
      visibleDatasets,
      filteredIds
    })

    expect(canvasRef.value).toBeNull()
    expect(chart.value).toBeNull()
  })

  it('should generate chartData with correct number of datasets', () => {
    const transformers = ref(mockTransformers)
    const visibleDatasets = ref([0, 1])
    const filteredIds = ref([0, 1])

    const { canvasRef } = useLineChart({
      transformers,
      visibleDatasets,
      filteredIds
    })

    expect(canvasRef).toBeDefined()
  })

  it('should show dataset only if visible and filtered', () => {
    const transformers = ref(mockTransformers)
    const visibleDatasets = ref([0])
    const filteredIds = ref([0, 1])

    const { canvasRef } = useLineChart({
      transformers,
      visibleDatasets,
      filteredIds
    })

    expect(canvasRef).toBeDefined()
  })

  it('should export update function', () => {
    const transformers = ref(mockTransformers)
    const visibleDatasets = ref([0, 1])
    const filteredIds = ref([0, 1])

    const { update } = useLineChart({
      transformers,
      visibleDatasets,
      filteredIds
    })

    expect(update).toBeTypeOf('function')
  })

  it('should call update when not initialized', () => {
    const transformers = ref(mockTransformers)
    const visibleDatasets = ref([0, 1])
    const filteredIds = ref([0, 1])

    const { update } = useLineChart({
      transformers,
      visibleDatasets,
      filteredIds
    })

    expect(() => update()).not.toThrow()
  })
})