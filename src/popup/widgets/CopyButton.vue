<!-- 一键复制按钮 -->
<script setup lang="ts">
import { ref } from 'vue';
import { ClipboardCopy } from '../../shared/store/ClipboardCopy';

/** 复制按钮属性 */
const props = defineProps<{
  /** 待复制文本 */
  text: string;
  /** 按钮文案 */
  label: string;
}>();

/** 复制助手 */
const clipboard = new ClipboardCopy();
/** 是否刚复制成功 */
const copied = ref(false);
/** 失败信息 */
const errorText = ref('');

/**
 * 执行复制并短暂显示成功状态。
 */
async function onCopy(): Promise<void> {
  errorText.value = '';
  try {
    await clipboard.copy(props.text);
    copied.value = true;
    window.setTimeout(() => {
      copied.value = false;
    }, 1200);
  } catch (error: unknown) {
    errorText.value = error instanceof Error ? error.message : '复制失败';
  }
}
</script>

<template>
  <span class="row">
    <button
      class="btn"
      type="button"
      @click="onCopy"
    >
      {{ copied ? '已复制' : label }}
    </button>
    <span
      v-if="errorText !== ''"
      class="muted"
    >{{ errorText }}</span>
  </span>
</template>
