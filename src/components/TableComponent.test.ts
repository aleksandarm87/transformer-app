import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import TableComponent from './TableComponent.vue'
import type { Transformer } from '@/types/transformer'

describe('TableComponent', () => {
  const mockData: Transformer[] = [
    {
      assetId: 1,
      name: 'Transformer Alpha',
      region: 'London',
      health: 'Healthy',
      lastTenVoltageReadings: []
    },
    {
      assetId: 2,
      name: 'Transformer Beta',
      region: 'Manchester',
      health: 'Critical',
      lastTenVoltageReadings: []
    }
  ]

  const columns: (keyof Transformer)[] = ['assetId', 'name', 'region', 'health']

  it('renders table with headers', () => {
    const wrapper = mount(TableComponent, {
      props: { rows: mockData, columns }
    })

    expect(wrapper.find('thead').exists()).toBe(true)
    expect(wrapper.text()).toContain('ASSETID')
    expect(wrapper.text()).toContain('NAME')
  })

  it('renders all rows', () => {
    const wrapper = mount(TableComponent, {
      props: { rows: mockData, columns }
    })

    const rows = wrapper.findAll('tbody tr')
    expect(rows.length).toBe(2)
  })

  it('displays row data correctly', () => {
    const wrapper = mount(TableComponent, {
      props: { rows: mockData, columns }
    })

    expect(wrapper.text()).toContain('Transformer Alpha')
    expect(wrapper.text()).toContain('London')
  })

  it('shows message when no data', () => {
    const wrapper = mount(TableComponent, {
      props: { rows: [], columns }
    })

    expect(wrapper.text()).toContain('No data to display.')
  })

  it('toggles sort on header click', async () => {
    const wrapper = mount(TableComponent, {
      props: { rows: mockData, columns, sort: null }
    })

    const header = wrapper.find('th')
    await header.trigger('click')

    expect(wrapper.emitted('update:sort')).toBeTruthy()
    const emitted = wrapper.emitted('update:sort')?.[0]?.[0] as any
    expect(emitted.key).toBe('assetId')
    expect(emitted.dir).toBe('asc')
  })

  it('cycles through sort states', async () => {
    const wrapper = mount(TableComponent, {
      props: { rows: mockData, columns, sort: null }
    })

    const header = wrapper.find('th')

    await header.trigger('click')
    await nextTick()
    let emitted = wrapper.emitted('update:sort')?.[0]?.[0] as any
    expect(emitted.dir).toBe('asc')

    await wrapper.setProps({ sort: { key: 'assetId', dir: 'asc' } })
    await header.trigger('click')
    await nextTick()
    emitted = wrapper.emitted('update:sort')?.[1]?.[0] as any
    expect(emitted.dir).toBe('desc')

    await wrapper.setProps({ sort: { key: 'assetId', dir: 'desc' } })
    await header.trigger('click')
    await nextTick()
    emitted = wrapper.emitted('update:sort')?.[2]?.[0] as any
    expect(emitted).toBeNull()
  })

  it('shows sort icon when sorted', async () => {
    const wrapper = mount(TableComponent, {
      props: {
        rows: mockData,
        columns,
        sort: { key: 'name', dir: 'asc' }
      }
    })

    const icon = wrapper.find('i')
    expect(icon.exists()).toBe(true)
    expect(icon.classes()).toContain('icon-arrow-down')
  })

  it('changes icon direction for desc sort', async () => {
    const wrapper = mount(TableComponent, {
      props: {
        rows: mockData,
        columns,
        sort: { key: 'name', dir: 'desc' }
      }
    })

    const icon = wrapper.find('i')
    expect(icon.classes()).toContain('icon-arrow-up')
  })
})