import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";
import type { ApiResponse } from "@/types/index";

class ApiService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: import.meta.env.VITE_API_BASE_URL || "/api",
      timeout: 30000,
      headers: {
        "Content-Type": "application/json",
      },
    });

    this.setupInterceptors();
  }

  private setupInterceptors() {
    // 요청 인터셉터
    this.client.interceptors.request.use(
      (config) => {
        // 로딩 상태 표시 등
        console.log(`[API] ${config.method?.toUpperCase()} ${config.url}`);
        return config;
      },
      (error) => {
        console.error("[API] Request error:", error);
        return Promise.reject(error);
      }
    );

    // 응답 인터셉터
    this.client.interceptors.response.use(
      (response: AxiosResponse<ApiResponse>) => {
        console.log(
          `[API] Response: ${response.status} ${response.config.url}`
        );

        if (!response.data.success) {
          throw new Error(response.data.error || "API 응답 오류");
        }

        return response.data;
      },
      (error) => {
        console.error("[API] Response error:", error);

        if (error.response) {
          // 서버 응답이 있는 경우
          const { status, data } = error.response;

          switch (status) {
            case 400:
              throw new Error(data.error || "잘못된 요청입니다.");
            case 401:
              throw new Error("인증이 필요합니다.");
            case 403:
              throw new Error("접근 권한이 없습니다.");
            case 404:
              throw new Error("요청한 리소스를 찾을 수 없습니다.");
            case 429:
              throw new Error(
                "요청이 너무 많습니다. 잠시 후 다시 시도해주세요."
              );
            case 500:
              throw new Error("서버 내부 오류가 발생했습니다.");
            default:
              throw new Error(data.error || `서버 오류 (${status})`);
          }
        } else if (error.request) {
          // 네트워크 오류
          throw new Error("네트워크 연결을 확인해주세요.");
        } else {
          // 기타 오류
          throw new Error(error.message || "알 수 없는 오류가 발생했습니다.");
        }
      }
    );
  }

  // HTTP 메서드들
  async get<T = any>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    return this.client.get(url, config);
  }

  async post<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    return this.client.post(url, data, config);
  }

  async put<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    return this.client.put(url, data, config);
  }

  async patch<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    return this.client.patch(url, data, config);
  }

  async delete<T = any>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    return this.client.delete(url, config);
  }

  // 특화된 메서드들
  async getTrends(params?: {
    page?: number;
    limit?: number;
    categoryId?: number;
    date?: string;
  }) {
    return this.get("/trends", { params });
  }

  async getTrendingVideos(params?: {
    page?: number;
    limit?: number;
    categoryId?: number;
    shortsOnly?: boolean;
  }) {
    return this.get("/videos/trending", { params });
  }

  async getShorts(params?: {
    page?: number;
    limit?: number;
    categoryId?: number;
    minViews?: number;
  }) {
    return this.get("/videos/shorts", { params });
  }

  async getRisingVideos(params?: {
    page?: number;
    limit?: number;
    categoryId?: number;
    period?: string;
  }) {
    return this.get("/videos/rising", { params });
  }

  async getVideoById(id: string) {
    return this.get(`/videos/${id}`);
  }

  async searchVideos(params: {
    q: string;
    categoryId?: number;
    page?: number;
    limit?: number;
  }) {
    return this.get("/videos/search", { params });
  }

  async getCategories() {
    return this.get("/categories");
  }

  async getCategoryById(id: number) {
    return this.get(`/categories/${id}`);
  }

  async getCategoryStats(id: number, period?: string) {
    return this.get(`/categories/${id}/stats`, { params: { period } });
  }

  async getPopularCategories(params?: { limit?: number; period?: string }) {
    return this.get("/categories/popular", { params });
  }

  async getLatestTrends(categoryId?: number) {
    return this.get("/trends/latest", { params: { categoryId } });
  }

  async getTrendAnalysis(params?: {
    categoryId?: number;
    dateFrom?: string;
    dateTo?: string;
  }) {
    return this.get("/trends/analysis", { params });
  }

  async getGrowthAnalysis(params?: { categoryId?: number; period?: string }) {
    return this.get("/trends/growth", { params });
  }

  async getTrendingKeywords(params?: { limit?: number }) {
    return this.get("/keywords/trending", { params });
  }
}

// 싱글톤 인스턴스 생성
export const apiService = new ApiService();

// 타입 안전성을 위한 타입 정의
export type {
  AxiosRequestConfig as ApiRequestConfig,
  AxiosResponse as ApiResponseRaw,
};
