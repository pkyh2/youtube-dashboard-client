<template>
  <div class="trend-chart">
    <v-skeleton-loader
      v-if="loading"
      type="image"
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
  interaction: {
    mode: 'index' as const,
    intersect: false,
  },
  plugins: {
    legend: {
      position: 'top' as const,
    },
    tooltip: {
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      titleColor: 'white',
      bodyColor: 'white',
      borderColor: 'rgba(255, 255, 255, 0.1)',
      borderWidth: 1,
    },
  },
  scales: {
    x: {
      display: true,
      grid: {
        display: false,
      },
    },
    y: {
      display: true,
      grid: {
        color: 'rgba(0, 0, 0, 0.1)',
      },
      beginAtZero: true,
    },
  },
  elements: {
    line: {
      tension: 0.4,
    },
    point: {
      radius: 4,
      hoverRadius: 8,
    },
  },
}

const createChart = () => {
  if (!chartCanvas.value || !props.data) return

  const ctx = chartCanvas.value.getContext('2d')
  if (!ctx) return

  chart = new Chart(ctx, {
    type: 'line',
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
.trend-chart {
  position: relative;
  width: 100%;
}
</style>