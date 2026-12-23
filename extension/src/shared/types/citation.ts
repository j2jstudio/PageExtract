/**
 * 引用生成相关类型。
 */

/** 支持的引用格式 */
export type CitationStyle = 'apa' | 'mla' | 'bibtex';

/** 单条引用结果 */
export interface CitationResult {
  /** 引用格式 */
  style: CitationStyle;
  /** 格式化后的引用文本 */
  text: string;
}

/** 引用生成所需的最小元数据 */
export interface CitationInput {
  /** 文章标题 */
  title: string;
  /** 作者列表 */
  authors: string[];
  /** 发布日期，期望 YYYY-MM-DD，允许空串 */
  publishedAt: string;
  /** 来源 URL */
  sourceUrl: string;
  /** 站点名；空串时由生成器从 URL 推导 */
  siteName: string;
  /** 访问日期 YYYY-MM-DD，用于 APA/MLA 的检索日期 */
  accessedAt: string;
}
