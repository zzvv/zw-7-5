<template>
  <div
    class="widget-wrap"
    :class="{ selected }"
    :style="wrapStyle"
    @mousedown.stop="onMouseDown"
  >
    <component :is="widgetComponent" v-bind="widget.props" />
    <template v-if="selected">
      <div class="resize-handle n" @mousedown.stop="onResize($event, 'n')" />
      <div class="resize-handle s" @mousedown.stop="onResize($event, 's')" />
      <div class="resize-handle w" @mousedown.stop="onResize($event, 'w')" />
      <div class="resize-handle e" @mousedown.stop="onResize($event, 'e')" />
      <div class="resize-handle nw" @mousedown.stop="onResize($event, 'nw')" />
      <div class="resize-handle ne" @mousedown.stop="onResize($event, 'ne')" />
      <div class="resize-handle sw" @mousedown.stop="onResize($event, 'sw')" />
      <div class="resize-handle se" @mousedown.stop="onResize($event, 'se')" />
    </template>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import TextWidget from './widgets/TextWidget.vue'
import ImageWidget from './widgets/ImageWidget.vue'
import RectWidget from './widgets/RectWidget.vue'
import ChartWidget from './widgets/ChartWidget.vue'
import NumberWidget from './widgets/NumberWidget.vue'
import ClockWidget from './widgets/ClockWidget.vue'
import BorderWidget from './widgets/BorderWidget.vue'

const props = defineProps({ widget: Object, selected: Boolean })
const emit = defineEmits(['select', 'update', 'bring-to-front'])

const widgetComponent = computed(() => {
  const map = {
    text: TextWidget,
    image: ImageWidget,
    rect: RectWidget,
    'chart-line': ChartWidget,
    'chart-bar': ChartWidget,
    'chart-pie': ChartWidget,
    number: NumberWidget,
    clock: ClockWidget,
    border: BorderWidget
  }
  return map[props.widget.type] || RectWidget
})

const wrapStyle = computed(() => ({
  left: props.widget.x + 'px',
  top: props.widget.y + 'px',
  width: props.widget.width + 'px',
  height: props.widget.height + 'px',
  zIndex: props.widget.zIndex,
  transform: `rotate(${props.widget.rotate}deg)`
}))

function onMouseDown(e) {
  emit('select', e.ctrlKey || e.metaKey)
  emit('bring-to-front')
  if (e.button !== 0) return
  const startX = e.clientX
  const startY = e.clientY
  const origX = props.widget.x
  const origY = props.widget.y

  const onMove = (ev) => {
    const dx = (ev.clientX - startX)
    const dy = (ev.clientY - startY)
    emit('update', { x: origX + dx, y: origY + dy })
  }
  const onUp = () => {
    window.removeEventListener('mousemove', onMove)
    window.removeEventListener('mouseup', onUp)
  }
  window.addEventListener('mousemove', onMove)
  window.addEventListener('mouseup', onUp)
}

function onResize(e, dir) {
  const startX = e.clientX
  const startY = e.clientY
  const origW = props.widget.width
  const origH = props.widget.height
  const origX = props.widget.x
  const origY = props.widget.y

  const onMove = (ev) => {
    const dx = ev.clientX - startX
    const dy = ev.clientY - startY
    let patch = {}
    if (dir.includes('e')) patch.width = Math.max(20, origW + dx)
    if (dir.includes('s')) patch.height = Math.max(20, origH + dy)
    if (dir.includes('w')) {
      patch.width = Math.max(20, origW - dx)
      patch.x = origX + dx
    }
    if (dir.includes('n')) {
      patch.height = Math.max(20, origH - dy)
      patch.y = origY + dy
    }
    emit('update', patch)
  }
  const onUp = () => {
    window.removeEventListener('mousemove', onMove)
    window.removeEventListener('mouseup', onUp)
  }
  window.addEventListener('mousemove', onMove)
  window.addEventListener('mouseup', onUp)
}
</script>

<style scoped>
.widget-wrap {
  position: absolute;
  user-select: none;
}
.widget-wrap.selected {
  outline: 1px dashed #409eff;
}
.resize-handle {
  position: absolute;
  width: 8px;
  height: 8px;
  background: #409eff;
  border: 1px solid #fff;
  z-index: 10;
}
.resize-handle.n { left: 50%; top: -4px; transform: translateX(-50%); cursor: n-resize; }
.resize-handle.s { left: 50%; bottom: -4px; transform: translateX(-50%); cursor: s-resize; }
.resize-handle.w { top: 50%; left: -4px; transform: translateY(-50%); cursor: w-resize; }
.resize-handle.e { top: 50%; right: -4px; transform: translateY(-50%); cursor: e-resize; }
.resize-handle.nw { left: -4px; top: -4px; cursor: nw-resize; }
.resize-handle.ne { right: -4px; top: -4px; cursor: ne-resize; }
.resize-handle.sw { left: -4px; bottom: -4px; cursor: sw-resize; }
.resize-handle.se { right: -4px; bottom: -4px; cursor: se-resize; }
</style>
