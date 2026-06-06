<template>
  <div class="prop-group">
    <div class="prop-label">时间格式</div>
    <el-input v-model="widget.props.format" size="small" @input="emit('update', { format: $event })" />
    <div class="prop-row">
      <el-alert type="info" :closable="false" show-icon>
        <template #title>占位符: YYYY MM DD HH mm ss</template>
      </el-alert>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({ widget: Object })
const emit = defineEmits(['update'])
</script>
