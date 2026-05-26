import { watch } from 'vue'
import type { ObjectDirective } from 'vue'
import { storeToRefs } from 'pinia/dist/pinia'
import { langTitle } from '@/hooks/use-common'
import { useConfigStore } from '@/store/config'

const componentToProps = {
  ElInput: 'placeholder',
  ElTableColumn: 'label'
}

const watcherStopMap = new WeakMap<Element, () => void>()

function getParentComponent(el: HTMLElement) {
  const parentInstance = (el as any).__vueParentComponent
  if (!parentInstance) return null
  return {
    instance: parentInstance,
    name: parentInstance.type?.name as string | undefined,
    props: parentInstance.props as Record<string, any>
  }
}

function updateElement(
  el: HTMLElement,
  name: string | undefined,
  saveOriginTitle: string
) {
  if (name?.startsWith('EL')) {
    if (Object.keys(componentToProps).includes(name)) {
      const parent = getParentComponent(el)
      if (parent?.props) {
        parent.props[componentToProps[name]] = langTitle(saveOriginTitle)
      }
    } else {
      el.innerText = langTitle(saveOriginTitle)
    }
  } else {
    if ((el as any).__vnode?.type) {
      el.innerText = langTitle(saveOriginTitle)
    }
  }
}

export default {
  mounted(el: HTMLElement, binding) {
    const { language } = storeToRefs(useConfigStore())
    const parent = getParentComponent(el)
    const name = parent?.name
    const nameTitle = name
      ? parent?.props?.[componentToProps[name]]
      : undefined
    const saveOriginTitle = nameTitle || el.innerText || binding.value || ''

    const stop = watch(
      () => language.value,
      () => {
        updateElement(el, name, saveOriginTitle)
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
