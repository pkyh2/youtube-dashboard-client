import { defineStore } from "pinia";
import { ref } from "vue";
import { apiService } from "@/services/api";
import type {
  TrendSnapshot,
  TrendAnalysis,
  YouTubeVideo,
  KeywordTrend,
} from "@/types/index";

export const useTrendsStore = defineStore("trends", () => {
  // State
  const latestTrends = ref<TrendSnapshot[]>([]);
  const trendAnalysis = ref<TrendAnalysis[]>([]);
  const popularCategories = ref<any[]>([]);
  const risingVideos = ref<YouTubeVideo[]>([]);
  const trendingVideos = ref<YouTubeVideo[]>([]);
  const trendingKeywords = ref<KeywordTrend[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  // Actions
  const fetchLatestTrends = async () => {
    loading.value = true;
    error.value = null;

    try {
      const response = await apiService.get("/trends/latest");
      latestTrends.value = response.data;
    } catch (err) {
      error.value = "최신 트렌드를 가져오는데 실패했습니다.";
      console.error("Failed to fetch latest trends:", err);
    } finally {
      loading.value = false;
    }
  };

  const fetchTrends = async (params?: {
    page?: number;
    limit?: number;
    categoryId?: number;
    date?: string;
  }) => {
    loading.value = true;
    error.value = null;

    try {
      const response = await apiService.get("/trends", { params });
      return response;
    } catch (err) {
      error.value = "트렌드 데이터를 가져오는데 실패했습니다.";
      console.error("Failed to fetch trends:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const fetchTrendsByCategory = async (
    categoryId: number,
    params?: {
      page?: number;
      limit?: number;
      dateFrom?: string;
      dateTo?: string;
    }
  ) => {
    loading.value = true;
    error.value = null;

    try {
      const response = await apiService.get(`/trends/category/${categoryId}`, {
        params,
      });
      return response;
    } catch (err) {
      error.value = "카테고리별 트렌드를 가져오는데 실패했습니다.";
      console.error("Failed to fetch category trends:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const fetchTrendAnalysis = async (params?: {
    categoryId?: number;
    dateFrom?: string;
    dateTo?: string;
  }) => {
    loading.value = true;
    error.value = null;

    try {
      const response = await apiService.get("/trends/analysis", { params });
      trendAnalysis.value = response.data;
    } catch (err) {
      error.value = "트렌드 분석을 가져오는데 실패했습니다.";
      console.error("Failed to fetch trend analysis:", err);
    } finally {
      loading.value = false;
    }
  };

  const fetchPopularCategories = async (params?: {
    limit?: number;
    period?: string;
  }) => {
    try {
      const response = await apiService.get("/categories/popular", { params });
      popularCategories.value = response.data;
    } catch (err) {
      console.error("Failed to fetch popular categories:", err);
    }
  };

  const fetchRisingVideos = async (params?: {
    page?: number;
    limit?: number;
    categoryId?: number;
    period?: string;
  }) => {
    try {
      const response = await apiService.get("/videos/rising", { params });
      risingVideos.value = response.data;
    } catch (err) {
      console.error("Failed to fetch rising videos:", err);
    }
  };

  const fetchTrendingVideos = async (params?: {
    page?: number;
    limit?: number;
    categoryId?: number;
  }) => {
    try {
      const response = await apiService.get("/videos/trending", { params });
      trendingVideos.value = response.data;
    } catch (err) {
      console.error("Failed to fetch trending videos:", err);
      trendingVideos.value = [];
    }
  };

  const fetchTrendingKeywords = async (limit?: number) => {
    try {
      const response = await apiService.getTrendingKeywords({
        limit: limit || 8,
      });
      trendingKeywords.value = response.data;
    } catch (err) {
      console.error("Failed to fetch trending keywords:", err);
      // Fallback to empty array on error
      trendingKeywords.value = [];
    }
  };

  const fetchGrowthAnalysis = async (params?: {
    categoryId?: number;
    period?: string;
  }) => {
    loading.value = true;
    error.value = null;

    try {
      const response = await apiService.get("/trends/growth", { params });
      return response;
    } catch (err) {
      error.value = "성장률 분석을 가져오는데 실패했습니다.";
      console.error("Failed to fetch growth analysis:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  // Clear functions
  const clearTrends = () => {
    latestTrends.value = [];
    trendAnalysis.value = [];
    popularCategories.value = [];
    risingVideos.value = [];
    trendingVideos.value = [];
    trendingKeywords.value = [];
  };

  const clearError = () => {
    error.value = null;
  };

  return {
    // State
    latestTrends,
    trendAnalysis,
    popularCategories,
    risingVideos,
    trendingVideos,
    trendingKeywords,
    loading,
    error,

    // Actions
    fetchLatestTrends,
    fetchTrends,
    fetchTrendsByCategory,
    fetchTrendAnalysis,
    fetchPopularCategories,
    fetchRisingVideos,
    fetchTrendingVideos,
    fetchTrendingKeywords,
    fetchGrowthAnalysis,
    clearTrends,
    clearError,
  };
});
