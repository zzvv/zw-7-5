<template>
  <div class="property-panel">
    <div class="panel-title">属性</div>
    <div v-if="store.selectedIds.length === 0" class="empty">未选中组件</div>
    <div v-else-if="store.selectedIds.length > 1" class="empty">已选择 {{ store.selectedIds.length }} 个组件</div>
    <template v-else>
      <el-tabs v-model="activeTab" stretch>
        <el-tab-pane label="基础" name="base">
          <div class="prop-group">
            <div class="prop-label">位置尺寸</div>
            <div class="prop-row">
              <span class="prop-key">X</span>
              <el-input-number v-model="widget.x" :min="0" size="small" controls-position="right" @change="update({ x: $event })" />
              <span class="prop-key">Y</span>
              <el-input-number v-model="widget.y" :min="0" size="small" controls-position="right" @change="update({ y: $event })" />
            </div>
            <div class="prop-row">
              <span class="prop-key">宽</span>
              <el-input-number v-model="widget.width" :min="1" size="small" controls-position="right" @change="update({ width: $event })" />
              <span class="prop-key">高</span>
              <el-input-number v-model="widget.height" :min="1" size="small" controls-position="right" @change="update({ height: $event })" />
            </div>
            <div class="prop-row">
              <span class="prop-key">旋转</span>
              <el-slider v-model="widget.rotate" :min="0" :max="360" :step="1" style="flex:1;margin-left:8px" @change="update({ rotate: $event })" />
            </div>
          </div>
          <div class="prop-group">
            <div class="prop-label">层级</div>
            <div class="prop-row">
              <el-button size="small" @click="store.bringToFront(widget.id)">置顶</el-button>
              <el-button size="small" @click="store.sendToBack(widget.id)">置底</el-button>
            </div>
          </div>
        </el-tab-pane>
        <el-tab-pane label="样式" name="style">
          <component :is="stylePanel" :widget="widget" @update="updateProps" />
        </el-tab-pane>
        <el-tab-pane label="数据" name="data">
          <component :is="dataPanel" :widget="widget" @update="updateProps" />
        </el-tab-pane>
      </el-tabs>
    </template>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useEditorStore } from '../stores/editor.js'
import TextStyle from './panels/TextStyle.vue'
import TextData from './panels/TextData.vue'
import ImageStyle from './panels/ImageStyle.vue'
import ImageData from './panels/ImageData.vue'
import ChartStyle from './panels/ChartStyle.vue'
import ChartData from './panels/ChartData.vue'
import RectStyle from './panels/RectStyle.vue'
import NumberStyle from './panels/NumberStyle.vue'
import NumberData from './panels/NumberData.vue'
import ClockStyle from './panels/ClockStyle.vue'

const store = useEditorStore()
const activeTab = ref('base')

const widget = computed(() => store.widgets.find(w => w.id === store.selectedIds[0]))

const stylePanel = computed(() => {
  const map = {
    text: TextStyle,
    image: ImageStyle,
    rect: RectStyle,
    'chart-line': ChartStyle,
    'chart-bar': ChartStyle,
    'chart-pie': ChartStyle,
    number: NumberStyle,
    clock: ClockStyle,
    border: RectStyle
  }
  return map[widget.value?.type] || null
})

const dataPanel = computed(() => {
  const map = {
    text: TextData,
    image: ImageData,
    'chart-line': ChartData,
    'chart-bar': ChartData,
    'chart-pie': ChartData,
    number: NumberData
  }
  return map[widget.value?.type] || null
})

function update(patch) {
  store.updateWidget(widget.value.id, patch)
}

function updateProps(props) {
  store.updateWidget(widget.value.id, { props: { ...widget.value.props, ...props } })
}
</script>

<style scoped>
.property-panel {
  width: 280px;
  background: #141e2e;
  border-left: 1px solid #2a3b4d;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.panel-title {
  padding: 10px 12px;
  font-size: 13px;
  font-weight: bold;
  color: #ccddee;
  border-bottom: 1px solid #2a3b4d;
}
.empty {
  padding: 20px;
  text-align: center;
  color: #556677;
  font-size: 13px;
}
.prop-group {
  padding: 10px 12px;
  border-bottom: 1px solid #2a3b4d;
}
.prop-label {
  font-size: 11px;
  color: #8899aa;
  margin-bottom: 8px;
  text-transform: uppercase;
}
.prop-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}
.prop-key {
  font-size: 11px;
  color: #99aabb;
  width: 28px;
  text-align: right;
  flex-shrink: 0;
}
</style>
