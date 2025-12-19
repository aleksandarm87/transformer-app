<script setup lang="ts">
  import { ref, computed } from 'vue'
  import { useDebounce } from '@/composables/useDebounce'
  import type { FilterOptions } from '@/types/transformer'

  // Types
  type Model = Record<string, string | string[] | null>

  // Props
  const props = defineProps<{
    options: FilterOptions
  }>()

  // State
  const isOpen = ref(false)

  // Models
  const filter = defineModel<Model>('filter', { default: () => ({}) })
  const search = defineModel<string>('search', { default: "" })
  const searchDebounced = useDebounce(search, 500)

  // Computed
  const filterIcon = computed(() => 
    Object.keys(filter.value).length === 0 
      ? 'icon-filter-off' 
      : 'icon-filter-on'
  )

  const optionKeys = computed(() => 
    Object.keys(props.options) as (keyof FilterOptions)[]
  )

  // Methods
  const filterMenu = () => {
    isOpen.value = !isOpen.value
  }

  function onChangeFilter(key: string, value: string, checked: boolean) {
    const current = new Set(filter.value[key] || [])
    
    if (checked) {
      current.add(value)
    } else {
      current.delete(value)
    }
    
    if (current.size === 0) {
      delete filter.value[key]
    } else {
      filter.value[key] = Array.from(current)
    }
  }
</script>

<template>
  <div class="flex mb-4 w-full justify-between">
    <input
      type="text"
      v-model="searchDebounced"
      class="w-100 p-2 border border-gray-300 rounded-md outline-none"
      placeholder="Search"
    >
    <div class="relative" v-click-outside="() => (isOpen = false)">
      <span @click="filterMenu" class="text-gray-500 cursor-pointer">
        Filter
        <i :class="[ filterIcon, 'relative top-0.75 text-[20px]' ]"/>
      </span>
      <Transition
        enter-active-class="transition-opacity duration-200"
        enter-from-class="opacity-0"
        leave-active-class="transition-opacity duration-200"
        leave-to-class="opacity-0"
      >
        <div
          v-if="isOpen"
          class="absolute flex right-0 bg-white border border-gray-300 rounded-md z-10 shadow-lg"
        >
          <div
            v-for="key in optionKeys"
            :key="key"
            class="flex flex-col p-3 font-normal"
          >
            <span class="text-gray-400">{{ key.toUpperCase() }}</span>
            <div
              v-for="opt in options[key]"
              :key="opt"
              class="flex text-left"
            >
              <input
                @change="onChangeFilter(key, opt, ($event.target as HTMLInputElement).checked)"
                :checked="Array.isArray(filter[key]) && filter[key].includes(opt)"
                :value="opt"
                type="checkbox"
                class="mr-2"
              />
              <label for="">{{ opt }}</label>
            </div>
          </div>
        </div>
      </Transition>
    </div>
  </div>
</template>

<style scoped>
</style>
