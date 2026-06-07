import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

function genId() {
  return 'w_' + Date.now() + '_' + Math.floor(Math.random() * 1000)
}

export const useEditorStore = defineStore('editor', () => {
  const canvasWidth = ref(1920)
  const canvasHeight = ref(1080)
  const scale = ref(0.6)
  const widgets = ref([])
  const selectedIds = ref([])
  const history = ref([])
  const historyIndex = ref(-1)

  const selectedWidgets = computed(() => widgets.value.filter(w => selectedIds.value.includes(w.id)))
  const maxZIndex = computed(() => widgets.value.length ? Math.max(...widgets.value.map(w => w.zIndex)) : 0)

  function snapshot() {
    if (historyIndex.value < history.value.length - 1) {
      history.value = history.value.slice(0, historyIndex.value + 1)
    }
    history.value.push(JSON.stringify(widgets.value))
    if (history.value.length > 50) history.value.shift()
    else historyIndex.value++
  }

  function addWidget(type, x, y, defaults = {}) {
    snapshot()
    const w = {
      id: genId(),
      type,
      x: x || 50,
      y: y || 50,
      width: defaults.width || 300,
      height: defaults.height || 200,
      rotate: 0,
      zIndex: maxZIndex.value + 1,
      visible: true,
      locked: false,
      props: { ...defaults.props }
    }
    widgets.value.push(w)
    selectedIds.value = [w.id]
    return w
  }

  function updateWidget(id, patch) {
    const w = widgets.value.find(i => i.id === id)
    if (!w) return
    if (patch.x !== undefined) w.x = patch.x
    if (patch.y !== undefined) w.y = patch.y
    if (patch.width !== undefined) w.width = patch.width
    if (patch.height !== undefined) w.height = patch.height
    if (patch.rotate !== undefined) w.rotate = patch.rotate
    if (patch.zIndex !== undefined) w.zIndex = patch.zIndex
    if (patch.visible !== undefined) w.visible = patch.visible
    if (patch.locked !== undefined) w.locked = patch.locked
    if (patch.props) w.props = { ...w.props, ...patch.props }
  }

  function removeWidget(id) {
    snapshot()
    widgets.value = widgets.value.filter(w => w.id !== id)
    selectedIds.value = selectedIds.value.filter(i => i !== id)
  }

  function selectWidget(id, multi = false) {
    if (multi) {
      if (selectedIds.value.includes(id)) {
        selectedIds.value = selectedIds.value.filter(i => i !== id)
      } else {
        selectedIds.value.push(id)
      }
    } else {
      selectedIds.value = id ? [id] : []
    }
  }

  function moveBy(dx, dy) {
    for (const id of selectedIds.value) {
      const w = widgets.value.find(i => i.id === id)
      if (w && !w.locked) {
        w.x += dx
        w.y += dy
      }
    }
  }

  function bringToFront(id) {
    const w = widgets.value.find(i => i.id === id)
    if (w) w.zIndex = maxZIndex.value + 1
  }

  function sendToBack(id) {
    const w = widgets.value.find(i => i.id === id)
    if (w) w.zIndex = 1
  }

  function undo() {
    if (historyIndex.value > 0) {
      historyIndex.value--
      widgets.value = JSON.parse(history.value[historyIndex.value])
      selectedIds.value = []
    }
  }

  function redo() {
    if (historyIndex.value < history.value.length - 1) {
      historyIndex.value++
      widgets.value = JSON.parse(history.value[historyIndex.value])
      selectedIds.value = []
    }
  }

  function exportJSON() {
    return JSON.stringify({ canvasWidth: canvasWidth.value, canvasHeight: canvasHeight.value, widgets: widgets.value }, null, 2)
  }

  function importJSON(json) {
    const data = typeof json === 'string' ? JSON.parse(json) : json
    if (data.canvasWidth) canvasWidth.value = data.canvasWidth
    if (data.canvasHeight) canvasHeight.value = data.canvasHeight
    widgets.value = data.widgets || []
    selectedIds.value = []
    snapshot()
  }

  function clearCanvas() {
    snapshot()
    widgets.value = []
    selectedIds.value = []
  }

  function getWidgetBounds(widgetList) {
    if (!widgetList.length) return { x: 0, y: 0, width: 0, height: 0 }
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity
    for (const w of widgetList) {
      if (w.x < minX) minX = w.x
      if (w.y < minY) minY = w.y
      if (w.x + w.width > maxX) maxX = w.x + w.width
      if (w.y + w.height > maxY) maxY = w.y + w.height
    }
    return { x: minX, y: minY, width: maxX - minX, height: maxY - minY }
  }

  function groupSelected() {
    if (selectedIds.value.length < 2) return
    snapshot()
    const toGroup = widgets.value.filter(w => selectedIds.value.includes(w.id))
    const bounds = getWidgetBounds(toGroup)
    const children = toGroup.map(w => ({
      ...w,
      x: w.x - bounds.x,
      y: w.y - bounds.y
    }))
    const groupId = genId()
    const group = {
      id: groupId,
      type: 'group',
      x: bounds.x,
      y: bounds.y,
      width: bounds.width,
      height: bounds.height,
      rotate: 0,
      zIndex: maxZIndex.value + 1,
      visible: true,
      locked: false,
      props: {},
      children
    }
    widgets.value = widgets.value.filter(w => !selectedIds.value.includes(w.id))
    widgets.value.push(group)
    selectedIds.value = [groupId]
  }

  function ungroupSelected() {
    const groups = widgets.value.filter(w => selectedIds.value.includes(w.id) && w.type === 'group')
    if (!groups.length) return
    snapshot()
    const newWidgets = []
    for (const w of widgets.value) {
      if (selectedIds.value.includes(w.id) && w.type === 'group') {
        for (const child of w.children) {
          newWidgets.push({
            ...child,
            x: child.x + w.x,
            y: child.y + w.y,
            zIndex: w.zIndex
          })
        }
      } else {
        newWidgets.push(w)
      }
    }
    widgets.value = newWidgets
    selectedIds.value = []
  }

  function isAnyGroupSelected() {
    return widgets.value.some(w => selectedIds.value.includes(w.id) && w.type === 'group')
  }

  function canGroup() {
    return selectedIds.value.length >= 2
  }

  function updateGroupChildren(groupId, childIndex, patch) {
    const group = widgets.value.find(w => w.id === groupId)
    if (!group || !group.children || !group.children[childIndex]) return
    const child = group.children[childIndex]
    if (patch.x !== undefined) child.x = patch.x
    if (patch.y !== undefined) child.y = patch.y
    if (patch.width !== undefined) child.width = patch.width
    if (patch.height !== undefined) child.height = patch.height
    if (patch.rotate !== undefined) child.rotate = patch.rotate
    if (patch.visible !== undefined) child.visible = patch.visible
    if (patch.locked !== undefined) child.locked = patch.locked
    if (patch.props) child.props = { ...child.props, ...patch.props }
  }

  function resizeGroup(id, patch) {
    const group = widgets.value.find(w => w.id === id)
    if (!group || group.type !== 'group') return
    const MIN_SIZE = 20
    const oldW = group.width
    const oldH = group.height
    const oldX = group.x
    const oldY = group.y
    const oldRight = oldX + oldW
    const oldBottom = oldY + oldH
    const fromLeft = patch.x !== undefined
    const fromTop = patch.y !== undefined
    let newW = patch.width !== undefined ? patch.width : oldW
    let newH = patch.height !== undefined ? patch.height : oldH
    let newX = patch.x !== undefined ? patch.x : oldX
    let newY = patch.y !== undefined ? patch.y : oldY
    const clampedW = Math.max(MIN_SIZE, newW)
    const clampedH = Math.max(MIN_SIZE, newH)
    if (clampedW !== newW) {
      newW = clampedW
    }
    if (clampedH !== newH) {
      newH = clampedH
    }
    if (fromLeft) {
      newX = oldRight - newW
    }
    if (fromTop) {
      newY = oldBottom - newH
    }
    const scaleX = newW / oldW
    const scaleY = newH / oldH
    group.x = newX
    group.y = newY
    group.width = newW
    group.height = newH
    for (const child of group.children) {
      child.x = child.x * scaleX
      child.y = child.y * scaleY
      child.width = child.width * scaleX
      child.height = child.height * scaleY
    }
  }

  function duplicateWidget(id) {
    const w = widgets.value.find(i => i.id === id)
    if (!w) return null
    snapshot()
    const clone = JSON.parse(JSON.stringify(w))
    clone.id = genId()
    clone.x += 20
    clone.y += 20
    clone.zIndex = maxZIndex.value + 1
    if (clone.type === 'group' && clone.children) {
      for (const child of clone.children) {
        child.id = genId()
      }
    }
    widgets.value.push(clone)
    selectedIds.value = [clone.id]
    return clone
  }

  function duplicateSelected() {
    const ids = [...selectedIds.value]
    for (const id of ids) {
      duplicateWidget(id)
    }
  }

  // init snapshot
  snapshot()

  return {
    canvasWidth, canvasHeight, scale, widgets, selectedIds, selectedWidgets,
    addWidget, updateWidget, removeWidget, selectWidget, moveBy,
    bringToFront, sendToBack, undo, redo, exportJSON, importJSON, clearCanvas, snapshot,
    groupSelected, ungroupSelected, isAnyGroupSelected, canGroup, updateGroupChildren, resizeGroup,
    duplicateWidget, duplicateSelected
  }
})
