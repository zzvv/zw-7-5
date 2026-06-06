<template>
  <div class="prop-group">
    <div class="prop-label">数字样式</div>
    <div class="prop-row">
      <span class="prop-key">颜色</span>
      <el-color-picker v-model="widget.props.color" size="small" @change="emit('update', { color: $event })" />
    </div>
    <div class="prop-row">
      <span class="prop-key">字号</span>
      <el-slider v-model="widget.props.fontSize" :min="12" :max="120" :step="1" style="flex:1;margin-left:8px" @change="emit('update', { fontSize: $event })" />
    </div>
  </div>
</template>

<script setup>
const props = defineProps({ widget: Object })
const emit = defineEmits(['update'])
</script>
