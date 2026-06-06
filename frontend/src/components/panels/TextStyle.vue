<template>
  <div class="prop-group">
    <div class="prop-label">文字样式</div>
    <div class="prop-row">
      <span class="prop-key">颜色</span>
      <el-color-picker v-model="widget.props.color" size="small" @change="emit('update', { color: $event })" />
    </div>
    <div class="prop-row">
      <span class="prop-key">字号</span>
      <el-slider v-model="widget.props.fontSize" :min="12" :max="120" :step="1" style="flex:1;margin-left:8px" @change="emit('update', { fontSize: $event })" />
    </div>
    <div class="prop-row">
      <span class="prop-key">对齐</span>
      <el-radio-group v-model="widget.props.align" size="small" @change="emit('update', { align: $event })">
        <el-radio-button label="left">左</el-radio-button>
        <el-radio-button label="center">中</el-radio-button>
        <el-radio-button label="right">右</el-radio-button>
      </el-radio-group>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({ widget: Object })
const emit = defineEmits(['update'])
</script>
