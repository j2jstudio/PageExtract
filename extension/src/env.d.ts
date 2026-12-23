/**
 * Vue 单文件组件模块声明，供 TypeScript 识别 .vue 导入。
 */
declare module '*.vue' {
  import type { DefineComponent } from 'vue';
  /** Vue 组件默认导出类型 */
  const component: DefineComponent<object, object, unknown>;
  export default component;
}
