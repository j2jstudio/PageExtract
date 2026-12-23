<!-- 状态与降级提示条 -->
<script setup lang="ts">
/** 提示条属性 */
defineProps<{
  /** 提示类型 */
  tone: 'warn' | 'error';
  /** 提示正文 */
  text: string;
}>();
</script>

<template>
  <p
    class="banner"
    :class="tone"
    role="status"
  >
    {{ text }}
  </p>
</template>
