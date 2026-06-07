<template>
  <div class="canvas-wrap" @wheel.prevent="handleWheel" @click.self="store.selectWidget(null)">
    <div
      class="canvas-stage"
      :style="stageStyle"
      @dragover.prevent
      @drop="onDrop"
      @mousedown.self="onStageMouseDown"
    >
      <div
        class="canvas-inner"
        :style="innerStyle"
      >
        <div class="grid-bg" :style="gridStyle" />
        <template v-for="w in store.widgets" :key="w.id">
          <WidgetRenderer
            v-if="w.visible"
            :widget="w"
            :selected="store.selectedIds.includes(w.id)"
            @select="store.selectWidget(w.id, $event)"
            @update="store.updateWidget(w.id, $event)"
            @bring-to-front="store.bringToFront(w.id)"
          />
        </template>
        <div v-if="isSelecting" class="select-box" :style="selectBoxStyle" />
      </div>
    </div>
    <div class="canvas-info">
      {{ store.canvasWidth }} × {{ store.canvasHeight }} px
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useEditorStore } from '../stores/editor.js'
import WidgetRenderer from './WidgetRenderer.vue'

const store = useEditorStore()

const stageStyle = computed(() => ({
  transform: `scale(${store.scale})`,
  transformOrigin: 'center center'
}))

const innerStyle = computed(() => ({
  width: store.canvasWidth + 'px',
  height: store.canvasHeight + 'px'
}))

const gridStyle = computed(() => ({
  backgroundSize: `${20 / store.scale}px ${20 / store.scale}px`
}))

function handleWheel(e) {
  if (e.ctrlKey || e.metaKey) {
    const delta = e.deltaY > 0 ? -0.05 : 0.05
    let s = store.scale + delta
    s = Math.max(0.25, Math.min(1.5, s))
    store.scale = Math.round(s * 100) / 100
  }
}

function onDrop(e) {
  const type = e.dataTransfer.getData('type')
  if (!type) return
  const rect = e.currentTarget.getBoundingClientRect()
  const x = (e.clientX - rect.left) / store.scale
  const y = (e.clientY - rect.top) / store.scale
  addWidgetByType(type, x, y)
}

function addWidgetByType(type, x, y) {
  const defs = {
    text: { width: 200, height: 40, props: { text: '文本内容', fontSize: 24, color: '#ffffff', align: 'left' } },
    image: { width: 300, height: 200, props: { src: 'https://picsum.photos/300/200', objectFit: 'cover' } },
    rect: { width: 200, height: 120, props: { bg: 'rgba(64,158,255,0.2)', borderColor: '#409eff', borderWidth: 1, radius: 4 } },
    'chart-line': { width: 400, height: 280, props: { title: '折线图', type: 'line' } },
    'chart-bar': { width: 400, height: 280, props: { title: '柱状图', type: 'bar' } },
    'chart-pie': { width: 320, height: 280, props: { title: '饼图', type: 'pie' } },
    number: { width: 200, height: 80, props: { value: 12345, title: '数值指标', fontSize: 48, color: '#00ffcc' } },
    clock: { width: 220, height: 50, props: { format: 'YYYY-MM-DD HH:mm:ss' } },
    border: { width: 400, height: 300, props: { color: '#409eff', style: 'tech' } }
  }
  const d = defs[type] || { width: 100, height: 100, props: {} }
  store.addWidget(type, x, y, d)
}

// box selection
const isSelecting = ref(false)
const selectStart = ref({ x: 0, y: 0 })
const selectEnd = ref({ x: 0, y: 0 })

const selectBoxStyle = computed(() => {
  const x = Math.min(selectStart.value.x, selectEnd.value.x)
  const y = Math.min(selectStart.value.y, selectEnd.value.y)
  const w = Math.abs(selectEnd.value.x - selectStart.value.x)
  const h = Math.abs(selectEnd.value.y - selectStart.value.y)
  return {
    left: x + 'px',
    top: y + 'px',
    width: w + 'px',
    height: h + 'px'
  }
})

function overlapsBox(w, sx, sy, ex, ey) {
  const wx1 = w.x, wy1 = w.y, wx2 = w.x + w.width, wy2 = w.y + w.height
  return !(wx2 < sx || wx1 > ex || wy2 < sy || wy1 > ey)
}

function onStageMouseDown(e) {
  if (e.button !== 0) return
  const rect = e.currentTarget.getBoundingClientRect()
  const x = (e.clientX - rect.left) / store.scale
  const y = (e.clientY - rect.top) / store.scale
  const multiSelect = e.shiftKey || e.ctrlKey || e.metaKey
  isSelecting.value = true
  selectStart.value = { x, y }
  selectEnd.value = { x, y }

  const onMove = (ev) => {
    const nx = (ev.clientX - rect.left) / store.scale
    const ny = (ev.clientY - rect.top) / store.scale
    selectEnd.value = { x: nx, y: ny }
  }
  const onUp = () => {
    isSelecting.value = false
    window.removeEventListener('mousemove', onMove)
    window.removeEventListener('mouseup', onUp)
    const sx = Math.min(selectStart.value.x, selectEnd.value.x)
    const sy = Math.min(selectStart.value.y, selectEnd.value.y)
    const ex = Math.max(selectStart.value.x, selectEnd.value.x)
    const ey = Math.max(selectStart.value.y, selectEnd.value.y)
    const boxW = ex - sx
    const boxH = ey - sy
    if (boxW < 3 && boxH < 3) {
      if (!multiSelect) store.selectedIds = []
      return
    }
    const newIds = store.widgets
      .filter(w => w.visible && overlapsBox(w, sx, sy, ex, ey))
      .map(w => w.id)
    if (multiSelect) {
      const merged = new Set([...store.selectedIds])
      for (const id of newIds) merged.add(id)
      store.selectedIds = [...merged]
    } else {
      store.selectedIds = newIds
    }
  }
  window.addEventListener('mousemove', onMove)
  window.addEventListener('mouseup', onUp)
}
</script>

<style scoped>
.canvas-wrap {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: auto;
  position: relative;
  background: #0a111a;
}
.canvas-stage {
  position: relative;
  box-shadow: 0 0 20px rgba(0,0,0,0.5);
}
.canvas-inner {
  position: relative;
  background: #0d1b2a;
  overflow: hidden;
}
.grid-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image:
    linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px);
}
.select-box {
  position: absolute;
  border: 1px dashed #409eff;
  background: rgba(64,158,255,0.1);
  pointer-events: none;
  z-index: 9999;
}
.canvas-info {
  position: absolute;
  bottom: 8px;
  right: 12px;
  font-size: 11px;
  color: #556677;
}
</style>
