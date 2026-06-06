<template>
  <div class="prop-group">
    <div class="prop-label">图片地址</div>
    <el-input v-model="widget.props.src" @input="emit('update', { src: $event })" />
  </div>
</template>

<script setup>
const props = defineProps({ widget: Object })
const emit = defineEmits(['update'])
</script>
