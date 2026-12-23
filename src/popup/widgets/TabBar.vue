<!-- 弹窗顶部功能页签 -->
<script setup lang="ts">
import { computed } from 'vue';
import type { PopupTab, TabItem } from '../../shared/types/ui';
import { useI18n } from '../../shared/i18n/useI18n';

/** 页签组件属性 */
const props = defineProps<{
  /** 当前激活页签 */
  active: PopupTab;
}>();

/** 页签切换事件 */
const emit = defineEmits<{
  /** 用户选择了新页签 */
  change: [tab: PopupTab];
}>();

/** 国际化 */
const { t } = useI18n();

/** 随语言变化的页签列表 */
const tabs = computed((): TabItem[] => {
  return [
    { id: 'extract', label: t('tabExtract') },
    { id: 'reader', label: t('tabReader') },
    { id: 'context', label: t('tabContext') },
    { id: 'clip', label: t('tabClip') },
    { id: 'cite', label: t('tabCite') },
  ];
});

/**
 * 通知父组件切换页签。
 * @param tab 目标页签
 */
function onSelect(tab: PopupTab): void {
  emit('change', tab);
}
</script>

<template>
  <nav
    class="tab-bar"
    :aria-label="t('tabsAria')"
  >
    <button
      v-for="tab in tabs"
      :key="tab.id"
      type="button"
      :class="{ active: props.active === tab.id }"
      @click="onSelect(tab.id)"
    >
      {{ tab.label }}
    </button>
  </nav>
</template>
