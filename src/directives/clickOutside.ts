import type { DirectiveBinding, ObjectDirective } from "vue"

type Handler = (e: MouseEvent | TouchEvent) => void

type ClickOutsideEl = HTMLElement & {
  __clickOutside__?: {
    handler: (e: Event) => void
    cb: Handler
  }
}

function resolveHandler(binding: DirectiveBinding): Handler {
  if (typeof binding.value === "function") return binding.value as Handler
  if (binding.value && typeof binding.value.handler === "function") {
    return binding.value.handler as Handler
  }
  throw new Error("v-click-outside expects a function or { handler: fn }")
}

export const vClickOutside: ObjectDirective<ClickOutsideEl, any> = {
  beforeMount(el, binding) {
    const cb = resolveHandler(binding)

    const handler = (e: Event) => {
      const target = e.target as Node | null
      if (!target) return

      if (el === target || el.contains(target)) return

      cb(e as MouseEvent | TouchEvent)
    }

    el.__clickOutside__ = { handler, cb }

    document.addEventListener("click", handler, true)
    document.addEventListener("touchstart", handler, true)
  },

  updated(el, binding) {
    if (el.__clickOutside__) {
      el.__clickOutside__.cb = resolveHandler(binding)
    }
  },

  unmounted(el) {
    const stored = el.__clickOutside__
    if (!stored) return
    document.removeEventListener("click", stored.handler, true)
    document.removeEventListener("touchstart", stored.handler, true)
    delete el.__clickOutside__
  },
}
