/**
 * 弹窗界面状态类型。
 */

/** 弹窗顶部功能页签 */
export type PopupTab = 'extract' | 'reader' | 'context' | 'clip' | 'cite';

/** 弹窗主流程状态 */
export type SessionStatus = 'idle' | 'loading' | 'ready' | 'error';

/** 页签展示文案 */
export interface TabItem {
  /** 页签标识 */
  id: PopupTab;
  /** 中文标签 */
  label: string;
}
