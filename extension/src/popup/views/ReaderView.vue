<!-- 弹窗内阅读模式 -->
<script setup lang="ts">
import type { ArticleRecord } from '../../shared/types/article';
import { RuntimeUrl } from '../../shared/chrome/RuntimeUrl';
import { useI18n } from '../../shared/i18n/useI18n';
import CopyButton from '../widgets/CopyButton.vue';
import StatusBanner from '../widgets/StatusBanner.vue';

/** 阅读视图属性 */
defineProps<{
  /** 当前文章 */
  article: ArticleRecord | null;
}>();

/** 运行时 URL 助手 */
const runtimeUrl = new RuntimeUrl();
/** 国际化 */
const { t } = useI18n();

/**
 * 在新标签页打开独立阅读页。
 */
function openReaderPage(): void {
  void chrome.tabs.create({ url: runtimeUrl.readerPageUrl() });
}
</script>

<template>
  <section class="panel">
    <StatusBanner
      v-if="article === null"
      tone="warn"
      :text="t('readerEmpty')"
    />
    <template v-else>
      <div class="row">
        <CopyButton
          :text="article.bodyText"
          :label="t('copyCleanBody')"
        />
        <button
          class="btn secondary"
          type="button"
          @click="openReaderPage"
        >
          {{ t('openReaderPage') }}
        </button>
      </div>
      <article class="card">
        <h2>{{ article.title === '' ? t('untitled') : article.title }}</h2>
        <p class="muted">
          {{ article.authors.join(', ') || t('unknownAuthor') }}
          ·
          {{ article.publishedAt || t('unknownDate') }}
        </p>
        <div class="reader-body">
          {{ article.bodyText || t('emptyBody') }}
        </div>
      </article>
    </template>
  </section>
</template>
