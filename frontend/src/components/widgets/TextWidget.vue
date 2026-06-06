<template>
  <div class="text-widget" :style="style">{{ props.text }}</div>
</template>

<script setup>
const props = defineProps({ text: String, fontSize: { type: Number, default: 24 }, color: { type: String, default: '#ffffff' }, align: { type: String, default: 'left' } })
const style = { fontSize: props.fontSize + 'px', color: props.color, textAlign: props.align, lineHeight: '1.2' }
</script>

<style scoped>
.text-widget { width: 100%; height: 100%; overflow: hidden; word-break: break-all; }
</style>
