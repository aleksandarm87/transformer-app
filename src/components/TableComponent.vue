<script setup lang="ts">
  import type { Transformer, Sort } from '@/types/transformer'

  // Props
  defineProps<{
    rows: Transformer[]
    columns: (keyof Transformer)[]
  }>()

  // Model
  const sort = defineModel<Sort>("sort", { default: null })

  // Methods
  function toggleSort(col: string) {
    if (!sort.value || sort.value.key !== col) {
      sort.value = { key: col, dir: "asc" }
      return
    }
    
    if (sort.value.dir === "asc") {
      sort.value = { key: col, dir: "desc" }
      return
    }
    
    sort.value = null
  }
</script>

<template>
  <div class="overflow-hidden rounded-lg border border-gray-300 box-border">
    <table class="w-full border-collapse">
      <thead>
        <tr class="bg-[#78b9e7] text-white">
          <th
            v-for="column in columns"
            :key="column"
            class="border-r last:border-r-0 border-gray-300 p-5 font-normal cursor-pointer relative"
            @click="toggleSort(column)"
          >
            <span class="select-none">
              {{ column.toUpperCase() }}
            </span>
            <template v-if="sort?.key === column">
              <i
                :class="sort.dir === 'asc' ? 'icon-arrow-down' : 'icon-arrow-up'"
                class="text-[10px] absolute right-5 top-[50%] -translate-y-1.25 select-none"
              />
            </template>
          </th>
        </tr>
      </thead>

      <tbody>
        <tr
          v-for="(row) in rows"
          :key="row.assetId"
          class="last:[&>td]:border-b-0"
        >
          <template v-for="column in columns" :key="column">
            <td class="border-r border-b last:border-r-0 border-gray-300 px-5 py-4">
              {{ row[column] }}
            </td>
          </template>
        </tr>
      </tbody>
    </table>
    <p
      v-if="!rows.length"
      class="mt-4 mb-10 text-sm text-gray-600"
    >
      No data to display.
    </p>
  </div>
</template>

<style scoped>
</style>