<template>
  <div class="prop-group">
    <div class="prop-label">图片样式</div>
    <div class="prop-row">
      <span class="prop-key">适应</span>
      <el-select v-model="widget.props.objectFit" size="small" style="flex:1" @change="emit('update', { objectFit: $event })">
        <el-option label="cover" value="cover" />
        <el-option label="contain" value="contain" />
        <el-option label="fill" value="fill" />
      </el-select>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({ widget: Object })
const emit = defineEmits(['update'])
</script>
