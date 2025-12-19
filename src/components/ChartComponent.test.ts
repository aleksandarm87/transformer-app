import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import ChartComponent from './ChartComponent.vue'
import type { Transformer } from '@/types/transformer'

vi.mock('@/composables/useLineChart', () => ({
  useLineChart: () => ({
    chart: { value: null },
    canvasRef: vi.fn()
  })
}))

vi.mock('@/utils/formatters', () => ({
  formatTransformerName: (name: string) => name.replace('Transformer ', '')
}))

describe('ChartComponent', () => {
  const mockData: Transformer[] = [
    {
      assetId: 1,
      name: 'Transformer Alpha',
      region: 'London',
      health: 'Healthy',
      lastTenVoltageReadings: [
        { timestamp: '2024-01-01T00:00:00Z', voltage: 20000 }
      ]
    },
    {
      assetId: 2,
      name: 'Transformer Beta',
      region: 'Manchester',
      health: 'Critical',
      lastTenVoltageReadings: [
        { timestamp: '2024-01-01T00:00:00Z', voltage: 18000 }
      ]
    }
  ]

  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('renders title', () => {
    const wrapper = mount(ChartComponent, {
      props: {
        data: mockData,
        filteredData: mockData
      }
    })

    expect(wrapper.text()).toContain('Voltage (last 10 readings)')
  })

  it('renders canvas element', () => {
    const wrapper = mount(ChartComponent, {
      props: {
        data: mockData,
        filteredData: mockData
      }
    })

    expect(wrapper.find('canvas').exists()).toBe(true)
  })

  it('renders checkboxes for filtered transformers', () => {
    const wrapper = mount(ChartComponent, {
      props: {
        data: mockData,
        filteredData: [mockData[0]] as Transformer[]
      }
    })

    const checkboxes = wrapper.findAll('input[type="checkbox"]')
    expect(checkboxes.length).toBe(1)
  })

  it('formats transformer names', () => {
    const wrapper = mount(ChartComponent, {
      props: {
        data: mockData,
        filteredData: mockData
      }
    })

    expect(wrapper.text()).toContain('Alpha')
    expect(wrapper.text()).toContain('Beta')
  })

  it('filters out non-matching transformers', () => {
    const wrapper = mount(ChartComponent, {
      props: {
        data: mockData,
        filteredData: [mockData[0]] as Transformer[]
      }
    })

    expect(wrapper.text()).toContain('Alpha')
    expect(wrapper.text()).not.toContain('Beta')
  })
})