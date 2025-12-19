import { defineStore } from 'pinia'
import { ref } from 'vue'
import { usePersistedModel } from '@/composables/usePersistedModel'
import type { Sort, TransformerFilters } from '@/types/transformer'

export const useFiltersStore = defineStore('filters', () => {
  const filters = ref<TransformerFilters>({})
  const search = ref('')
  const sort = ref<Sort>(null)
  const chartIds = ref<number[]>([])

  // Persist
  usePersistedModel(filters, 'transformers:filters', { deep: true })
  usePersistedModel(search, 'transformers:search')
  usePersistedModel(sort, 'transformers:sort')
  usePersistedModel(chartIds, 'transformers:chartIds')

  function setChartIds(ids: number[]) {
    chartIds.value = ids
  }

  function reset() {
    filters.value = {}
    search.value = ''
    sort.value = null
    chartIds.value = []
  }

  return {
    filters,
    search,
    sort,
    chartIds,
    setChartIds,
    reset
  }
})
