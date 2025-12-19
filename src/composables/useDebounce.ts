import { ref, watch, onBeforeUnmount, type Ref } from "vue"

export function useDebounce(source: Ref<string>, wait = 300) {
  const debouncedValue = ref(source.value)
  let timeout: number | undefined

  watch(debouncedValue, (newValue) => {
    window.clearTimeout(timeout)
    timeout = window.setTimeout(() => {
      source.value = newValue
    }, wait)
  })

  watch(source, (newValue) => {
    if (newValue !== debouncedValue.value) debouncedValue.value = newValue
  })

  onBeforeUnmount(() => window.clearTimeout(timeout))

  return debouncedValue
}
