<!-- 弹窗内阅读模式 -->
<script setup lang="ts">
import type { ArticleRecord } from '../../shared/types/article';
import { RuntimeUrl } from '../../shared/chrome/RuntimeUrl';
import CopyButton from '../widgets/CopyButton.vue';
import StatusBanner from '../widgets/StatusBanner.vue';

/** 阅读视图属性 */
defineProps<{
  /** 当前文章 */
  article: ArticleRecord | null;
}>();

/** 运行时 URL 助手 */
const runtimeUrl = new RuntimeUrl();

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
      text="还没有可阅读的抽取结果。请先在「抽取」页完成当前页分析。"
    />
    <template v-else>
      <div class="row">
        <CopyButton
          :text="article.bodyText"
          label="复制干净正文"
        />
        <button
          class="btn secondary"
          type="button"
          @click="openReaderPage"
        >
          打开独立阅读页
        </button>
      </div>
      <article class="card">
        <h2>{{ article.title === '' ? '未命名文章' : article.title }}</h2>
        <p class="muted">
          {{ article.authors.join('、') || '未知作者' }}
          ·
          {{ article.publishedAt || '未知日期' }}
        </p>
        <div class="reader-body">
          {{ article.bodyText || '（无正文）' }}
        </div>
      </article>
    </template>
  </section>
</template>
