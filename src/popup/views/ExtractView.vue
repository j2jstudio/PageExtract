<!-- 抽取结果与置信度视图 -->
<script setup lang="ts">
import type { ArticleOverrides, ArticleRecord, EditableField, NoticeCode } from '../../shared/types/article';
import type { MessageKey } from '../../shared/i18n/MessageCatalog';
import { useI18n } from '../../shared/i18n/useI18n';
import ConfidenceMeter from '../widgets/ConfidenceMeter.vue';
import FieldEditor from '../widgets/FieldEditor.vue';
import StatusBanner from '../widgets/StatusBanner.vue';

/** 抽取视图属性 */
defineProps<{
  /** 当前文章；尚未成功时为 null */
  article: ArticleRecord | null;
  /** 加载中 */
  loading: boolean;
  /** 错误信息 */
  errorText: string;
}>();

/** 视图事件 */
const emit = defineEmits<{
  /** 重新抽取 */
  reload: [];
  /** 应用补全 */
  apply: [overrides: ArticleOverrides];
  /** 查看原始文本 */
  raw: [];
}>();

/** 国际化 */
const { t } = useI18n();

/** 提示代码到词条的映射 */
const NOTICE_KEYS: Record<NoticeCode, MessageKey> = {
  notArticle: 'noticeNotArticle',
  rawPreferred: 'noticeRawPreferred',
  rawFallback: 'noticeRawFallback',
  missingFields: 'noticeMissing',
};

/** 缺失字段到词条的映射 */
const FIELD_KEYS: Record<EditableField, MessageKey> = {
  title: 'fieldNameTitle',
  authors: 'fieldNameAuthors',
  publishedAt: 'fieldNameDate',
  bodyText: 'fieldNameBody',
};

/**
 * 翻译一条降级提示。
 * @param article 当前文章
 * @param notice 提示代码
 */
function noticeText(article: ArticleRecord, notice: NoticeCode): string {
  if (notice !== 'missingFields') {
    return t(NOTICE_KEYS[notice]);
  }
  const fields = article.missingFields.map((field) => t(FIELD_KEYS[field])).join(', ');
  return t('noticeMissing', { fields });
}
</script>

<template>
  <section class="panel">
    <div class="row">
      <button
        class="btn"
        type="button"
        :disabled="loading"
        @click="emit('reload')"
      >
        {{ loading ? t('reloading') : t('reload') }}
      </button>
    </div>

    <StatusBanner
      v-if="errorText !== ''"
      tone="error"
      :text="errorText"
    />

    <p
      v-if="loading"
      class="muted"
    >
      {{ t('loadingDom') }}
    </p>

    <template v-if="article !== null">
      <StatusBanner
        v-for="notice in article.notices"
        :key="notice"
        tone="warn"
        :text="noticeText(article, notice)"
      />

      <div class="card">
        <p class="muted">
          {{ article.isArticle ? t('isArticle') : t('notArticle') }} · {{ article.sourceUrl }}
        </p>
        <h2>{{ article.title === '' ? t('untitled') : article.title }}</h2>
        <p>{{ t('authorLabel') }}: {{ article.authors.length === 0 ? t('unknown') : article.authors.join(', ') }}</p>
        <p>{{ t('dateLabel') }}: {{ article.publishedAt === '' ? t('unknown') : article.publishedAt }}</p>
        <p class="muted">
          {{ t('bodyChars', { count: article.bodyText.length }) }}
          <span v-if="article.usedRawFallback"> · {{ t('rawFallbackNote') }}</span>
        </p>
      </div>

      <div class="card">
        <ConfidenceMeter
          :label="t('confidenceArticle')"
          :score="article.confidences.isArticle"
        />
        <ConfidenceMeter
          :label="t('confidenceTitle')"
          :score="article.confidences.title"
        />
        <ConfidenceMeter
          :label="t('confidenceByline')"
          :score="article.confidences.byline"
        />
        <ConfidenceMeter
          :label="t('confidenceAuthor')"
          :score="article.confidences.authorPresence"
        />
        <ConfidenceMeter
          :label="t('confidenceDate')"
          :score="article.confidences.publishedAt"
        />
        <ConfidenceMeter
          :label="t('confidenceBody')"
          :score="article.confidences.body"
        />
      </div>

      <FieldEditor
        :article="article"
        @apply="emit('apply', $event)"
        @raw="emit('raw')"
      />
    </template>
  </section>
</template>
