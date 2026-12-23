<!-- 弹窗根组件：编排抽取会话与五个功能页 -->
<script setup lang="ts">
import { onMounted, ref } from 'vue';
import type { ArticleOverrides, ArticleRecord } from '../shared/types/article';
import type { ExtractFailure } from '../shared/types/extraction';
import type { PopupTab, SessionStatus } from '../shared/types/ui';
import { useI18n } from '../shared/i18n/useI18n';
import { ExtractSession } from './ExtractSession';
import LanguageSelect from './i18n/LanguageSelect.vue';
import CiteView from './views/CiteView.vue';
import ClipView from './views/ClipView.vue';
import ContextView from './views/ContextView.vue';
import ExtractView from './views/ExtractView.vue';
import ReaderView from './views/ReaderView.vue';
import TabBar from './widgets/TabBar.vue';

/** 抽取会话 */
const session = new ExtractSession();
/** 国际化 */
const { t } = useI18n();
/** 当前页签 */
const activeTab = ref<PopupTab>('extract');
/** 会话状态 */
const status = ref<SessionStatus>('idle');
/** 当前文章 */
const article = ref<ArticleRecord | null>(null);
/** 错误文案 */
const errorText = ref('');

/**
 * 将失败代码翻译为当前语言。
 * @param failure 结构化失败
 */
function translateFailure(failure: ExtractFailure): string {
  if (failure.code === 'restricted') {
    return t('errorRestricted', { url: failure.message === '' ? 'unknown' : failure.message });
  }
  if (failure.code === 'noTab') {
    return failure.message === 'missing-id' ? t('errorNoTabId') : t('errorNoTab');
  }
  if (failure.code === 'injectFailed') {
    return failure.message === '' ? t('errorInject') : t('errorInjectDetail', { detail: failure.message });
  }
  if (failure.code === 'emptyHtml') {
    return t('errorEmptyHtml');
  }
  if (failure.code === 'weightsFailed') {
    return t('errorWeights');
  }
  if (failure.message === 'not-ready') {
    return t('errorNotReady');
  }
  return t('errorExtract', { detail: failure.message });
}

/**
 * 执行一次完整抽取。
 */
async function runExtract(): Promise<void> {
  status.value = 'loading';
  errorText.value = '';
  try {
    article.value = await session.run();
    status.value = 'ready';
  } catch (error: unknown) {
    status.value = 'error';
    errorText.value = translateFailure(session.toFailure(error));
  }
}

/**
 * 应用手工补全。
 * @param overrides 用户覆盖值
 */
async function onApply(overrides: ArticleOverrides): Promise<void> {
  try {
    article.value = await session.reassemble(overrides, false);
  } catch (error: unknown) {
    errorText.value = translateFailure(session.toFailure(error));
  }
}

/**
 * 回退展示原始文本。
 */
async function onRaw(): Promise<void> {
  try {
    article.value = await session.reassemble({}, true);
  } catch (error: unknown) {
    errorText.value = translateFailure(session.toFailure(error));
  }
}

onMounted(() => {
  void runExtract();
});
</script>

<template>
  <div class="app-shell">
    <header class="app-header">
      <div class="header-row">
        <div>
          <h1>{{ t('appName') }}</h1>
          <p>{{ t('appTagline') }}</p>
        </div>
        <LanguageSelect />
      </div>
    </header>
    <TabBar
      :active="activeTab"
      @change="activeTab = $event"
    />
    <ExtractView
      v-if="activeTab === 'extract'"
      :article="article"
      :loading="status === 'loading'"
      :error-text="errorText"
      @reload="runExtract"
      @apply="onApply"
      @raw="onRaw"
    />
    <ReaderView
      v-else-if="activeTab === 'reader'"
      :article="article"
    />
    <ContextView
      v-else-if="activeTab === 'context'"
      :article="article"
    />
    <ClipView
      v-else-if="activeTab === 'clip'"
      :article="article"
    />
    <CiteView
      v-else
      :article="article"
    />
  </div>
</template>
