<template>
  <div
    class="widget-wrap"
    :class="{ selected, 'is-group': props.widget.type === 'group' }"
    :style="wrapStyle"
    @mousedown.stop="onMouseDown"
  >
    <template v-if="props.widget.type === 'group'">
      <template v-for="(child, idx) in props.widget.children" :key="child.id">
        <component
          v-if="child.visible"
          :is="getChildComponent(child.type)"
          v-bind="child.props"
          :style="getChildStyle(child)"
        />
      </template>
    </template>
    <component v-else :is="widgetComponent" v-bind="props.widget.props" />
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
import { useEditorStore } from '../stores/editor.js'
import TextWidget from './widgets/TextWidget.vue'
import ImageWidget from './widgets/ImageWidget.vue'
import RectWidget from './widgets/RectWidget.vue'
import ChartWidget from './widgets/ChartWidget.vue'
import NumberWidget from './widgets/NumberWidget.vue'
import ClockWidget from './widgets/ClockWidget.vue'
import BorderWidget from './widgets/BorderWidget.vue'

const store = useEditorStore()

const props = defineProps({ widget: Object, selected: Boolean })
const emit = defineEmits(['select', 'update', 'bring-to-front'])

const compMap = {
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

const widgetComponent = computed(() => {
  return compMap[props.widget.type] || RectWidget
})

function getChildComponent(type) {
  return compMap[type] || RectWidget
}

function getChildStyle(child) {
  return {
    position: 'absolute',
    left: child.x + 'px',
    top: child.y + 'px',
    width: child.width + 'px',
    height: child.height + 'px',
    transform: `rotate(${child.rotate}deg)`
  }
}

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
  let lastX = e.clientX
  let lastY = e.clientY
  const origX = props.widget.x
  const origY = props.widget.y

  const onMove = (ev) => {
    const dx = ev.clientX - lastX
    const dy = ev.clientY - lastY
    lastX = ev.clientX
    lastY = ev.clientY
    if (props.widget.type === 'group') {
      store.moveBy(dx, dy)
    } else {
      emit('update', { x: props.widget.x + dx, y: props.widget.y + dy })
    }
  }
  const onUp = () => {
    window.removeEventListener('mousemove', onMove)
    window.removeEventListener('mouseup', onUp)
    store.snapshot()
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
  const origRight = origX + origW
  const origBottom = origY + origH
  const MIN_SIZE = 20

  const onMove = (ev) => {
    const dx = ev.clientX - startX
    const dy = ev.clientY - startY
    let patch = {}
    if (dir.includes('e')) {
      patch.width = Math.max(MIN_SIZE, origW + dx)
    }
    if (dir.includes('s')) {
      patch.height = Math.max(MIN_SIZE, origH + dy)
    }
    if (dir.includes('w')) {
      const targetW = origW - dx
      if (targetW >= MIN_SIZE) {
        patch.width = targetW
        patch.x = origX + dx
      } else {
        patch.width = MIN_SIZE
        patch.x = origRight - MIN_SIZE
      }
    }
    if (dir.includes('n')) {
      const targetH = origH - dy
      if (targetH >= MIN_SIZE) {
        patch.height = targetH
        patch.y = origY + dy
      } else {
        patch.height = MIN_SIZE
        patch.y = origBottom - MIN_SIZE
      }
    }
    if (props.widget.type === 'group') {
      store.resizeGroup(props.widget.id, patch)
    } else {
      emit('update', patch)
    }
  }
  const onUp = () => {
    window.removeEventListener('mousemove', onMove)
    window.removeEventListener('mouseup', onUp)
    store.snapshot()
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
.widget-wrap.is-group.selected {
  outline: 2px dashed #ff9800;
  outline-offset: 2px;
}
.resize-handle {
  position: absolute;
  width: 8px;
  height: 8px;
  background: #409eff;
  border: 1px solid #fff;
  z-index: 10;
}
.widget-wrap.is-group .resize-handle {
  background: #ff9800;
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
