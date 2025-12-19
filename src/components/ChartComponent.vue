<script setup lang="ts">
  import { computed } from 'vue'
  import { storeToRefs } from 'pinia'
  import type { Transformer } from '@/types/transformer'
  import { useLineChart } from '@/composables/useLineChart'
  import { useFiltersStore } from '@/stores/filters'
  import { formatTransformerName } from '@/utils/formatters'

  // Props
  const props = defineProps<{
    data: Transformer[]
    filteredData: Transformer[]
  }>()

  // Store
  const filterStore = useFiltersStore()
  const { chartIds } = storeToRefs(filterStore)

  // Computed
  const filteredIds = computed(() =>
    props.filteredData.map(i => i.assetId - 1)
  )

  // Composables
  const lineChart = useLineChart({
    transformers: computed(() => props.data),
    visibleDatasets: chartIds,
    filteredIds
  })

  // Helpers
  const getColor = (index: number) => {
    return lineChart.chart.value?.getDatasetMeta(index)?.dataset?.options?.borderColor ?? '#000'
  }
</script>

<template>
  <section class="relative w-full mt-10 rounded-md border border-gray-200 p-4 box-border">
    <h2 class="mb-3 text-lg font-medium">
      Voltage (last 10 readings)
    </h2>
    <div 
      v-if="lineChart.chart" 
      class="flex flex-wrap gap-5 justify-center"
    >
      <template
        v-for="(transformer, transformerIndex) in data"
        :key="transformer.name"
      >
        <div 
          v-if="filteredIds.includes(transformerIndex)" 
          class="flex items-center"
        >
          <input
            type="checkbox"
            :value="transformerIndex"
            :id="transformer.name"
            v-model="chartIds"
          />
          <label
            :for="transformer.name"
            class="ml-2 cursor-pointer select-none"
            :style="{ color: getColor(transformerIndex) }"
          >
            {{ formatTransformerName(transformer.name) }}
          </label>
        </div>
      </template>
    </div>

    <canvas :ref="lineChart.canvasRef"></canvas>
  </section>
</template>