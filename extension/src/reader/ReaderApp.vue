<!-- 独立阅读页：从 IndexedDB 读取最近一次抽取结果 -->
<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { ArticleStore } from '../shared/store/ArticleStore';
import { ClipboardCopy } from '../shared/store/ClipboardCopy';
import type { ArticleRecord } from '../shared/types/article';
import { useI18n } from '../shared/i18n/useI18n';
import LanguageSelect from '../popup/i18n/LanguageSelect.vue';

/** 本地仓库 */
const store = new ArticleStore();
/** 剪贴板助手 */
const clipboard = new ClipboardCopy();
/** 国际化 */
const { t } = useI18n();
/** 当前文章 */
const article = ref<ArticleRecord | null>(null);
/** 状态文案键；空串表示无状态 */
const statusKey = ref<'readerLoading' | 'readerNoRecord' | 'readerLoadFailed' | 'readerCopied' | ''>('readerLoading');

/**
 * 复制正文。
 */
async function copyBody(): Promise<void> {
  if (article.value === null) {
    return;
  }
  await clipboard.copy(article.value.bodyText);
  statusKey.value = 'readerCopied';
}

onMounted(async () => {
  try {
    article.value = await store.loadLatest();
    statusKey.value = article.value === null ? 'readerNoRecord' : '';
  } catch {
    statusKey.value = 'readerLoadFailed';
  }
});
</script>

<template>
  <main class="reader-page">
    <div class="toolbar">
      <button
        type="button"
        :disabled="article === null"
        @click="copyBody"
      >
        {{ t('readerCopy') }}
      </button>
      <LanguageSelect />
    </div>
    <p
      v-if="statusKey !== ''"
      class="empty"
    >
      {{ t(statusKey) }}
    </p>
    <article v-if="article !== null">
      <h1>{{ article.title === '' ? t('untitled') : article.title }}</h1>
      <p class="meta">
        {{ article.authors.join(', ') || t('unknownAuthor') }}
        ·
        {{ article.publishedAt || t('unknownDate') }}
        ·
        <a
          :href="article.sourceUrl"
          target="_blank"
          rel="noreferrer"
        >{{ t('readerSource') }}</a>
      </p>
      <div class="body">
        {{ article.bodyText || t('emptyBody') }}
      </div>
    </article>
  </main>
</template>
