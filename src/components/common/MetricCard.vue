<template>
  <v-card
    variant="flat"
    class="metric-card-refined"
    :class="{ 'metric-card--interactive': clickable }"
    @click="clickable ? $emit('click') : null"
  >
    <v-card-text class="pa-6">
      <div class="d-flex align-center justify-space-between mb-4">
        <div class="icon-container">
          <v-avatar
            :color="color + '-container'"
            size="48"
            class="elevation-0"
          >
            <v-icon
              :color="'on-' + color + '-container'"
              size="24"
            >
              {{ icon }}
            </v-icon>
          </v-avatar>
        </div>
        
        <v-chip
          v-if="trend"
          :color="trendColor + '-container'"
          variant="flat"
          size="small"
          class="trend-chip"
        >
          <v-icon start size="14">{{ trendIcon }}</v-icon>
          {{ change }}
        </v-chip>
      </div>
      
      <div class="metric-content">
        <h3 class="text-h4 font-weight-semibold text-on-surface mb-1">
          {{ value }}
        </h3>
        <p class="text-body-1 text-on-surface-variant mb-0 font-weight-medium">
          {{ title }}
        </p>
        <p v-if="subtitle" class="text-caption text-on-surface-variant mt-1 opacity-80">
          {{ subtitle }}
        </p>
      </div>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  title: string
  value: string | number
  subtitle?: string
  icon: string
  color?: string
  iconColor?: string
  trend?: 'up' | 'down' | 'stable'
  change?: string
  clickable?: boolean
  variant?: 'flat' | 'elevated' | 'tonal' | 'outlined' | 'text' | 'plain'
}

const props = withDefaults(defineProps<Props>(), {
  color: 'primary',
  variant: 'elevated',
  clickable: false
})

const emit = defineEmits<{
  click: []
}>()

const trendColor = computed(() => {
  switch (props.trend) {
    case 'up': return 'success'
    case 'down': return 'error'
    case 'stable': return 'warning'
    default: return 'grey'
  }
})

const trendIcon = computed(() => {
  switch (props.trend) {
    case 'up': return 'mdi-trending-up'
    case 'down': return 'mdi-trending-down'
    case 'stable': return 'mdi-trending-neutral'
    default: return 'mdi-minus'
  }
})
</script>

<style scoped>
.metric-card-refined {
  height: 160px;
  border: 1px solid rgb(var(--v-theme-outline));
  border-radius: 16px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  background: rgb(var(--v-theme-surface));
}

.metric-card--interactive {
  cursor: pointer;
}

.metric-card--interactive:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
  border-color: rgb(var(--v-theme-primary));
}

.trend-chip {
  border-radius: 8px;
  font-weight: 500;
}

.metric-content {
  line-height: 1.4;
}

.icon-container {
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>