<!-- 网页剪藏导出视图 -->
<script setup lang="ts">
import { computed, ref } from 'vue';
import { ClipExporter, type ClipLabels } from '../../shared/clip/ClipExporter';
import { FileDownload } from '../../shared/clip/FileDownload';
import type { ArticleRecord } from '../../shared/types/article';
import type { ClipFormat } from '../../shared/types/clip';
import { useI18n } from '../../shared/i18n/useI18n';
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
/** 国际化 */
const { t } = useI18n();

/** 当前语言下的剪藏标签 */
const labels = computed((): ClipLabels => {
  return {
    untitled: t('clipUntitled'),
    unknown: t('clipUnknown'),
    noBody: t('clipNoBody'),
    author: t('clipAuthor'),
    date: t('clipDate'),
    source: t('clipSource'),
  };
});

/** 当前剪藏文档 */
const clip = computed(() => {
  if (props.article === null) {
    return null;
  }
  return exporter.fromArticle(props.article, format.value, labels.value);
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
      :text="t('clipEmpty')"
    />
    <template v-else>
      <div class="row">
        <label>
          {{ t('clipFormat') }}
          <select v-model="format">
            <option value="md">{{ t('clipMarkdown') }}</option>
            <option value="txt">{{ t('clipPlain') }}</option>
          </select>
        </label>
      </div>
      <div class="row">
        <CopyButton
          :text="clip.content"
          :label="t('copyClip')"
        />
        <button
          class="btn secondary"
          type="button"
          @click="onDownload"
        >
          {{ t('downloadClip', { name: clip.fileName }) }}
        </button>
      </div>
      <pre class="card block">{{ clip.content }}</pre>
    </template>
  </section>
</template>
