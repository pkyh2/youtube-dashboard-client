import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '@/views/Dashboard.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Dashboard',
      component: Dashboard,
      meta: {
        title: '대시보드'
      }
    },
    {
      path: '/categories',
      name: 'Categories',
      component: () => import('@/views/CategoryView.vue'),
      meta: {
        title: '카테고리 분석'
      }
    },
    {
      path: '/trends',
      name: 'Trends',
      component: () => import('@/views/TrendView.vue'),
      meta: {
        title: '트렌드 상세'
      }
    },
    {
      path: '/shorts',
      name: 'Shorts',
      component: () => import('@/views/ShortsView.vue'),
      meta: {
        title: '쇼츠 분석'
      }
    },
    {
      path: '/keywords',
      name: 'Keywords',
      component: () => import('@/views/KeywordView.vue'),
      meta: {
        title: '키워드 트렌드'
      }
    },
    {
      path: '/settings',
      name: 'Settings',
      component: () => import('@/views/SettingsView.vue'),
      meta: {
        title: '설정'
      }
    }
  ]
})

// 페이지 타이틀 업데이트
router.beforeEach((to, from, next) => {
  document.title = to.meta.title ? `${to.meta.title} - YouTube 트렌드 분석기` : 'YouTube 트렌드 분석기'
  next()
})

export default router