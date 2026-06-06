<template>
  <div class="clock-widget">{{ timeStr }}</div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
const props = defineProps({ format: { type: String, default: 'YYYY-MM-DD HH:mm:ss' } })
const timeStr = ref('')
let timer = null
function pad(n) { return n < 10 ? '0' + n : n }
function update() {
  const d = new Date()
  const Y = d.getFullYear(), M = pad(d.getMonth() + 1), D = pad(d.getDate())
  const h = pad(d.getHours()), m = pad(d.getMinutes()), s = pad(d.getSeconds())
  timeStr.value = props.format.replace('YYYY', Y).replace('MM', M).replace('DD', D).replace('HH', h).replace('mm', m).replace('ss', s)
}
onMounted(() => { update(); timer = setInterval(update, 1000) })
onUnmounted(() => { clearInterval(timer) })
</script>

<style scoped>
.clock-widget { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-size: 20px; color: #ccddee; font-family: 'Courier New', monospace; letter-spacing: 2px; }
</style>
