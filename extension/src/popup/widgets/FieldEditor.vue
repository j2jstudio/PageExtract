<!-- 缺失字段手工补全表单 -->
<script setup lang="ts">
import { reactive, watch } from 'vue';
import type { ArticleOverrides, ArticleRecord } from '../../shared/types/article';
import { useI18n } from '../../shared/i18n/useI18n';

/** 表单属性 */
const props = defineProps<{
  /** 当前文章记录 */
  article: ArticleRecord;
}>();

/** 提交补全事件 */
const emit = defineEmits<{
  /** 用户提交覆盖值 */
  apply: [overrides: ArticleOverrides];
  /** 用户要求查看原始文本 */
  raw: [];
}>();

/** 国际化 */
const { t } = useI18n();

/** 可编辑草稿 */
const draft = reactive({
  /** 标题草稿 */
  title: props.article.title,
  /** 作者草稿，使用逗号分隔 */
  authors: props.article.authors.join(', '),
  /** 日期草稿 */
  publishedAt: props.article.publishedAt,
  /** 正文草稿 */
  bodyText: props.article.bodyText,
});

watch(
  () => props.article,
  (article) => {
    draft.title = article.title;
    draft.authors = article.authors.join(', ');
    draft.publishedAt = article.publishedAt;
    draft.bodyText = article.bodyText;
  },
);

/**
 * 将作者文本拆成列表。
 * @param value 逗号、顿号或空白分隔的作者
 */
function splitAuthors(value: string): string[] {
  return value
    .split(/[、,，]/)
    .map((item) => item.trim())
    .filter((item) => item !== '');
}

/**
 * 提交手工补全。
 */
function onApply(): void {
  emit('apply', {
    title: draft.title,
    authors: splitAuthors(draft.authors),
    publishedAt: draft.publishedAt,
    bodyText: draft.bodyText,
  });
}
</script>

<template>
  <form
    class="card field-grid"
    @submit.prevent="onApply"
  >
    <strong>{{ t('manualEdit') }}</strong>
    <label>
      {{ t('fieldTitle') }}
      <input v-model="draft.title">
    </label>
    <label>
      {{ t('fieldAuthors') }}
      <input v-model="draft.authors">
    </label>
    <label>
      {{ t('fieldDate') }}
      <input
        v-model="draft.publishedAt"
        placeholder="YYYY-MM-DD"
      >
    </label>
    <label>
      {{ t('fieldBody') }}
      <textarea
        v-model="draft.bodyText"
        rows="5"
      />
    </label>
    <div class="row">
      <button
        class="btn"
        type="submit"
      >
        {{ t('applyOverrides') }}
      </button>
      <button
        class="btn secondary"
        type="button"
        @click="emit('raw')"
      >
        {{ t('viewRaw') }}
      </button>
    </div>
  </form>
</template>
