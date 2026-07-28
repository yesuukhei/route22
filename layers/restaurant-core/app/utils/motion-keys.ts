import type { InjectionKey, Ref } from 'vue'

/** Loose enough for reduced-motion overrides + motion-v variants. */
export type StaggerItemVariants = {
  hidden: Record<string, number | string | object | undefined>
  visible: Record<string, number | string | object | undefined>
}

export const motionStaggerItemKey: InjectionKey<Ref<StaggerItemVariants>> = Symbol('motionStaggerItem')
