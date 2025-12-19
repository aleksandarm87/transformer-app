import { watch, onMounted, onBeforeUnmount, type Ref } from 'vue'

interface PersistOptions {
  deep?: boolean
  storage?: Storage
}

export function usePersistedModel<T>(
  model: Ref<T>,
  key: string,
  options: PersistOptions = {}
) {
  const { deep = true, storage = localStorage } = options

  const loadFromStorage = () => {
    try {
      const stored = storage.getItem(key)
      if (stored) {
        model.value = JSON.parse(stored)
      }
    } catch {
      storage.removeItem(key)
    }
  }

  const saveToStorage = (value: T) => {
    storage.setItem(key, JSON.stringify(value))
  }

  const syncFromOtherTabs = (event: StorageEvent) => {
    if (event.key === key && event.newValue) {
      try {
        model.value = JSON.parse(event.newValue)
      } catch {
        storage.removeItem(key)
      }
    }
  }

  onMounted(() => {
    loadFromStorage()
    window.addEventListener('storage', syncFromOtherTabs)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('storage', syncFromOtherTabs)
  })

  watch(model, saveToStorage, { deep })
}