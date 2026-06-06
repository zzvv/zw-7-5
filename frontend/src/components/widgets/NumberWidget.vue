<template>
  <div class="number-widget">
    <div class="number-title">{{ title }}</div>
    <div class="number-value" :style="valStyle">{{ value }}</div>
  </div>
</template>

<script setup>
const props = defineProps({ value: { type: Number, default: 0 }, title: String, fontSize: { type: Number, default: 48 }, color: { type: String, default: '#00ffcc' } })
const valStyle = { fontSize: props.fontSize + 'px', color: props.color }
</script>

<style scoped>
.number-widget { width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
.number-title { font-size: 14px; color: #8899aa; margin-bottom: 8px; }
.number-value { font-weight: bold; font-family: 'Courier New', monospace; letter-spacing: 2px; }
</style>
