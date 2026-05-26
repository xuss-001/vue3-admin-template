import { watch } from 'vue'
import type { ObjectDirective } from 'vue'
import { storeToRefs } from 'pinia'
import { langTitle } from '@/hooks/use-common'
import { useConfigStore } from '@/store/config'

const watcherStopMap = new WeakMap<Element, () => void>()

export default {
  mounted(el: HTMLElement, binding) {
    const { language } = storeToRefs(useConfigStore())
    const saveOriginTitle =
      (typeof binding.value === 'string' ? binding.value : '') ||
      el.innerText ||
      ''

    const stop = watch(
      () => language.value,
      () => {
        el.innerText = langTitle(saveOriginTitle)
      },
      { immediate: true }
    )
    watcherStopMap.set(el, stop)
  },
  unmounted(el: HTMLElement) {
    const stop = watcherStopMap.get(el)
    if (stop) {
      stop()
      watcherStopMap.delete(el)
    }
  }
} as ObjectDirective<HTMLElement, any>
