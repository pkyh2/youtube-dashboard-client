<template>
  <div class="pie-chart">
    <v-skeleton-loader
      v-if="loading"
      type="avatar"
      :height="height"
    />
    <canvas
      v-else
      ref="chartCanvas"
      :height="height"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { Chart } from 'chart.js'

interface Props {
  data: any
  loading?: boolean
  height?: number
  options?: any
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
  height: 300,
  options: () => ({})
})

const chartCanvas = ref<HTMLCanvasElement>()
let chart: Chart | null = null

const defaultOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom' as const,
      labels: {
        padding: 20,
        usePointStyle: true,
      },
    },
    tooltip: {
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      titleColor: 'white',
      bodyColor: 'white',
      borderColor: 'rgba(255, 255, 255, 0.1)',
      borderWidth: 1,
      callbacks: {
        label: (context: any) => {
          const value = context.parsed
          const total = context.dataset.data.reduce((a: number, b: number) => a + b, 0)
          const percentage = ((value / total) * 100).toFixed(1)
          return `${context.label}: ${value.toLocaleString()} (${percentage}%)`
        }
      }
    },
  },
}

const createChart = () => {
  if (!chartCanvas.value || !props.data) return

  const ctx = chartCanvas.value.getContext('2d')
  if (!ctx) return

  chart = new Chart(ctx, {
    type: 'doughnut',
    data: props.data,
    options: {
      ...defaultOptions,
      ...props.options,
    },
  })
}

const updateChart = () => {
  if (!chart || !props.data) return

  chart.data = props.data
  chart.update('active')
}

const destroyChart = () => {
  if (chart) {
    chart.destroy()
    chart = null
  }
}

watch(() => props.data, updateChart, { deep: true })
watch(() => props.loading, (newVal) => {
  if (!newVal && props.data) {
    setTimeout(createChart, 100)
  }
})

onMounted(() => {
  if (!props.loading && props.data) {
    createChart()
  }
})

onUnmounted(() => {
  destroyChart()
})
</script>

<style scoped>
.pie-chart {
  position: relative;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>