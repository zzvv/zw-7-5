<template>
  <div class="prop-group">
    <div class="prop-label">数值与标题</div>
    <div class="prop-row">
      <span class="prop-key">数值</span>
      <el-input-number v-model="widget.props.value" :min="0" style="flex:1" @change="emit('update', { value: $event })" />
    </div>
    <div class="prop-row">
      <span class="prop-key">标题</span>
      <el-input v-model="widget.props.title" size="small" style="flex:1" @input="emit('update', { title: $event })" />
    </div>
  </div>
</template>

<script setup>
const props = defineProps({ widget: Object })
const emit = defineEmits(['update'])
</script>
