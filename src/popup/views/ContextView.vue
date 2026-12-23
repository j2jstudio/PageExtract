<!-- AI 上下文模式 -->
<script setup lang="ts">
import { computed } from 'vue';
import { AiContextFormatter } from '../../shared/context/AiContextFormatter';
import type { ArticleRecord } from '../../shared/types/article';
import CopyButton from '../widgets/CopyButton.vue';
import StatusBanner from '../widgets/StatusBanner.vue';

/** AI 视图属性 */
const props = defineProps<{
  /** 当前文章 */
  article: ArticleRecord | null;
}>();

/** 格式化器 */
const formatter = new AiContextFormatter();

/** 格式化结果 */
const formatted = computed(() => {
  if (props.article === null) {
    return null;
  }
  return formatter.format(props.article);
});
</script>

<template>
  <section class="panel">
    <StatusBanner
      v-if="formatted === null"
      tone="warn"
      text="请先完成抽取，再生成 AI 上下文。"
    />
    <template v-else>
      <p class="muted">
        约 {{ formatted.charCount }} 字符 · 估算 {{ formatted.tokenEstimate }} tokens
      </p>
      <CopyButton
        :text="formatted.text"
        label="复制 AI 上下文"
      />
      <pre class="card block">{{ formatted.text }}</pre>
    </template>
  </section>
</template>
