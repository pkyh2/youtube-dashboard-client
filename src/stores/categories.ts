import { defineStore } from "pinia";
import { ref } from "vue";
import { apiService } from "@/services/api";
import type { YouTubeCategory } from "@/types/index";

export const useCategoriesStore = defineStore("categories", () => {
  // State
  const categories = ref<YouTubeCategory[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  // Actions
  const fetchCategories = async () => {
    if (categories.value.length > 0) return; // 이미 로드된 경우

    loading.value = true;
    error.value = null;

    try {
      const response = await apiService.getCategories();
      categories.value = response.data;
    } catch (err) {
      error.value = "카테고리를 가져오는데 실패했습니다.";
      console.error("Failed to fetch categories:", err);
    } finally {
      loading.value = false;
    }
  };

  const getCategoryById = async (id: number) => {
    try {
      const response = await apiService.getCategoryById(id);
      return response.data;
    } catch (err) {
      console.error("Failed to fetch category:", err);
      return null;
    }
  };

  const getCategoryStats = async (id: number, period: string = "7d") => {
    try {
      const response = await apiService.getCategoryStats(id, period);
      return response.data;
    } catch (err) {
      console.error("Failed to fetch category stats:", err);
      return null;
    }
  };

  // Clear functions
  const clearCategories = () => {
    categories.value = [];
  };

  const clearError = () => {
    error.value = null;
  };

  return {
    // State
    categories,
    loading,
    error,

    // Actions
    fetchCategories,
    getCategoryById,
    getCategoryStats,
    clearCategories,
    clearError,
  };
});
