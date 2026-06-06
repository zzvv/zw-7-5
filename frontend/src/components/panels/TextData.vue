<template>
  <div class="prop-group">
    <div class="prop-label">文本内容</div>
    <el-input v-model="widget.props.text" type="textarea" :rows="4" @input="emit('update', { text: $event })" />
  </div>
</template>

<script setup>
const props = defineProps({ widget: Object })
const emit = defineEmits(['update'])
</script>
