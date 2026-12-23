<!-- 网页剪藏导出视图 -->
<script setup lang="ts">
import { computed, ref } from 'vue';
import { ClipExporter } from '../../shared/clip/ClipExporter';
import { FileDownload } from '../../shared/clip/FileDownload';
import type { ArticleRecord } from '../../shared/types/article';
import type { ClipFormat } from '../../shared/types/clip';
import CopyButton from '../widgets/CopyButton.vue';
import StatusBanner from '../widgets/StatusBanner.vue';

/** 剪藏视图属性 */
const props = defineProps<{
  /** 当前文章 */
  article: ArticleRecord | null;
}>();

/** 导出器 */
const exporter = new ClipExporter();
/** 下载助手 */
const downloader = new FileDownload();
/** 当前格式 */
const format = ref<ClipFormat>('md');

/** 当前剪藏文档 */
const clip = computed(() => {
  if (props.article === null) {
    return null;
  }
  return exporter.fromArticle(props.article, format.value);
});

/**
 * 下载当前剪藏文件。
 */
function onDownload(): void {
  if (clip.value !== null) {
    downloader.save(clip.value);
  }
}
</script>

<template>
  <section class="panel">
    <StatusBanner
      v-if="clip === null"
      tone="warn"
      text="请先完成抽取，再导出剪藏。"
    />
    <template v-else>
      <div class="row">
        <label>
          格式
          <select v-model="format">
            <option value="md">Markdown (.md)</option>
            <option value="txt">纯文本 (.txt)</option>
          </select>
        </label>
      </div>
      <div class="row">
        <CopyButton
          :text="clip.content"
          label="复制剪藏"
        />
        <button
          class="btn secondary"
          type="button"
          @click="onDownload"
        >
          下载 {{ clip.fileName }}
        </button>
      </div>
      <pre class="card block">{{ clip.content }}</pre>
    </template>
  </section>
</template>
