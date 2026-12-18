<script setup lang="ts">
// Simple lazy image: the browser itself delays loading until the image is near the screen.
const props = defineProps<{
  src: string
  alt: string
  width?: number | string
  height?: number | string
  imgClass?: string
}>()

const asset = useAssetUrl()
const base = useRuntimeConfig().app.baseURL

// Works for "images/x.jpg", "/images/x.jpg" or a path that already has the base
const resolved = computed(() => {
  const s = props.src
  if (/^(https?:|data:)/.test(s)) return s
  if (base !== '/' && s.startsWith(base)) return s
  return asset(s)
})
</script>

<template>
  <img
    :src="resolved"
    :alt="alt"
    :width="width"
    :height="height"
    loading="lazy"
    decoding="async"
    :class="['bg-cream', imgClass]"
  />
</template>