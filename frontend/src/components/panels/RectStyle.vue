<template>
  <div class="prop-group">
    <div class="prop-label">矩形样式</div>
    <div class="prop-row">
      <span class="prop-key">背景</span>
      <el-color-picker v-model="widget.props.bg" size="small" show-alpha @change="emit('update', { bg: $event })" />
    </div>
    <div class="prop-row">
      <span class="prop-key">边框</span>
      <el-color-picker v-model="widget.props.borderColor" size="small" @change="emit('update', { borderColor: $event })" />
    </div>
    <div class="prop-row">
      <span class="prop-key">线宽</span>
      <el-slider v-model="widget.props.borderWidth" :min="0" :max="10" :step="1" style="flex:1;margin-left:8px" @change="emit('update', { borderWidth: $event })" />
    </div>
    <div class="prop-row">
      <span class="prop-key">圆角</span>
      <el-slider v-model="widget.props.radius" :min="0" :max="50" :step="1" style="flex:1;margin-left:8px" @change="emit('update', { radius: $event })" />
    </div>
  </div>
</template>

<script setup>
const props = defineProps({ widget: Object })
const emit = defineEmits(['update'])
</script>
