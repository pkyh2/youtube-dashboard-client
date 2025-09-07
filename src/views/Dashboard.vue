<template>
  <div>
    <!-- 페이지 헤더 -->
    <v-row class="mb-6">
      <v-col>
        <div class="d-flex align-center justify-space-between">
          <div>
            <h1 class="text-h4 font-weight-bold mb-2">
              <v-icon class="mr-2" color="primary">mdi-view-dashboard</v-icon>
              트렌드 대시보드
            </h1>
            <p class="text-subtitle-1 text-grey-darken-1">
              실시간 YouTube 트렌드 분석 및 인사이트
            </p>
          </div>
          <div class="text-right">
            <v-chip color="success" variant="flat" class="mb-2">
              <v-icon start>mdi-update</v-icon>
              {{ formatDate(lastUpdated) }}
            </v-chip>
            <br>
            <v-btn
              color="primary"
              variant="elevated"
              @click="refreshData"
              :loading="loading"
            >
              <v-icon start>mdi-refresh</v-icon>
              데이터 새로고침
            </v-btn>
          </div>
        </div>
      </v-col>
    </v-row>

    <!-- 주요 지표 카드들 -->
    <v-row class="mb-6">
      <v-col cols="12" md="3" v-for="metric in mainMetrics" :key="metric.title">
        <MetricCard
          :title="metric.title"
          :value="metric.value"
          :subtitle="metric.subtitle"
          :icon="metric.icon"
          :color="metric.color"
          :trend="metric.trend"
          :change="metric.change"
        />
      </v-col>
    </v-row>

    <!-- 차트 섹션 -->
    <v-row class="mb-6">
      <!-- 카테고리별 트렌드 차트 -->
      <v-col cols="12" lg="8">
        <v-card elevation="2" class="pa-4">
          <v-card-title class="d-flex align-center">
            <v-icon class="mr-2" color="primary">mdi-chart-line</v-icon>
            카테고리별 트렌드
          </v-card-title>
          <v-card-subtitle>
            지난 7일간 카테고리별 조회수 변화
          </v-card-subtitle>
          
          <div class="chart-container">
            <TrendChart
              :data="trendChartData"
              :loading="chartsLoading"
              height="300"
            />
          </div>
        </v-card>
      </v-col>

      <!-- 쇼츠 vs 일반 영상 비율 -->
      <v-col cols="12" lg="4">
        <v-card elevation="2" class="pa-4">
          <v-card-title class="d-flex align-center">
            <v-icon class="mr-2" color="secondary">mdi-video</v-icon>
            쇼츠 vs 일반 영상
          </v-card-title>
          <v-card-subtitle>
            콘텐츠 형태별 분포
          </v-card-subtitle>
          
          <div class="chart-container">
            <PieChart
              :data="shortsDistributionData"
              :loading="chartsLoading"
              height="300"
            />
          </div>
        </v-card>
      </v-col>
    </v-row>

    <!-- 인기 카테고리 & 급상승 영상 -->
    <v-row class="mb-6">
      <!-- 인기 카테고리 순위 -->
      <v-col cols="12" lg="6">
        <v-card elevation="2" class="pa-4">
          <v-card-title class="d-flex align-center">
            <v-icon class="mr-2" color="warning">mdi-trophy</v-icon>
            인기 카테고리 순위
          </v-card-title>
          <v-card-subtitle>
            지난 7일 기준 조회수 상위 카테고리
          </v-card-subtitle>

          <v-list class="mt-4">
            <v-list-item
              v-for="(category, index) in popularCategories"
              :key="category.categoryId"
              class="px-0"
            >
              <template #prepend>
                <v-avatar
                  :color="getRankColor(index)"
                  size="32"
                  class="mr-3"
                >
                  {{ index + 1 }}
                </v-avatar>
              </template>

              <v-list-item-title class="font-weight-medium">
                {{ category.title }}
              </v-list-item-title>
              
              <v-list-item-subtitle>
                {{ formatNumber(category.totalViews) }} 조회수 · 
                {{ category.totalVideos }}개 영상
              </v-list-item-subtitle>

              <template #append>
                <div class="text-right">
                  <v-chip
                    :color="category.shortsPercentage > 30 ? 'success' : 'grey'"
                    size="small"
                    variant="flat"
                  >
                    쇼츠 {{ Math.round(category.shortsPercentage) }}%
                  </v-chip>
                </div>
              </template>
            </v-list-item>
          </v-list>
        </v-card>
      </v-col>

      <!-- 급상승 영상 -->
      <v-col cols="12" lg="6">
        <v-card elevation="2" class="pa-4">
          <v-card-title class="d-flex align-center justify-space-between">
            <div class="d-flex align-center">
              <v-icon class="mr-2" color="error">mdi-trending-up</v-icon>
              급상승 영상
            </div>
            <v-btn
              variant="text"
              size="small"
              @click="$router.push('/trends')"
            >
              더보기
            </v-btn>
          </v-card-title>
          <v-card-subtitle>
            24시간 내 급속도로 성장하는 영상들
          </v-card-subtitle>

          <v-list class="mt-4">
            <v-list-item
              v-for="video in risingVideos"
              :key="video.id"
              class="px-0 mb-3"
              style="cursor: pointer;"
              @click="openYouTubeVideo(video.id)"
              hover
            >
              <template #prepend>
                <div class="position-relative">
                  <v-img
                    :src="video.thumbnail"
                    width="80"
                    height="45"
                    class="rounded mr-3"
                    cover
                  />
                  <!-- 재생 버튼 오버레이 -->
                  <v-icon
                    class="play-overlay"
                    color="white"
                    size="24"
                  >
                    mdi-play-circle
                  </v-icon>
                </div>
              </template>

              <div>
                <v-list-item-title 
                  class="font-weight-medium text-truncate video-title"
                  style="max-width: 300px;"
                >
                  {{ video.title }}
                </v-list-item-title>
                
                <v-list-item-subtitle class="mt-1">
                  {{ video.channelTitle }} · {{ formatNumber(video.viewCount) }} 조회수
                </v-list-item-subtitle>

                <div class="mt-2">
                  <v-chip
                    v-if="video.isShorts"
                    color="secondary"
                    size="x-small"
                    class="mr-2"
                  >
                    쇼츠
                  </v-chip>
                  <v-chip
                    color="success"
                    size="x-small"
                    variant="flat"
                  >
                    +{{ video.growthRate }}% ↗
                  </v-chip>
                </div>
              </div>
            </v-list-item>
          </v-list>
        </v-card>
      </v-col>
    </v-row>

    <!-- 키워드 트렌드 -->
    <v-row>
      <v-col cols="12">
        <v-card elevation="2" class="pa-4">
          <v-card-title class="d-flex align-center justify-space-between">
            <div class="d-flex align-center">
              <v-icon class="mr-2" color="info">mdi-tag-multiple</v-icon>
              실시간 키워드 트렌드
            </div>
            <v-btn
              variant="text"
              size="small"
              @click="$router.push('/keywords')"
            >
              더보기
            </v-btn>
          </v-card-title>
          <v-card-subtitle>
            현재 가장 많이 사용되는 키워드들
          </v-card-subtitle>

          <div class="mt-6">
            <KeywordCloud :keywords="trendingKeywords" />
          </div>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useTrendsStore } from '@/stores/trends'
import { useCategoriesStore } from '@/stores/categories'
import { storeToRefs } from 'pinia'
import MetricCard from '@/components/common/MetricCard.vue'
import TrendChart from '@/components/charts/TrendChart.vue'
import PieChart from '@/components/charts/PieChart.vue'
import KeywordCloud from '@/components/common/KeywordCloud.vue'

// 스토어
const trendsStore = useTrendsStore()
const categoriesStore = useCategoriesStore()

// 반응형 데이터
const loading = ref(false)
const chartsLoading = ref(false)
const lastUpdated = ref(new Date())

// 스토어에서 데이터 가져오기
const { 
  latestTrends, 
  popularCategories,
  risingVideos,
  trendingKeywords 
} = storeToRefs(trendsStore)

// 주요 지표 계산
const mainMetrics = computed(() => {
  const totalViews = latestTrends.value.reduce((sum, trend) => sum + trend.totalViews, 0)
  const totalVideos = latestTrends.value.reduce((sum, trend) => sum + trend.totalVideos, 0)
  const totalShorts = latestTrends.value.reduce((sum, trend) => sum + trend.shortsCount, 0)
  const avgViews = totalVideos > 0 ? Math.round(totalViews / totalVideos) : 0

  return [
    {
      title: '총 조회수',
      value: formatNumber(totalViews),
      subtitle: '최근 24시간',
      icon: 'mdi-eye',
      color: 'primary',
      trend: 'up',
      change: '+12.5%'
    },
    {
      title: '등록된 영상',
      value: formatNumber(totalVideos),
      subtitle: '전체 카테고리',
      icon: 'mdi-video-outline',
      color: 'secondary',
      trend: 'up',
      change: '+8.3%'
    },
    {
      title: '쇼츠 영상',
      value: formatNumber(totalShorts),
      subtitle: `전체의 ${Math.round((totalShorts/totalVideos)*100)}%`,
      icon: 'mdi-video',
      color: 'success',
      trend: 'up',
      change: '+15.7%'
    },
    {
      title: '평균 조회수',
      value: formatNumber(avgViews),
      subtitle: '영상당 평균',
      icon: 'mdi-chart-bar',
      color: 'warning',
      trend: 'stable',
      change: '+2.1%'
    }
  ]
})

// 트렌드 차트 데이터
const trendChartData = computed(() => {
  return {
    labels: ['월', '화', '수', '목', '금', '토', '일'],
    datasets: [
      {
        label: '게임',
        data: [65, 59, 80, 81, 56, 55, 40],
        borderColor: '#6200EA',
        backgroundColor: 'rgba(98, 0, 234, 0.1)',
        tension: 0.4
      },
      {
        label: '음악',
        data: [28, 48, 40, 19, 86, 27, 90],
        borderColor: '#00BCD4',
        backgroundColor: 'rgba(0, 188, 212, 0.1)',
        tension: 0.4
      },
      {
        label: '엔터테인먼트',
        data: [45, 25, 16, 36, 67, 18, 76],
        borderColor: '#FF9800',
        backgroundColor: 'rgba(255, 152, 0, 0.1)',
        tension: 0.4
      }
    ]
  }
})

// 쇼츠 분포 데이터
const shortsDistributionData = computed(() => {
  const totalVideos = latestTrends.value.reduce((sum, trend) => sum + trend.totalVideos, 0)
  const totalShorts = latestTrends.value.reduce((sum, trend) => sum + trend.shortsCount, 0)
  const regularVideos = totalVideos - totalShorts

  return {
    labels: ['일반 영상', '쇼츠'],
    datasets: [{
      data: [regularVideos, totalShorts],
      backgroundColor: ['#6200EA', '#00BCD4'],
      hoverBackgroundColor: ['#7C4DFF', '#18FFFF']
    }]
  }
})

// 메서드
const refreshData = async () => {
  loading.value = true
  chartsLoading.value = true
  
  try {
    await Promise.all([
      trendsStore.fetchLatestTrends(),
      trendsStore.fetchPopularCategories(),
      trendsStore.fetchRisingVideos(),
      trendsStore.fetchTrendingKeywords()
    ])
    
    lastUpdated.value = new Date()
  } catch (error) {
    console.error('데이터 새로고침 실패:', error)
  } finally {
    loading.value = false
    chartsLoading.value = false
  }
}

const formatNumber = (num: number): string => {
  if (num >= 100000000) return `${(num / 100000000).toFixed(1)}억`
  if (num >= 10000) return `${(num / 10000).toFixed(1)}만`
  if (num >= 1000) return `${(num / 1000).toFixed(1)}천`
  return num.toString()
}

const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('ko-KR', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date)
}

const getRankColor = (index: number): string => {
  switch (index) {
    case 0: return 'warning'
    case 1: return 'grey-darken-1'
    case 2: return 'orange'
    default: return 'grey-lighten-1'
  }
}

// YouTube 영상 새 탭에서 열기
const openYouTubeVideo = (videoId: string) => {
  const youtubeUrl = `https://www.youtube.com/watch?v=${videoId}`
  window.open(youtubeUrl, '_blank', 'noopener,noreferrer')
}

// 생명주기
onMounted(() => {
  refreshData()
})
</script>

<style scoped>
.chart-container {
  min-height: 300px;
  position: relative;
}

/* YouTube 영상 링크 관련 스타일 */
.v-list-item:hover .video-title {
  color: rgb(var(--v-theme-primary)) !important;
  text-decoration: underline;
}

.play-overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: rgba(0, 0, 0, 0.7);
  border-radius: 50%;
  padding: 4px;
  opacity: 0;
  transition: opacity 0.2s ease-in-out;
}

.v-list-item:hover .play-overlay {
  opacity: 1;
}

.v-list-item {
  transition: background-color 0.2s ease-in-out;
}

.v-list-item:hover {
  background-color: rgba(var(--v-theme-primary), 0.05);
}
</style>