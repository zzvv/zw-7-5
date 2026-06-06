<template>
  <div class="rect-widget" :style="style" />
</template>

<script setup>
const props = defineProps({
  bg: { type: String, default: 'rgba(64,158,255,0.2)' },
  borderColor: { type: String, default: '#409eff' },
  borderWidth: { type: Number, default: 1 },
  radius: { type: Number, default: 4 }
})
const style = {
  width: '100%', height: '100%',
  background: props.bg,
  border: `${props.borderWidth}px solid ${props.borderColor}`,
  borderRadius: props.radius + 'px'
}
</script>
