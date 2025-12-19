import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Transformer } from '@/types/transformer'
import { useFiltersStore } from './filters'
import { matchesAllFilters, matchesSearch, sortRows } from '@/utils/filters'


export const useTransformersStore = defineStore('transformer', () => {
  const data = ref<Transformer[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const filtersStore = useFiltersStore()

  async function fetchData() {
    loading.value = true
    error.value = null

    try {
      const res = await fetch('sampledata.json')

      if (!res.ok) throw new Error(`HTTP ${res.status}`)

      data.value = (await res.json()) as Transformer[]

    } catch(e: any) {
      error.value = e?.message ?? 'Failed to load data'
      console.error(error.value)
    } finally {
      loading.value = false
    }
  }

  const filteredData = computed(() => {
    const searchQuery = filtersStore.search.trim().toLowerCase()

    const filtered = data.value.filter(row =>
      matchesSearch(row, searchQuery) &&
      matchesAllFilters(row, filtersStore.filters)
    )

    return sortRows(filtered, filtersStore.sort)
  })

  const filterOptions = computed(() => ({
    region: [...new Set(data.value.map(r => r.region).filter(Boolean))],
    health: [...new Set(data.value.map(r => r.health).filter(Boolean))]
  }))


  return {
    data,
    filteredData,
    filterOptions,
    loading,
    error,
    fetchData
  }
})