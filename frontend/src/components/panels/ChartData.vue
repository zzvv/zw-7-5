<template>
  <div class="prop-group">
    <div class="prop-label">数据配置</div>
    <div class="prop-row">
      <el-alert type="info" :closable="false" show-icon>
        <template #title>图表使用静态演示数据，实际接入可绑定API。</template>
      </el-alert>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({ widget: Object })
const emit = defineEmits(['update'])
</script>
