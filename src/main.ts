import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createVuetify } from 'vuetify'
import { aliases, mdi } from 'vuetify/iconsets/mdi'
import 'vuetify/styles'
import './style.css'

import App from './App.vue'
import router from './router'

// Chart.js 전역 등록
import './plugins/chartjs'

// Vuetify 테마 설정 - 낮은 채도의 세련된 색상
const vuetify = createVuetify({
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        colors: {
          // 주색상 - 차분한 보라/회색 계열
          primary: '#6B73FF',
          'primary-container': '#E8EAFF',
          'on-primary': '#FFFFFF',
          'on-primary-container': '#1A1C52',
          
          // 보조색상 - 차분한 청회색
          secondary: '#7C8DB5',
          'secondary-container': '#E8EDF5',
          'on-secondary': '#FFFFFF',
          'on-secondary-container': '#293548',
          
          // 배경색 - 따뜻한 회색 계열
          background: '#FAFBFC',
          surface: '#FFFFFF',
          'surface-variant': '#F1F3F6',
          'surface-container': '#F8F9FA',
          
          // 텍스트 색상 - 부드러운 대비
          'on-surface': '#2C3E50',
          'on-surface-variant': '#5A6C7D',
          outline: '#C1CDD9',
          
          // 상태 색상 - 차분하게
          success: '#52C464',
          warning: '#F39C12',
          error: '#E74C3C',
          info: '#3498DB',
          
          // 브랜드 색상
          youtube: '#FF0000'
        }
      },
      dark: {
        colors: {
          primary: '#9BA3FF',
          'primary-container': '#4A4E7A',
          'on-primary': '#1A1C52',
          'on-primary-container': '#E8EAFF',
          
          secondary: '#A8B8D8',
          'secondary-container': '#3F4A5F',
          'on-secondary': '#293548',
          'on-secondary-container': '#E8EDF5',
          
          background: '#121419',
          surface: '#1A1D23',
          'surface-variant': '#2A2F3A',
          'surface-container': '#1E2127',
          
          'on-surface': '#E8EAED',
          'on-surface-variant': '#BDC1C6',
          outline: '#434950',
          
          success: '#66D17A',
          warning: '#FFB347',
          error: '#FF6B6B',
          info: '#4FB3D9',
          
          youtube: '#FF0000'
        }
      }
    }
  },
  defaults: {
    // Material Design 3 스타일 기본값
    VCard: {
      elevation: 0,
      variant: 'flat'
    },
    VBtn: {
      style: 'text-transform: none; font-weight: 500;'
    },
    VChip: {
      variant: 'flat'
    }
  },
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: {
      mdi,
    },
  },
})

const pinia = createPinia()

const app = createApp(App)

app.use(pinia)
app.use(router)
app.use(vuetify)

app.mount('#app')