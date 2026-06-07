<template>
  <div class="toolbar">
    <div class="toolbar-left">
      <span class="logo">DataV 设计器</span>
    </div>
    <div class="toolbar-center">
      <el-button-group>
        <el-button size="small" @click="store.undo" :disabled="!canUndo">
          <el-icon><Arrow-Left /></el-icon> 撤销
        </el-button>
        <el-button size="small" @click="store.redo" :disabled="!canRedo">
          <el-icon><Arrow-Right /></el-icon> 重做
        </el-button>
      </el-button-group>
      <el-divider direction="vertical" />
      <el-button size="small" @click="copyWidget" :disabled="!hasSelection">
        <el-icon><CopyDocument /></el-icon> 复制
      </el-button>
      <el-button size="small" @click="deleteWidget" :disabled="!hasSelection">
        <el-icon><Delete /></el-icon> 删除
      </el-button>
      <el-divider direction="vertical" />
      <el-button size="small" @click="groupWidgets" :disabled="!canGroup">
        <el-icon><Grid /></el-icon> 成组
      </el-button>
      <el-button size="small" @click="ungroupWidgets" :disabled="!isAnyGroupSelected">
        <el-icon><Crop /></el-icon> 解组
      </el-button>
      <el-divider direction="vertical" />
      <el-button size="small" @click="clearAll">
        <el-icon><Circle-Close /></el-icon> 清空
      </el-button>
    </div>
    <div class="toolbar-right">
      <span class="scale-label">缩放</span>
      <el-slider v-model="store.scale" :min="0.25" :max="1.5" :step="0.05" style="width: 120px; margin: 0 12px" />
      <span class="scale-val">{{ Math.round(store.scale * 100) }}%</span>
      <el-divider direction="vertical" />
      <el-button size="small" type="primary" @click="preview">
        <el-icon><View /></el-icon> 预览
      </el-button>
      <el-button size="small" type="success" @click="exportJSON">
        <el-icon><Download /></el-icon> 导出
      </el-button>
      <el-upload
        action=""
        :auto-upload="false"
        :show-file-list="false"
        :on-change="handleImport"
        style="display:inline-block; margin-left:8px"
      >
        <el-button size="small">
          <el-icon><Upload /></el-icon> 导入
        </el-button>
      </el-upload>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useEditorStore } from '../stores/editor.js'
import { ArrowLeft, ArrowRight, CopyDocument, Delete, CircleClose, View, Download, Upload, Grid, Crop } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const store = useEditorStore()
const router = useRouter()

const canUndo = computed(() => store.historyIndex > 0)
const canRedo = computed(() => {
  const history = store.history || []
  return store.historyIndex < history.length - 1
})
const hasSelection = computed(() => (store.selectedIds || []).length > 0)
const canGroup = computed(() => (store.selectedIds || []).length >= 2)
const isAnyGroupSelected = computed(() => {
  const widgets = store.selectedWidgets || []
  return widgets.some(w => w && w.type === 'group')
})

function copyWidget() {
  store.duplicateSelected()
}

function deleteWidget() {
  for (const id of [...store.selectedIds]) {
    store.removeWidget(id)
  }
}

function groupWidgets() {
  store.groupSelected()
  ElMessage.success('已成组')
}

function ungroupWidgets() {
  store.ungroupSelected()
  ElMessage.success('已解组')
}

function clearAll() {
  ElMessageBox.confirm('确定清空画布吗？', '提示', { type: 'warning' }).then(() => {
    store.clearCanvas()
    ElMessage.success('已清空')
  }).catch(() => {})
}

function preview() {
  localStorage.setItem('datav_preview', store.exportJSON())
  window.open('/preview', '_blank')
}

function exportJSON() {
  const blob = new Blob([store.exportJSON()], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'datav-project.json'
  a.click()
  URL.revokeObjectURL(url)
  ElMessage.success('导出成功')
}

function handleImport(file) {
  const reader = new FileReader()
  reader.onload = (e) => {
    try {
      store.importJSON(e.target.result)
      ElMessage.success('导入成功')
    } catch (err) {
      ElMessage.error('导入失败：' + err.message)
    }
  }
  reader.readAsText(file.raw)
}
</script>

<style scoped>
.toolbar {
  height: 48px;
  background: #1b2838;
  border-bottom: 1px solid #2a3b4d;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
}
.logo {
  font-size: 16px;
  font-weight: bold;
  color: #409eff;
}
.toolbar-center, .toolbar-right {
  display: flex;
  align-items: center;
}
.scale-label { font-size: 12px; color: #8899aa; }
.scale-val { font-size: 12px; color: #ccddee; width: 40px; text-align: right; }
</style>
