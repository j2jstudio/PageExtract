<!-- 单条置信度展示 -->
<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from '../../shared/i18n/useI18n';

/** 置信度条属性 */
const props = defineProps<{
  /** 字段名 */
  label: string;
  /** 0-1 分数；未知时为 null */
  score: number | null;
}>();

/** 国际化 */
const { t } = useI18n();

/** 百分比宽度 */
const percent = computed((): number => {
  if (props.score === null) {
    return 0;
  }
  return Math.round(Math.min(1, Math.max(0, props.score)) * 100);
});

/** 右侧文字 */
const text = computed((): string => {
  if (props.score === null) {
    return t('unknown');
  }
  return `${percent.value}%`;
});
</script>

<template>
  <div class="meter">
    <span>{{ label }}</span>
    <div class="meter-track">
      <div
        class="meter-fill"
        :style="{ width: `${percent}%` }"
      />
    </div>
    <span>{{ text }}</span>
  </div>
</template>
