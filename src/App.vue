<template>
  <v-app class="refined-app">
    <!-- 정교한 앱바 -->
    <v-app-bar 
      elevation="0"
      color="surface"
      class="app-bar-refined"
      height="72"
      app
    >
      <div class="d-flex align-center w-100 px-6">
        <v-app-bar-nav-icon
          @click="drawer = !drawer"
          variant="text"
          class="nav-icon-refined d-md-none"
        />
        
        <!-- 브랜드 영역 - 더 세련되게 -->
        <div class="brand-section">
          <v-icon size="28" color="primary" class="mr-3">
            mdi-youtube
          </v-icon>
          <div>
            <h6 class="text-h6 font-weight-medium text-on-surface">
              YouTube Analytics
            </h6>
            <p class="text-caption text-on-surface-variant ma-0">
              트렌드 분석 대시보드
            </p>
          </div>
        </div>
        
        <v-spacer />
        
        <!-- 액션 버튼들 - 최소화된 스타일 -->
        <div class="action-buttons">
          <v-btn
            variant="text"
            icon
            @click="toggleTheme"
            class="action-btn"
          >
            <v-icon size="20">
              {{ theme.global.current.value.dark ? 'mdi-weather-sunny' : 'mdi-weather-night' }}
            </v-icon>
          </v-btn>
          
          <v-btn
            variant="text"
            icon
            @click="refreshData"
            :loading="isRefreshing"
            class="action-btn"
          >
            <v-icon size="20">mdi-refresh</v-icon>
          </v-btn>
        </div>
      </div>
    </v-app-bar>

    <!-- 개선된 네비게이션 드로어 -->
    <v-navigation-drawer
      v-model="drawer"
      :rail="rail"
      permanent
      class="navigation-refined"
      width="280"
      rail-width="72"
    >
      <!-- 헤더 영역 -->
      <div class="drawer-header pa-4">
        <v-list-item class="pa-0">
          <template v-slot:prepend>
            <v-avatar 
              size="40" 
              color="primary-container"
              class="mr-3"
            >
              <v-icon color="on-primary-container">mdi-chart-line</v-icon>
            </v-avatar>
          </template>
          
          <v-list-item-title class="text-body-1 font-weight-medium">
            분석 대시보드
          </v-list-item-title>
          <v-list-item-subtitle class="text-caption">
            실시간 트렌드
          </v-list-item-subtitle>
          
          <template v-slot:append>
            <v-btn
              variant="text"
              icon
              size="small"
              @click.stop="rail = !rail"
            >
              <v-icon size="18">mdi-chevron-left</v-icon>
            </v-btn>
          </template>
        </v-list-item>
      </div>

      <v-divider class="mx-4 opacity-60" />

      <!-- 네비게이션 메뉴 -->
      <v-list class="pa-2" nav>
        <v-list-item
          v-for="item in navigationItems"
          :key="item.title"
          :to="item.route"
          class="navigation-item rounded-lg ma-1"
          :class="{ 'navigation-item--active': $route.path === item.route }"
        >
          <template v-slot:prepend>
            <v-icon 
              :icon="item.icon" 
              size="20"
              class="mr-3"
            />
          </template>
          
          <v-list-item-title class="text-body-2 font-weight-medium">
            {{ item.title }}
          </v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <!-- 메인 콘텐츠 영역 -->
    <v-main class="main-content">
      <div class="content-container">
        <router-view />
      </div>
    </v-main>

    <!-- 세련된 플로팅 액션 버튼 -->
    <v-fab
      icon="mdi-plus"
      location="bottom end"
      size="default"
      color="primary"
      class="fab-refined"
      @click="showAddDialog = true"
    />

    <!-- 하단 스낵바 -->
    <v-snackbar
      v-model="snackbar.show"
      :color="snackbar.color"
      :timeout="snackbar.timeout"
      location="bottom"
      class="snackbar-refined"
    >
      {{ snackbar.text }}
      <template v-slot:actions>
        <v-btn
          variant="text"
          @click="snackbar.show = false"
        >
          닫기
        </v-btn>
      </template>
    </v-snackbar>
  </v-app>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useTheme } from 'vuetify'

const theme = useTheme()
const drawer = ref(true)
const rail = ref(false)
const isRefreshing = ref(false)
const showAddDialog = ref(false)

const snackbar = reactive({
  show: false,
  text: '',
  color: 'success',
  timeout: 3000
})

const navigationItems = [
  { title: '대시보드', icon: 'mdi-view-dashboard', route: '/' },
  { title: '카테고리 분석', icon: 'mdi-chart-bar', route: '/categories' },
  { title: '트렌드 상세', icon: 'mdi-trending-up', route: '/trends' },
  { title: '쇼츠 분석', icon: 'mdi-video', route: '/shorts' },
  { title: '키워드 트렌드', icon: 'mdi-tag-multiple', route: '/keywords' },
  { title: '설정', icon: 'mdi-cog', route: '/settings' }
]

const toggleTheme = () => {
  theme.global.name.value = theme.global.current.value.dark ? 'light' : 'dark'
}

const refreshData = async () => {
  isRefreshing.value = true
  try {
    // TODO: 데이터 새로고침 로직
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    snackbar.text = '데이터를 성공적으로 새로고침했습니다.'
    snackbar.color = 'success'
    snackbar.show = true
  } catch (error) {
    snackbar.text = '데이터 새로고침 중 오류가 발생했습니다.'
    snackbar.color = 'error'
    snackbar.show = true
  } finally {
    isRefreshing.value = false
  }
}
</script>

<style scoped>
.refined-app {
  font-family: 'Inter', 'Roboto', sans-serif;
}

.app-bar-refined {
  border-bottom: 1px solid rgb(var(--v-theme-outline));
  backdrop-filter: blur(20px);
  background: rgba(var(--v-theme-surface), 0.95) !important;
}

.brand-section {
  display: flex;
  align-items: center;
}

.action-buttons {
  display: flex;
  gap: 4px;
}

.action-btn {
  border-radius: 12px;
  opacity: 0.7;
  transition: opacity 0.2s ease;
}

.action-btn:hover {
  opacity: 1;
}

.navigation-refined {
  border-right: 1px solid rgb(var(--v-theme-outline));
}

.drawer-header {
  background: rgb(var(--v-theme-surface-container));
  margin: 16px 12px 0;
  border-radius: 16px;
}

.navigation-item {
  height: 48px;
  border-radius: 12px;
  transition: all 0.2s ease;
}

.navigation-item:hover {
  background: rgb(var(--v-theme-surface-variant));
}

.navigation-item--active {
  background: rgb(var(--v-theme-primary-container)) !important;
  color: rgb(var(--v-theme-on-primary-container));
}

.main-content {
  background: rgb(var(--v-theme-background));
}

.content-container {
  padding: 32px;
  max-width: 1600px;
  margin: 0 auto;
}

.fab-refined {
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(var(--v-theme-primary), 0.3);
}

.snackbar-refined {
  border-radius: 12px;
}
</style>