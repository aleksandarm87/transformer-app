import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount, VueWrapper } from '@vue/test-utils'
import { nextTick } from 'vue'
import type { FilterOptions } from '@/types/transformer'

vi.mock('@/composables/useDebounce', () => ({
  useDebounce: (value: any) => value
}))

import TableControls from './TableControls.vue'

describe('TableControls', () => {
  const mockOptions: FilterOptions = {
    name: ['Transformer Echo', 'Transformer Alpha', 'Transformer Beta'],
    region: ['Manchester', 'London', 'Birmingham'],
    health: ['Critical', 'Healthy', 'Warning']
  }

  let wrapper: VueWrapper

  beforeEach(() => {
    wrapper = mount(TableControls, {
      props: {
        options: mockOptions,
        search: '',
        filter: {}
      },
      global: {
        directives: {
          'click-outside': {}
        }
      }
    })
  })

  it('renders search input', () => {
    expect(wrapper.find('input[type="text"]').exists()).toBe(true)
  })

  it('emits search update on input', async () => {
    const input = wrapper.find('input[type="text"]')
    await input.setValue('Echo')

    expect(wrapper.emitted('update:search')).toBeTruthy()
  })

  it('shows filter icon', () => {
    const icon = wrapper.find('i')
    expect(icon.classes()).toContain('icon-filter-off')
  })

  it('changes icon when filters applied', async () => {
    await wrapper.setProps({ filter: { health: ['Critical'] } })

    const icon = wrapper.find('i')
    expect(icon.classes()).toContain('icon-filter-on')
  })

  it('toggles filter menu on click', async () => {
    await wrapper.find('span').trigger('click')
    await nextTick()

    expect(wrapper.find('.absolute').exists()).toBe(true)
  })

  it('renders filter options when open', async () => {
    await wrapper.find('span').trigger('click')
    await nextTick()

    expect(wrapper.text()).toContain('NAME')
    expect(wrapper.text()).toContain('Manchester')
  })

  it('renders checkboxes for filter options', async () => {
    await wrapper.find('span').trigger('click')
    await nextTick()

    const checkbox = wrapper.find('input[value="Critical"]')
    expect(checkbox.exists()).toBe(true)
    expect(checkbox.attributes('type')).toBe('checkbox')
  })
})