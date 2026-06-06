<template>
  <div class="border-widget" :style="style">
    <div class="corner tl" /><div class="corner tr" /><div class="corner bl" /><div class="corner br" />
    <div class="content"><slot /></div>
  </div>
</template>

<script setup>
const props = defineProps({ color: { type: String, default: '#409eff' }, style: { type: String, default: 'tech' } })
const style = { borderColor: props.color, boxShadow: `inset 0 0 20px ${props.color}33` }
</script>

<style scoped>
.border-widget { width: 100%; height: 100%; border: 1px solid; position: relative; background: rgba(13,27,42,0.6); }
.corner { position: absolute; width: 12px; height: 12px; border-color: inherit; }
.corner.tl { top: -1px; left: -1px; border-top: 2px solid; border-left: 2px solid; }
.corner.tr { top: -1px; right: -1px; border-top: 2px solid; border-right: 2px solid; }
.corner.bl { bottom: -1px; left: -1px; border-bottom: 2px solid; border-left: 2px solid; }
.corner.br { bottom: -1px; right: -1px; border-bottom: 2px solid; border-right: 2px solid; }
.content { position: absolute; inset: 8px; }
</style>
