/**
 * 剪藏导出相关类型。
 */

/** 剪藏文件格式 */
export type ClipFormat = 'md' | 'txt';

/** 组装完成的剪藏内容 */
export interface ClipDocument {
  /** 建议文件名（不含路径） */
  fileName: string;
  /** MIME 类型 */
  mimeType: string;
  /** 文件正文 */
  content: string;
}

/** 剪藏组装输入 */
export interface ClipInput {
  /** 标题 */
  title: string;
  /** 作者列表 */
  authors: string[];
  /** 发布日期 */
  publishedAt: string;
  /** 原文链接 */
  sourceUrl: string;
  /** 正文 */
  bodyText: string;
}
