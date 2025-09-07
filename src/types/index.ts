// 공통 타입 정의 - 클라이언트와 서버에서 공유
export interface YouTubeVideo {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  publishedAt: string;
  duration: string;
  viewCount: number;
  likeCount: number;
  commentCount: number;
  channelId: string;
  channelTitle: string;
  categoryId: number;
  tags: string[];
  isShorts: boolean;
}

export interface YouTubeChannel {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  subscriberCount: number;
  videoCount: number;
  viewCount: number;
  publishedAt: string;
}

export interface YouTubeCategory {
  id: number;
  title: string;
  assignable: boolean;
}

export interface TrendSnapshot {
  id: string;
  date: string;
  categoryId: number;
  videos: YouTubeVideo[];
  totalVideos: number;
  totalViews: number;
  averageViews: number;
  shortsCount: number;
  createdAt: string;
}

export interface TrendAnalysis {
  id: string;
  date: string;
  categoryId: number;
  topTrendingVideos: YouTubeVideo[];
  risingVideos: YouTubeVideo[];
  topKeywords: KeywordTrend[];
  shortsOpportunities: ShortsOpportunity[];
  viewGrowthRate: number;
  subscriberGrowthRate: number;
  createdAt: string;
}

export interface KeywordTrend {
  keyword: string;
  frequency: number;
  growthRate: number;
  videos: YouTubeVideo[];
}

export interface ShortsOpportunity {
  category: string;
  keywords: string[];
  averageViews: number;
  competitionLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  recommendedTopics: string[];
  bestUploadTime: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface FilterParams {
  categoryId?: number;
  dateFrom?: string;
  dateTo?: string;
  shortsOnly?: boolean;
  minViews?: number;
  maxViews?: number;
  keywords?: string[];
}