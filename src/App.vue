<script setup lang="ts">
  import { onMounted } from 'vue'
  import { useTransformersStore } from '@/stores/transformer'
  import { useFiltersStore } from '@/stores/filters'
  import { storeToRefs } from 'pinia'
  import TableComponent from '@/components/TableComponent.vue'
  import ChartComponent from '@/components/ChartComponent.vue'
  import TableControls from '@/components/TableControls.vue'

  const filtersStore = useFiltersStore()

  const { filters, search, sort, chartIds } = storeToRefs(filtersStore)

  const transformers = useTransformersStore()

  onMounted(async () => {
    await transformers.fetchData()
    
    if(!localStorage.getItem('transformers:chartIds')) {
      chartIds.value = transformers.data
        .filter(t => t.lastTenVoltageReadings.length > 0)
        .map(t => t.assetId - 1)
    } 
  })
</script>

<template>
  <main class="text-gray-900 max-w-250 min-w-135 mx-auto">
    <header class="mb-6 flex items-center justify-between">
      <img src="/public/logo.svg" alt="logo">
      <div class="text-right">
        <h1 class="font-semibold">Transformers</h1>
        <p class="text-m text-gray-600">Last 10 voltage readings chart</p>
      </div>
    </header>

    <div
      v-if="transformers.error"
      class="mb-4 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-800"
    >
      <div class="flex items-center justify-between gap-4">
        <span>{{ transformers.error }}</span>
      </div>
    </div>

    <div v-else>
      <TableControls
        :options="transformers.filterOptions"
        v-model:filter="filters"
        v-model:search="search"
      />
      <TableComponent
        v-model:sort="sort"
        :rows="transformers.filteredData"
        :columns="['name', 'region', 'health']"
      />
      <template v-if="transformers.data.length">
        <ChartComponent
          :data="transformers.data"
          :filtered-data="transformers.filteredData"
        />
      </template>
    </div>
  </main>
</template>
