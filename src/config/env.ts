// 환경변수 설정 (Vite 기반)
// Vite에서는 VITE_ 접두사가 붙은 변수만 클라이언트에서 사용 가능

export const ENV = {
  // API 연결
  API_BASE_URL: process.env.VITE_API_BASE_URL || "http://localhost:3000/api",

  // 앱 정보
  APP_NAME: process.env.VITE_APP_NAME || "YouTube Statistics Dashboard",
  APP_VERSION: process.env.VITE_APP_VERSION || "1.0.0",
  APP_DESCRIPTION:
    process.env.VITE_APP_DESCRIPTION || "YouTube 트렌드 분석 도구",

  // 개발 설정
  NODE_ENV: process.env.VITE_NODE_ENV || process.env.MODE || "development",
  IS_DEV: process.env.DEV,
  IS_PROD: process.env.PROD,

  // 기능 토글
  ENABLE_ANALYTICS: process.env.VITE_ENABLE_ANALYTICS === "true",
  ENABLE_DEBUGGING: process.env.VITE_ENABLE_DEBUGGING === "true",
  ENABLE_DEVTOOLS: process.env.VITE_ENABLE_DEVTOOLS === "true",
  SHOW_DEBUG_INFO: process.env.VITE_SHOW_DEBUG_INFO === "true",

  // Chart.js 설정
  CHART_ANIMATION: process.env.VITE_CHART_ANIMATION !== "false",
  CHART_RESPONSIVE: process.env.VITE_CHART_RESPONSIVE !== "false",

  // 페이지네이션
  DEFAULT_PAGE_SIZE: parseInt(process.env.VITE_DEFAULT_PAGE_SIZE || "20"),
  MAX_PAGE_SIZE: parseInt(process.env.VITE_MAX_PAGE_SIZE || "100"),

  // YouTube 설정
  YOUTUBE_EMBED_DOMAIN:
    process.env.VITE_YOUTUBE_EMBED_DOMAIN || "https://www.youtube.com",

  // UI 설정
  DEFAULT_THEME: process.env.VITE_DEFAULT_THEME || "light",

  // PWA 설정
  PWA_ENABLED: process.env.VITE_PWA_ENABLED === "true",
} as const;

// 개발 환경에서만 환경변수 정보 출력
if (ENV.IS_DEV && ENV.SHOW_DEBUG_INFO) {
  console.group("🌍 Environment Configuration");
  console.log("Environment:", ENV.NODE_ENV);
  console.log("API Base URL:", ENV.API_BASE_URL);
  console.log("App Version:", ENV.APP_VERSION);
  console.log("Debug Mode:", ENV.ENABLE_DEBUGGING);
  console.log("All ENV vars:", ENV);
  console.groupEnd();
}

// 환경변수 검증
export const validateEnvironment = () => {
  const errors: string[] = [];

  // 필수 환경변수 검증
  if (!ENV.API_BASE_URL) {
    errors.push("VITE_API_BASE_URL is required");
  }

  // 개발 환경 검증
  if (ENV.IS_DEV) {
    if (
      !ENV.API_BASE_URL.includes("localhost") &&
      !ENV.API_BASE_URL.includes("127.0.0.1")
    ) {
      console.warn("⚠️  Development mode but API_BASE_URL is not localhost");
    }
  }

  // 페이지네이션 값 검증
  if (ENV.DEFAULT_PAGE_SIZE > ENV.MAX_PAGE_SIZE) {
    errors.push("DEFAULT_PAGE_SIZE cannot be greater than MAX_PAGE_SIZE");
  }

  if (errors.length > 0) {
    console.error("❌ Environment validation failed:");
    errors.forEach((error) => console.error(`  - ${error}`));
    throw new Error("Environment validation failed");
  }

  if (ENV.IS_DEV) {
    console.log("✅ Environment validation passed");
  }
};

// 환경별 설정
export const getApiConfig = () => ({
  baseURL: ENV.API_BASE_URL,
  timeout: ENV.IS_PROD ? 10000 : 30000, // 프로덕션: 10초, 개발: 30초
  headers: {
    "Content-Type": "application/json",
  },
});

export const getChartConfig = () => ({
  animation: ENV.CHART_ANIMATION,
  responsive: ENV.CHART_RESPONSIVE,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: true,
      position: "top" as const,
    },
    tooltip: {
      enabled: true,
      mode: "index" as const,
      intersect: false,
    },
  },
});

export default ENV;
