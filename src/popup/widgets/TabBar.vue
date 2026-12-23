<!-- 弹窗顶部功能页签 -->
<script setup lang="ts">
import type { PopupTab, TabItem } from '../../shared/types/ui';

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

/** 固定页签列表 */
const tabs: TabItem[] = [
  { id: 'extract', label: '抽取' },
  { id: 'reader', label: '阅读' },
  { id: 'context', label: 'AI' },
  { id: 'clip', label: '剪藏' },
  { id: 'cite', label: '引用' },
];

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
    aria-label="功能页签"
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
