<template>
  <div class="component-panel">
    <div class="panel-title">组件库</div>
    <el-collapse v-model="activeNames">
      <el-collapse-item title="基础组件" name="base">
        <div class="comp-list">
          <div class="comp-item" draggable="true" @dragstart="onDrag($event, 'text')">
            <el-icon><Document /></el-icon>
            <span>文本</span>
          </div>
          <div class="comp-item" draggable="true" @dragstart="onDrag($event, 'image')">
            <el-icon><Picture /></el-icon>
            <span>图片</span>
          </div>
          <div class="comp-item" draggable="true" @dragstart="onDrag($event, 'rect')">
            <el-icon><FullScreen /></el-icon>
            <span>矩形</span>
          </div>
        </div>
      </el-collapse-item>
      <el-collapse-item title="图表组件" name="chart">
        <div class="comp-list">
          <div class="comp-item" draggable="true" @dragstart="onDrag($event, 'chart-line')">
            <el-icon><TrendCharts /></el-icon>
            <span>折线图</span>
          </div>
          <div class="comp-item" draggable="true" @dragstart="onDrag($event, 'chart-bar')">
            <el-icon><Histogram /></el-icon>
            <span>柱状图</span>
          </div>
          <div class="comp-item" draggable="true" @dragstart="onDrag($event, 'chart-pie')">
            <el-icon><PieChart /></el-icon>
            <span>饼图</span>
          </div>
        </div>
      </el-collapse-item>
      <el-collapse-item title="信息组件" name="info">
        <div class="comp-list">
          <div class="comp-item" draggable="true" @dragstart="onDrag($event, 'number')">
            <el-icon><Rank /></el-icon>
            <span>数字翻牌</span>
          </div>
          <div class="comp-item" draggable="true" @dragstart="onDrag($event, 'clock')">
            <el-icon><Timer /></el-icon>
            <span>实时时钟</span>
          </div>
        </div>
      </el-collapse-item>
      <el-collapse-item title="装饰组件" name="decorator">
        <div class="comp-list">
          <div class="comp-item" draggable="true" @dragstart="onDrag($event, 'border')">
            <el-icon><Grid /></el-icon>
            <span>边框框</span>
          </div>
        </div>
      </el-collapse-item>
    </el-collapse>

    <div class="panel-title" style="margin-top: 12px">图层</div>
    <div class="layer-list">
      <div
        v-for="w in sortedWidgets"
        :key="w.id"
        class="layer-item"
        :class="{ active: store.selectedIds.includes(w.id), hidden: !w.visible }"
        @click="store.selectWidget(w.id, $event.ctrlKey || $event.metaKey)"
      >
        <el-icon size="12"><component :is="iconMap[w.type] || Document" /></el-icon>
        <span class="layer-name">{{ w.type }}</span>
        <span class="layer-actions">
          <el-icon size="12" @click.stop="toggleVisible(w)"><View v-if="w.visible" /><Hide v-else /></el-icon>
          <el-icon size="12" @click.stop="store.removeWidget(w.id)"><Close /></el-icon>
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useEditorStore } from '../stores/editor.js'
import { Document, Picture, FullScreen, TrendCharts, Histogram, PieChart, Rank, Timer, Grid, View, Hide, Close } from '@element-plus/icons-vue'

const store = useEditorStore()
const activeNames = ref(['base', 'chart'])

const sortedWidgets = computed(() => [...store.widgets].sort((a, b) => b.zIndex - a.zIndex))

const iconMap = {
  text: Document,
  image: Picture,
  rect: FullScreen,
  'chart-line': TrendCharts,
  'chart-bar': Histogram,
  'chart-pie': PieChart,
  number: Rank,
  clock: Timer,
  border: Grid
}

function onDrag(e, type) {
  e.dataTransfer.setData('type', type)
}

function toggleVisible(w) {
  store.updateWidget(w.id, { visible: !w.visible })
}
</script>

<style scoped>
.component-panel {
  width: 220px;
  background: #141e2e;
  border-right: 1px solid #2a3b4d;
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
.comp-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
  padding: 8px;
}
.comp-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 12px 4px;
  background: #1b2838;
  border: 1px solid #2a3b4d;
  border-radius: 4px;
  cursor: grab;
  font-size: 12px;
  color: #aabbcc;
  transition: all 0.2s;
}
.comp-item:hover {
  border-color: #409eff;
  color: #fff;
}
.comp-item .el-icon {
  font-size: 20px;
  margin-bottom: 6px;
}
.layer-list {
  flex: 1;
  overflow-y: auto;
  padding: 4px;
}
.layer-item {
  display: flex;
  align-items: center;
  padding: 6px 8px;
  margin-bottom: 2px;
  border-radius: 3px;
  cursor: pointer;
  font-size: 12px;
  color: #99aabb;
}
.layer-item:hover, .layer-item.active {
  background: #1f3a55;
  color: #fff;
}
.layer-item.hidden .layer-name {
  text-decoration: line-through;
  opacity: 0.5;
}
.layer-name {
  flex: 1;
  margin-left: 6px;
  text-transform: capitalize;
}
.layer-actions {
  display: flex;
  gap: 6px;
  opacity: 0;
  transition: opacity 0.2s;
}
.layer-item:hover .layer-actions {
  opacity: 1;
}
</style>
