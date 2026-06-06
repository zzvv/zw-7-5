<template>
  <div class="preview-page">
    <div class="preview-canvas" :style="canvasStyle">
      <template v-for="w in data.widgets" :key="w.id">
        <component
          :is="getComponent(w.type)"
          v-if="w.visible"
          v-bind="w.props"
          :style="{ position: 'absolute', left: w.x + 'px', top: w.y + 'px', width: w.width + 'px', height: w.height + 'px', zIndex: w.zIndex, transform: `rotate(${w.rotate}deg)` }"
        />
      </template>
    </div>
    <div class="preview-back">
      <el-button type="primary" @click="$router.push('/')">返回编辑器</el-button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import TextWidget from '../components/widgets/TextWidget.vue'
import ImageWidget from '../components/widgets/ImageWidget.vue'
import RectWidget from '../components/widgets/RectWidget.vue'
import ChartWidget from '../components/widgets/ChartWidget.vue'
import NumberWidget from '../components/widgets/NumberWidget.vue'
import ClockWidget from '../components/widgets/ClockWidget.vue'
import BorderWidget from '../components/widgets/BorderWidget.vue'

const data = ref({ canvasWidth: 1920, canvasHeight: 1080, widgets: [] })
const canvasStyle = ref({})

const compMap = { text: TextWidget, image: ImageWidget, rect: RectWidget, 'chart-line': ChartWidget, 'chart-bar': ChartWidget, 'chart-pie': ChartWidget, number: NumberWidget, clock: ClockWidget, border: BorderWidget }

function getComponent(type) { return compMap[type] || RectWidget }

function fitScale() {
  const sw = window.innerWidth / data.value.canvasWidth
  const sh = window.innerHeight / data.value.canvasHeight
  const s = Math.min(sw, sh) * 0.98
  canvasStyle.value = {
    width: data.value.canvasWidth + 'px',
    height: data.value.canvasHeight + 'px',
    transform: `scale(${s})`,
    transformOrigin: 'center center'
  }
}

onMounted(() => {
  try {
    const saved = localStorage.getItem('datav_preview')
    if (saved) data.value = JSON.parse(saved)
  } catch (e) {}
  fitScale()
  window.addEventListener('resize', fitScale)
})
</script>

<style scoped>
.preview-page { width: 100vw; height: 100vh; background: #0a111a; display: flex; align-items: center; justify-content: center; position: relative; overflow: hidden; }
.preview-canvas { position: relative; background: #0d1b2a; box-shadow: 0 0 40px rgba(0,0,0,0.6); }
.preview-back { position: absolute; top: 16px; right: 16px; z-index: 100; }
</style>
