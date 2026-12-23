/**
 * 界面与导出共用的文章记录类型。
 */
import type { ConfidenceScores } from './extraction';

/** 可被用户手工补全的字段名 */
export type EditableField = 'title' | 'authors' | 'publishedAt' | 'bodyText';

/** 降级提示代码 */
export type NoticeCode = 'notArticle' | 'rawPreferred' | 'rawFallback' | 'missingFields';

/** 用户在降级表单中提交的覆盖值 */
export interface ArticleOverrides {
  /** 覆盖后的标题；未改动时省略该字段 */
  title?: string;
  /** 覆盖后的作者，使用顿号或逗号分隔的原文亦可在组装时拆分 */
  authors?: string[];
  /** 覆盖后的发布日期 */
  publishedAt?: string;
  /** 覆盖后的正文 */
  bodyText?: string;
}

/** 供阅读、剪藏、引用与 AI 上下文使用的完整文章记录 */
export interface ArticleRecord {
  /** 来源页面 URL */
  sourceUrl: string;
  /** 引用与展示用站点名 */
  siteName: string;
  /** 采集时间 ISO 字符串 */
  capturedAt: string;
  /** 模型是否判定为文章页 */
  isArticle: boolean;
  /** 展示用标题；始终为字符串，缺失时为空串 */
  title: string;
  /** 展示用作者列表 */
  authors: string[];
  /** 展示用发布日期；缺失时为空串 */
  publishedAt: string;
  /** 展示用正文；可能来自干净抽取或原文回退 */
  bodyText: string;
  /** 页面原始可见文本 */
  rawText: string;
  /** 置信度；手工补全后仍保留原始模型分数 */
  confidences: ConfidenceScores;
  /** 当前仍缺失的字段 */
  missingFields: EditableField[];
  /** 降级提示代码，由界面按当前语言翻译 */
  notices: NoticeCode[];
  /** 正文是否回退为原始文本 */
  usedRawFallback: boolean;
}
