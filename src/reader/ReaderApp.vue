<!-- 独立阅读页：从 IndexedDB 读取最近一次抽取结果 -->
<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { ArticleStore } from '../shared/store/ArticleStore';
import { ClipboardCopy } from '../shared/store/ClipboardCopy';
import type { ArticleRecord } from '../shared/types/article';

/** 本地仓库 */
const store = new ArticleStore();
/** 剪贴板助手 */
const clipboard = new ClipboardCopy();
/** 当前文章 */
const article = ref<ArticleRecord | null>(null);
/** 状态文案 */
const statusText = ref('正在读取最近一次抽取结果…');

/**
 * 复制正文。
 */
async function copyBody(): Promise<void> {
  if (article.value === null) {
    return;
  }
  await clipboard.copy(article.value.bodyText);
  statusText.value = '正文已复制';
}

onMounted(async () => {
  try {
    article.value = await store.loadLatest();
    statusText.value = article.value === null ? '还没有抽取记录。请先点击扩展图标完成抽取。' : '';
  } catch (error: unknown) {
    statusText.value = error instanceof Error ? error.message : '读取失败';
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
        复制正文
      </button>
    </div>
    <p
      v-if="statusText !== ''"
      class="empty"
    >
      {{ statusText }}
    </p>
    <article v-if="article !== null">
      <h1>{{ article.title === '' ? '未命名文章' : article.title }}</h1>
      <p class="meta">
        {{ article.authors.join('、') || '未知作者' }}
        ·
        {{ article.publishedAt || '未知日期' }}
        ·
        <a
          :href="article.sourceUrl"
          target="_blank"
          rel="noreferrer"
        >原文</a>
      </p>
      <div class="body">
        {{ article.bodyText || '（无正文）' }}
      </div>
    </article>
  </main>
</template>
