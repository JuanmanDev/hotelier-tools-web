<template>
  <div ref="root" :data-phase="phase">
    <span class="pd-badge flex w-fit items-center gap-1.5 rounded-full bg-rose-50 dark:bg-rose-950/50 px-3 py-1 text-xs font-semibold text-rose-700 dark:text-rose-300 ring-1 ring-rose-200 dark:ring-rose-900 mb-3">
      <UIcon name="i-heroicons-clock" class="w-3.5 h-3.5" />
      {{ t('pricing.offer.badge') }}
    </span>

    <p
      class="pd-old relative w-fit font-display text-4xl lg:text-5xl font-bold tracking-tight tabular-nums transition-colors duration-500"
      :class="phase === 'striking' || phase === 'done' ? 'text-gray-400 dark:text-gray-500' : 'text-gray-900 dark:text-white'"
    >
      <span class="sr-only">{{ t('pricing.offer.regular') }}: {{ from }} €</span>
      <span aria-hidden="true">{{ count }} €</span>
      <span aria-hidden="true" class="pd-strike absolute -left-[6%] -right-[6%] top-1/2 h-[0.09em] rounded-full bg-rose-500" />
    </p>

    <p class="pd-new flex flex-wrap items-baseline gap-x-2 gap-y-1">
      <span class="sr-only">{{ t('pricing.offer.launch') }}:</span>
      <span class="font-display text-6xl lg:text-7xl font-bold tracking-tight text-gray-900 dark:text-white">{{ to }} €</span>
      <slot />
    </p>
  </div>
</template>

<script setup lang="ts">
// Counts up to the regular price, strikes it out, then reveals the launch price.
// The prerendered HTML holds the final state, so search engines, visitors without
// JavaScript and those who prefer reduced motion all see the real prices at once.
const props = withDefaults(defineProps<{ from: number, to: number, duration?: number }>(), { duration: 1100 })

const { t } = useI18n()

type Phase = 'idle' | 'counting' | 'striking' | 'done'
const phase = ref<Phase>('done')
const count = ref(props.from)
const root = ref<HTMLElement | null>(null)

let observer: IntersectionObserver | null = null
let frame = 0
let timer: ReturnType<typeof setTimeout> | undefined

function play () {
  phase.value = 'counting'
  const start = performance.now()
  const tick = (now: number) => {
    const p = Math.min(1, (now - start) / props.duration)
    count.value = Math.round(props.from * (1 - (1 - p) ** 3))
    if (p < 1) {
      frame = requestAnimationFrame(tick)
      return
    }
    phase.value = 'striking'
    timer = setTimeout(() => { phase.value = 'done' }, 450)
  }
  frame = requestAnimationFrame(tick)
}

onMounted(() => {
  if (!root.value || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  let first = true
  observer = new IntersectionObserver(([entry]) => {
    if (first) {
      first = false
      // Already on screen (e.g. a #pricing link): keep the final state rather than flash back to 0
      if (entry.isIntersecting) { observer?.disconnect(); return }
      phase.value = 'idle'
      count.value = 0
      return
    }
    if (entry.isIntersecting) {
      observer?.disconnect()
      play()
    }
  }, { threshold: 0.6 })
  observer.observe(root.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  cancelAnimationFrame(frame)
  clearTimeout(timer)
})
</script>

<style scoped>
.pd-strike {
  transform: rotate(-8deg) scaleX(1);
  transform-origin: left center;
  transition: transform 0.45s cubic-bezier(0.65, 0, 0.35, 1);
}

.pd-badge,
.pd-new {
  transition: opacity 0.4s ease, transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
}

/* Snap to the start state instead of animating backwards from the prerendered final one */
[data-phase='idle'] :is(.pd-old, .pd-strike, .pd-badge, .pd-new) { transition: none; }

[data-phase='idle'] .pd-strike,
[data-phase='counting'] .pd-strike { transform: rotate(-8deg) scaleX(0); }

/* Hidden but still taking up space, so nothing below shifts when they appear */
[data-phase='idle'] :is(.pd-badge, .pd-new),
[data-phase='counting'] :is(.pd-badge, .pd-new),
[data-phase='striking'] :is(.pd-badge, .pd-new) {
  opacity: 0;
  transform: translateY(0.5rem) scale(0.96);
}
</style>
