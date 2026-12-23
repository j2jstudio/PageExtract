<!-- 标准引用生成视图 -->
<script setup lang="ts">
import { computed, ref } from 'vue';
import { CitationBuilder } from '../../shared/cite/CitationBuilder';
import type { ArticleRecord } from '../../shared/types/article';
import type { CitationStyle } from '../../shared/types/citation';
import { useI18n } from '../../shared/i18n/useI18n';
import CopyButton from '../widgets/CopyButton.vue';
import StatusBanner from '../widgets/StatusBanner.vue';

/** 引用视图属性 */
const props = defineProps<{
  /** 当前文章 */
  article: ArticleRecord | null;
}>();

/** 引用生成器 */
const builder = new CitationBuilder();
/** 当前格式 */
const style = ref<CitationStyle>('apa');
/** 国际化 */
const { t } = useI18n();

/** 访问日期，使用本地当天 */
const accessedAt = computed((): string => {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
});

/** 当前引用文本 */
const citation = computed((): string => {
  if (props.article === null) {
    return '';
  }
  return builder.fromArticle(props.article, style.value, accessedAt.value).text;
});
</script>

<template>
  <section class="panel">
    <StatusBanner
      v-if="article === null"
      tone="warn"
      :text="t('citeEmpty')"
    />
    <template v-else>
      <div class="row">
        <button
          class="btn"
          :class="{ secondary: style !== 'apa' }"
          type="button"
          @click="style = 'apa'"
        >
          APA
        </button>
        <button
          class="btn"
          :class="{ secondary: style !== 'mla' }"
          type="button"
          @click="style = 'mla'"
        >
          MLA
        </button>
        <button
          class="btn"
          :class="{ secondary: style !== 'bibtex' }"
          type="button"
          @click="style = 'bibtex'"
        >
          BibTeX
        </button>
      </div>
      <CopyButton
        :text="citation"
        :label="t('copyCitation')"
      />
      <pre class="card block">{{ citation }}</pre>
    </template>
  </section>
</template>
