/**
 * 抽取流程相关类型：页面快照、原始结果与置信度。
 */

/** 从当前标签页采集到的渲染后页面快照 */
export interface PageSnapshot {
  /** 当前页完整 URL */
  url: string;
  /** 浏览器文档标题 */
  documentTitle: string;
  /** 渲染后的完整 HTML（含 JS 动态插入的节点） */
  html: string;
  /** 页面可见纯文本，供抽取失败时回退 */
  rawText: string;
  /** 站点名，优先来自 og:site_name，否则为清理后的域名 */
  siteName: string;
}

/** 各字段置信度，范围 [0, 1]；未知时为 null */
export interface ConfidenceScores {
  /** 是否文章页的置信度 */
  isArticle: number;
  /** 标题置信度 */
  title: number;
  /** 署名行置信度 */
  byline: number;
  /** 作者存在置信度；模型未给出时为 null */
  authorPresence: number | null;
  /** 发布日期置信度 */
  publishedAt: number;
  /** 正文置信度 */
  body: number;
}

/** 封装层对外暴露的标准化抽取结果 */
export interface NormalizedExtraction {
  /** 模型版本 */
  modelVersion: string;
  /** 是否判定为文章页 */
  isArticle: boolean;
  /** 标题；缺失时为 null */
  title: string | null;
  /** 作者列表 */
  authors: string[];
  /** 发布日期 YYYY-MM-DD；缺失时为 null */
  publishedAt: string | null;
  /** 干净正文；缺失时为 null */
  bodyText: string | null;
  /** 各项置信度 */
  confidences: ConfidenceScores;
}

/** 抽取失败原因分类 */
export type ExtractFailureCode =
  | 'restricted'
  | 'noTab'
  | 'injectFailed'
  | 'emptyHtml'
  | 'weightsFailed'
  | 'extractFailed';

/** 抽取失败时的结构化错误 */
export interface ExtractFailure {
  /** 失败代码 */
  code: ExtractFailureCode;
  /** 面向用户的中文说明 */
  message: string;
}

/** 可抛出的抽取错误，携带失败代码 */
export class ExtractError extends Error {
  /** 失败代码 */
  public readonly code: ExtractFailureCode;

  /**
   * @param code 失败代码
   * @param message 中文说明
   */
  public constructor(code: ExtractFailureCode, message: string) {
    super(message);
    this.name = 'ExtractError';
    this.code = code;
  }
}
