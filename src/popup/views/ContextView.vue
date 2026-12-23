<!-- AI 上下文模式 -->
<script setup lang="ts">
import { computed } from 'vue';
import { AiContextFormatter, type AiContextLabels } from '../../shared/context/AiContextFormatter';
import type { ArticleRecord } from '../../shared/types/article';
import { useI18n } from '../../shared/i18n/useI18n';
import CopyButton from '../widgets/CopyButton.vue';
import StatusBanner from '../widgets/StatusBanner.vue';

/** AI 视图属性 */
const props = defineProps<{
  /** 当前文章 */
  article: ArticleRecord | null;
}>();

/** 格式化器 */
const formatter = new AiContextFormatter();
/** 国际化 */
const { t } = useI18n();

/** 当前语言下的上下文标签 */
const labels = computed((): AiContextLabels => {
  return {
    heading: t('contextHeading'),
    title: t('contextTitle'),
    author: t('contextAuthor'),
    date: t('contextDate'),
    source: t('contextSource'),
    body: t('contextBody'),
    untitled: t('clipUntitled'),
    unknown: t('clipUnknown'),
    noBody: t('clipNoBody'),
  };
});

/** 格式化结果 */
const formatted = computed(() => {
  if (props.article === null) {
    return null;
  }
  return formatter.format(props.article, labels.value);
});
</script>

<template>
  <section class="panel">
    <StatusBanner
      v-if="formatted === null"
      tone="warn"
      :text="t('aiEmpty')"
    />
    <template v-else>
      <p class="muted">
        {{ t('aiStats', { chars: formatted.charCount, tokens: formatted.tokenEstimate }) }}
      </p>
      <CopyButton
        :text="formatted.text"
        :label="t('copyAi')"
      />
      <pre class="card block">{{ formatted.text }}</pre>
    </template>
  </section>
</template>
