<!-- 九语言切换下拉框 -->
<script setup lang="ts">
import { SUPPORTED_LOCALES, type LocaleCode } from '../../shared/i18n/LocaleResolver';
import { useI18n } from '../../shared/i18n/useI18n';

/** 语言显示名，使用各语言自称 */
const LABELS: Record<LocaleCode, string> = {
  en: 'English',
  de: 'Deutsch',
  fr: 'Français',
  es: 'Español',
  it: 'Italiano',
  ja: '日本語',
  ko: '한국어',
  zh_CN: '简体中文',
  zh_TW: '繁體中文',
};

/** 国际化状态 */
const { locale, t, setLocale } = useI18n();

/**
 * 处理下拉框变更。
 * @param event 原生变更事件
 */
function onChange(event: Event): void {
  const target = event.target;
  if (!(target instanceof HTMLSelectElement)) {
    return;
  }
  const next = target.value;
  if ((SUPPORTED_LOCALES as readonly string[]).includes(next)) {
    setLocale(next as LocaleCode);
  }
}
</script>

<template>
  <label class="language-select">
    <span>{{ t('languageLabel') }}</span>
    <select
      :value="locale"
      :aria-label="t('languageLabel')"
      @change="onChange"
    >
      <option
        v-for="code in SUPPORTED_LOCALES"
        :key="code"
        :value="code"
      >
        {{ LABELS[code] }}
      </option>
    </select>
  </label>
</template>
