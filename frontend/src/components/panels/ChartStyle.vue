<template>
  <div class="prop-group">
    <div class="prop-label">图表样式</div>
    <div class="prop-row">
      <span class="prop-key">标题</span>
      <el-input v-model="widget.props.title" size="small" style="flex:1" @input="emit('update', { title: $event })" />
    </div>
    <div class="prop-row">
      <span class="prop-key">类型</span>
      <el-radio-group v-model="widget.props.type" size="small" @change="emit('update', { type: $event })">
        <el-radio-button label="line">折线</el-radio-button>
        <el-radio-button label="bar">柱状</el-radio-button>
        <el-radio-button label="pie">饼图</el-radio-button>
      </el-radio-group>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({ widget: Object })
const emit = defineEmits(['update'])
</script>
