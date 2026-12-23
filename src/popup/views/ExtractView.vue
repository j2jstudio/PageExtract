<!-- 抽取结果与置信度视图 -->
<script setup lang="ts">
import type { ArticleOverrides, ArticleRecord } from '../../shared/types/article';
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

/**
 * 将 0-1 分数格式化为百分比文本。
 * @param score 置信度
 */
function articleLabel(isArticle: boolean): string {
  return isArticle ? '是文章页' : '可能不是文章页';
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
        {{ loading ? '正在抽取…' : '重新抽取当前页' }}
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
      正在读取当前标签页渲染后的 DOM，并在本地运行 webxtract…
    </p>

    <template v-if="article !== null">
      <StatusBanner
        v-for="notice in article.notices"
        :key="notice"
        tone="warn"
        :text="notice"
      />

      <div class="card">
        <p class="muted">
          {{ articleLabel(article.isArticle) }} · {{ article.sourceUrl }}
        </p>
        <h2>{{ article.title === '' ? '（无标题）' : article.title }}</h2>
        <p>作者：{{ article.authors.length === 0 ? '未知' : article.authors.join('、') }}</p>
        <p>发布日期：{{ article.publishedAt === '' ? '未知' : article.publishedAt }}</p>
        <p class="muted">
          正文 {{ article.bodyText.length }} 字
          <span v-if="article.usedRawFallback"> · 当前为原始文本回退</span>
        </p>
      </div>

      <div class="card">
        <ConfidenceMeter
          label="文章页"
          :score="article.confidences.isArticle"
        />
        <ConfidenceMeter
          label="标题"
          :score="article.confidences.title"
        />
        <ConfidenceMeter
          label="署名"
          :score="article.confidences.byline"
        />
        <ConfidenceMeter
          label="作者存在"
          :score="article.confidences.authorPresence"
        />
        <ConfidenceMeter
          label="日期"
          :score="article.confidences.publishedAt"
        />
        <ConfidenceMeter
          label="正文"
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
