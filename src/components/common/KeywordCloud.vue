<template>
  <div class="keyword-cloud">
    <div class="d-flex flex-wrap ga-2">
      <v-chip
        v-for="keyword in sortedKeywords"
        :key="keyword.keyword"
        :size="getChipSize(keyword.frequency)"
        :color="getChipColor(keyword.growthRate)"
        :variant="getChipVariant(keyword.frequency)"
        class="keyword-chip"
        @click="handleKeywordClick(keyword)"
      >
        <template #prepend>
          <v-icon
            :size="getIconSize(keyword.frequency)"
            :class="{
              'trending-up': keyword.growthRate > 0,
              'trending-down': keyword.growthRate < 0,
            }"
          >
            {{
              keyword.growthRate > 10
                ? "mdi-trending-up"
                : keyword.growthRate < -5
                ? "mdi-trending-down"
                : "mdi-tag"
            }}
          </v-icon>
        </template>

        {{ keyword.keyword }}

        <template #append>
          <span class="text-caption ml-1">
            {{ formatFrequency(keyword.frequency) }}
          </span>
        </template>
      </v-chip>
    </div>

    <!-- 키워드 상세 다이얼로그 -->
    <v-dialog v-model="detailDialog" max-width="600">
      <v-card v-if="selectedKeyword">
        <v-card-title class="d-flex align-center">
          <v-icon class="mr-2" color="primary">mdi-tag</v-icon>
          키워드 상세: {{ selectedKeyword.keyword }}
        </v-card-title>

        <v-card-text>
          <v-row>
            <v-col cols="6">
              <div class="text-center">
                <div class="text-h4 font-weight-bold text-primary">
                  {{ formatFrequency(selectedKeyword.frequency) }}
                </div>
                <div class="text-subtitle-2 text-grey-darken-1">사용 빈도</div>
              </div>
            </v-col>
            <v-col cols="6">
              <div class="text-center">
                <div
                  class="text-h4 font-weight-bold"
                  :class="getGrowthClass(selectedKeyword.growthRate)"
                >
                  {{ selectedKeyword.growthRate > 0 ? "+" : ""
                  }}{{ selectedKeyword.growthRate.toFixed(1) }}%
                </div>
                <div class="text-subtitle-2 text-grey-darken-1">성장률</div>
              </div>
            </v-col>
          </v-row>

          <v-divider class="my-4" />

          <div>
            <h4 class="mb-3">관련 영상</h4>
            <div
              v-if="selectedKeyword.videos.length === 0"
              class="text-center text-grey-darken-1"
            >
              관련 영상 데이터가 없습니다.
            </div>
            <!-- TODO: 관련 영상 리스트 표시 -->
          </div>
        </v-card-text>

        <v-card-actions>
          <v-spacer />
          <v-btn variant="text" @click="detailDialog = false"> 닫기 </v-btn>
          <v-btn
            color="primary"
            variant="elevated"
            @click="searchKeyword(selectedKeyword.keyword)"
          >
            키워드 검색
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import type { KeywordTrend } from "@/types/index";

interface Props {
  keywords: KeywordTrend[];
  maxKeywords?: number;
}

const props = withDefaults(defineProps<Props>(), {
  maxKeywords: 20,
});

const router = useRouter();

const detailDialog = ref(false);
const selectedKeyword = ref<KeywordTrend | null>(null);

const sortedKeywords = computed(() => {
  return [...props.keywords]
    .sort((a, b) => b.frequency - a.frequency)
    .slice(0, props.maxKeywords);
});

const getChipSize = (
  frequency: number
): "x-small" | "small" | "default" | "large" => {
  const maxFreq = Math.max(...props.keywords.map((k) => k.frequency));
  const ratio = frequency / maxFreq;

  if (ratio > 0.8) return "large";
  if (ratio > 0.6) return "default";
  if (ratio > 0.4) return "small";
  return "x-small";
};

const getIconSize = (frequency: number): number => {
  const maxFreq = Math.max(...props.keywords.map((k) => k.frequency));
  const ratio = frequency / maxFreq;

  if (ratio > 0.8) return 20;
  if (ratio > 0.6) return 18;
  if (ratio > 0.4) return 16;
  return 14;
};

const getChipColor = (growthRate: number): string => {
  if (growthRate > 20) return "success";
  if (growthRate > 10) return "info";
  if (growthRate > 0) return "primary";
  if (growthRate > -10) return "warning";
  return "error";
};

const getChipVariant = (frequency: number): "flat" | "elevated" | "tonal" => {
  const maxFreq = Math.max(...props.keywords.map((k) => k.frequency));
  const ratio = frequency / maxFreq;

  if (ratio > 0.7) return "elevated";
  if (ratio > 0.4) return "flat";
  return "tonal";
};

const getGrowthClass = (growthRate: number): string => {
  if (growthRate > 0) return "text-success";
  if (growthRate < 0) return "text-error";
  return "text-warning";
};

const formatFrequency = (frequency: number): string => {
  if (frequency >= 1000000) return `${(frequency / 1000000).toFixed(1)}M`;
  if (frequency >= 1000) return `${(frequency / 1000).toFixed(1)}K`;
  return frequency.toString();
};

const handleKeywordClick = (keyword: KeywordTrend) => {
  selectedKeyword.value = keyword;
  detailDialog.value = true;
};

const searchKeyword = (keyword: string) => {
  detailDialog.value = false;
  router.push({
    name: "Videos",
    query: { q: keyword },
  });
};
</script>

<style scoped>
.keyword-cloud {
  min-height: 120px;
}

.keyword-chip {
  margin: 2px;
  cursor: pointer;
  transition: transform 0.2s ease;
}

.keyword-chip:hover {
  transform: scale(1.05);
}

.trending-up {
  animation: pulse-success 2s infinite;
}

.trending-down {
  animation: pulse-error 2s infinite;
}

@keyframes pulse-success {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
    color: rgb(var(--v-theme-success));
  }
}

@keyframes pulse-error {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
    color: rgb(var(--v-theme-error));
  }
}
</style>
