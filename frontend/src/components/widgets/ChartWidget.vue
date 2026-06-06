<template>
  <v-chart class="chart-widget" :option="option" autoresize />
</template>

<script setup>
import { computed } from 'vue'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { LineChart, BarChart, PieChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, LegendComponent, TitleComponent } from 'echarts/components'
import VChart from 'vue-echarts'

use([CanvasRenderer, LineChart, BarChart, PieChart, GridComponent, TooltipComponent, LegendComponent, TitleComponent])

const props = defineProps({ title: String, type: { type: String, default: 'line' } })

const option = computed(() => {
  const base = {
    backgroundColor: 'transparent',
    title: { text: props.title, left: 'center', textStyle: { color: '#ccddee', fontSize: 14 } },
    tooltip: { trigger: 'axis' },
    grid: { top: 40, left: 40, right: 20, bottom: 30 },
    xAxis: { type: 'category', data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], axisLine: { lineStyle: { color: '#445566' } }, axisLabel: { color: '#8899aa' } },
    yAxis: { type: 'value', splitLine: { lineStyle: { color: '#223344' } }, axisLabel: { color: '#8899aa' } },
    series: []
  }
  if (props.type === 'pie') {
    return {
      backgroundColor: 'transparent',
      title: { text: props.title, left: 'center', textStyle: { color: '#ccddee', fontSize: 14 } },
      tooltip: { trigger: 'item' },
      legend: { bottom: 0, textStyle: { color: '#8899aa' } },
      series: [{ type: 'pie', radius: ['40%', '70%'], data: [{ value: 1048, name: 'A' }, { value: 735, name: 'B' }, { value: 580, name: 'C' }, { value: 484, name: 'D' }, { value: 300, name: 'E' }], label: { color: '#ccddee' } }]
    }
  }
  base.series = [
    { type: props.type, data: [120, 200, 150, 80, 70, 110, 130], smooth: true, itemStyle: { color: '#409eff' }, areaStyle: props.type === 'line' ? { opacity: 0.2, color: '#409eff' } : undefined }
  ]
  return base
})
</script>

<style scoped>
.chart-widget { width: 100%; height: 100%; }
</style>
