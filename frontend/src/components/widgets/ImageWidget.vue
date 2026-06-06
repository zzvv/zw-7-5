<template>
  <img class="image-widget" :src="src" :style="{ objectFit }" draggable="false" />
</template>

<script setup>
const props = defineProps({ src: String, objectFit: { type: String, default: 'cover' } })
</script>

<style scoped>
.image-widget { width: 100%; height: 100%; display: block; pointer-events: none; }
</style>
