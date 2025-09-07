<template>
  <div>
    <v-row class="mb-6">
      <v-col>
        <div class="d-flex align-center justify-space-between">
          <div>
            <h1 class="text-h4 font-weight-bold mb-2">
              <v-icon class="mr-2" color="primary">mdi-trending-up</v-icon>
              트렌드 영상 전체
            </h1>
            <p class="text-subtitle-1 text-grey-darken-1">
              최신 트렌드 영상 순위별 상세 정보
            </p>
          </div>
          <div>
            <v-btn
              color="primary"
              variant="elevated"
              @click="refreshData"
              :loading="loading"
            >
              <v-icon start>mdi-refresh</v-icon>
              새로고침
            </v-btn>
          </div>
        </div>
      </v-col>
    </v-row>

    <!-- 필터링 및 정렬 옵션 -->
    <v-row class="mb-4">
      <v-col cols="12" md="4">
        <v-select
          v-model="selectedCategory"
          :items="categoryOptions"
          label="카테고리 필터"
          variant="outlined"
          density="compact"
          @update:model-value="applyFilters"
        >
          <template #prepend-inner>
            <v-icon>mdi-filter</v-icon>
          </template>
        </v-select>
      </v-col>
      <v-col cols="12" md="4">
        <v-select
          v-model="videoTypeFilter"
          :items="videoTypeOptions"
          label="영상 타입"
          variant="outlined"
          density="compact"
          @update:model-value="applyFilters"
        >
        </v-select>
      </v-col>
      <v-col cols="12" md="4">
        <v-select
          v-model="sortBy"
          :items="sortOptions"
          label="정렬 기준"
          variant="outlined"
          density="compact"
          @update:model-value="applyFilters"
        >
        </v-select>
      </v-col>
    </v-row>

    <!-- 트렌드 영상 목록 -->
    <v-row>
      <v-col cols="12">
        <v-card elevation="2" class="pa-4">
          <v-card-title class="d-flex align-center">
            <v-icon class="mr-2" color="primary">mdi-format-list-numbered</v-icon>
            트렌드 순위 ({{ filteredVideos.length }}개)
          </v-card-title>
          
          <v-list class="mt-4">
            <v-list-item
              v-for="(video, index) in filteredVideos"
              :key="video.id"
              class="px-0 mb-4 trend-video-item"
              style="cursor: pointer;"
              @click="openYouTubeVideo(video.id)"
              hover
            >
              <template #prepend>
                <!-- 순위 표시 -->
                <v-avatar
                  :color="getRankColor(index)"
                  size="40"
                  class="mr-4"
                >
                  {{ index + 1 }}
                </v-avatar>
                
                <!-- 썸네일 -->
                <div class="position-relative mr-4">
                  <v-img
                    :src="video.thumbnail"
                    width="120"
                    height="68"
                    class="rounded"
                    cover
                  />
                  <!-- 재생 버튼 오버레이 -->
                  <v-icon
                    class="play-overlay"
                    color="white"
                    size="32"
                  >
                    mdi-play-circle
                  </v-icon>
                  <!-- 영상 길이 표시 -->
                  <v-chip
                    v-if="video.isShorts"
                    color="secondary"
                    size="x-small"
                    class="duration-chip"
                  >
                    쇼츠
                  </v-chip>
                </div>
              </template>

              <div class="flex-grow-1">
                <v-list-item-title 
                  class="font-weight-bold mb-2 video-title"
                  style="font-size: 1.1rem; line-height: 1.3;"
                >
                  {{ video.title }}
                </v-list-item-title>
                
                <v-list-item-subtitle class="mb-2" style="font-size: 0.9rem;">
                  <v-icon size="16" class="mr-1">mdi-account-circle</v-icon>
                  {{ video.channelTitle }}
                </v-list-item-subtitle>

                <!-- 통계 정보 -->
                <div class="d-flex align-center flex-wrap ga-3 mb-2">
                  <v-chip size="small" variant="flat" color="primary">
                    <v-icon start size="16">mdi-eye</v-icon>
                    {{ formatNumber(video.viewCount) }} 조회수
                  </v-chip>
                  
                  <v-chip size="small" variant="flat" color="success">
                    <v-icon start size="16">mdi-thumb-up</v-icon>
                    {{ formatNumber(video.likeCount) }} 좋아요
                  </v-chip>
                  
                  <v-chip size="small" variant="flat" color="info">
                    <v-icon start size="16">mdi-comment</v-icon>
                    {{ formatNumber(video.commentCount) }} 댓글
                  </v-chip>
                  
                  <v-chip 
                    size="small" 
                    variant="flat" 
                    :color="video.isShorts ? 'secondary' : 'grey'"
                  >
                    {{ video.isShorts ? '쇼츠' : '일반' }}
                  </v-chip>
                </div>

                <!-- 카테고리 정보 -->
                <div class="text-caption text-grey-darken-1">
                  <v-icon size="12" class="mr-1">mdi-folder</v-icon>
                  {{ getCategoryName(video.categoryId) }} · 
                  {{ formatDate(video.publishedAt) }}
                </div>
              </div>

              <!-- 외부 링크 아이콘 -->
              <template #append>
                <v-icon color="grey-darken-2" size="20">
                  mdi-open-in-new
                </v-icon>
              </template>
            </v-list-item>
          </v-list>

          <!-- 빈 상태 -->
          <div v-if="filteredVideos.length === 0 && !loading" class="text-center py-8">
            <v-icon size="64" color="grey-lighten-2">mdi-video-off</v-icon>
            <p class="text-h6 mt-4 text-grey-darken-1">해당 조건의 영상이 없습니다</p>
            <p class="text-body-2 text-grey-darken-2">다른 필터를 선택해 보세요</p>
          </div>

          <!-- 로딩 상태 -->
          <div v-if="loading" class="text-center py-8">
            <v-progress-circular
              indeterminate
              color="primary"
              size="64"
            />
            <p class="text-h6 mt-4">데이터를 불러오는 중...</p>
          </div>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useTrendsStore } from '@/stores/trends'
import { useCategoriesStore } from '@/stores/categories'
import { storeToRefs } from 'pinia'

// 스토어
const trendsStore = useTrendsStore()
const categoriesStore = useCategoriesStore()

// 반응형 데이터
const loading = ref(false)
const selectedCategory = ref('all')
const videoTypeFilter = ref('all')
const sortBy = ref('rank')

// 스토어에서 데이터 가져오기
const { trendingVideos } = storeToRefs(trendsStore)
const { categories } = storeToRefs(categoriesStore)

// 필터 옵션들
const categoryOptions = computed(() => [
  { title: '전체 카테고리', value: 'all' },
  ...categories.value.map(cat => ({
    title: cat.title,
    value: cat.id
  }))
])

const videoTypeOptions = [
  { title: '전체', value: 'all' },
  { title: '쇼츠만', value: 'shorts' },
  { title: '일반 영상만', value: 'regular' }
]

const sortOptions = [
  { title: '순위순', value: 'rank' },
  { title: '조회수 높은순', value: 'views' },
  { title: '좋아요 많은순', value: 'likes' },
  { title: '최신순', value: 'recent' }
]

// 필터링된 영상 목록
const filteredVideos = computed(() => {
  let videos = [...trendingVideos.value]

  // 카테고리 필터
  if (selectedCategory.value !== 'all') {
    videos = videos.filter(v => v.categoryId === selectedCategory.value)
  }

  // 영상 타입 필터
  if (videoTypeFilter.value === 'shorts') {
    videos = videos.filter(v => v.isShorts)
  } else if (videoTypeFilter.value === 'regular') {
    videos = videos.filter(v => !v.isShorts)
  }

  // 정렬
  switch (sortBy.value) {
    case 'views':
      videos.sort((a, b) => Number(b.viewCount) - Number(a.viewCount))
      break
    case 'likes':
      videos.sort((a, b) => b.likeCount - a.likeCount)
      break
    case 'recent':
      videos.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
      break
    default: // rank
      // 기본 순위 유지
      break
  }

  return videos
})

// 메서드
const refreshData = async () => {
  loading.value = true
  try {
    await trendsStore.fetchTrendingVideos()
    await categoriesStore.fetchCategories()
  } catch (error) {
    console.error('데이터 새로고침 실패:', error)
  } finally {
    loading.value = false
  }
}

const applyFilters = () => {
  // 필터 변경 시 자동으로 computed가 다시 계산됨
}

// YouTube 영상 새 탭에서 열기
const openYouTubeVideo = (videoId: string) => {
  const youtubeUrl = `https://www.youtube.com/watch?v=${videoId}`
  window.open(youtubeUrl, '_blank', 'noopener,noreferrer')
}

const formatNumber = (num: number): string => {
  if (num >= 100000000) return `${(num / 100000000).toFixed(1)}억`
  if (num >= 10000) return `${(num / 10000).toFixed(1)}만`
  if (num >= 1000) return `${(num / 1000).toFixed(1)}천`
  return num.toString()
}

const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat('ko-KR', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date)
}

const getRankColor = (index: number): string => {
  if (index < 3) return 'warning'
  if (index < 10) return 'info'
  if (index < 20) return 'success'
  return 'grey'
}

const getCategoryName = (categoryId: number): string => {
  const category = categories.value.find(c => c.id === categoryId)
  return category?.title || '기타'
}

// 생명주기
onMounted(() => {
  refreshData()
})
</script>

<style scoped>
/* YouTube 영상 링크 관련 스타일 */
.trend-video-item {
  transition: all 0.2s ease-in-out;
  border-radius: 8px;
}

.trend-video-item:hover {
  background-color: rgba(var(--v-theme-primary), 0.05);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.trend-video-item:hover .video-title {
  color: rgb(var(--v-theme-primary)) !important;
}

.play-overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: rgba(0, 0, 0, 0.8);
  border-radius: 50%;
  padding: 8px;
  opacity: 0;
  transition: opacity 0.3s ease-in-out;
}

.trend-video-item:hover .play-overlay {
  opacity: 1;
}

.duration-chip {
  position: absolute;
  bottom: 4px;
  right: 4px;
}

/* 반응형 디자인 */
@media (max-width: 768px) {
  .trend-video-item .v-img {
    width: 80px !important;
    height: 45px !important;
  }
  
  .trend-video-item .v-list-item-title {
    font-size: 0.9rem !important;
  }
}
</style>