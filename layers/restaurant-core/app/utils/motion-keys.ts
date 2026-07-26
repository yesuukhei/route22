import type { InjectionKey, Ref } from 'vue'

export type StaggerItemVariants = {
  hidden: Record<string, unknown>
  visible: Record<string, unknown>
}

export const motionStaggerItemKey: InjectionKey<Ref<StaggerItemVariants>> = Symbol('motionStaggerItem')
