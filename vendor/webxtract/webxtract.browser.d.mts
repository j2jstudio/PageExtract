/**
 * webxtract 浏览器包类型声明。对应 vendor 中的 webxtract.browser.mjs。
 */

/** 浏览器端抽取可选参数 */
export interface BrowserExtractOptions {
  /** 页面 URL，仅作上下文，不会发起网络请求 */
  url?: string | null;
  /** 权重文件地址；默认相对路径 ./tiny.bin */
  weightsUrl?: string;
  /** 是否输出调试追踪信息 */
  trace?: boolean;
}

/** webxtract 原始抽取结果 */
export interface RawExtractionResult {
  /** 模型版本标识 */
  modelVersion: string;
  /** 是否判定为文章页 */
  isArticle: boolean;
  /** 文章页判定置信度，范围 [0, 1] */
  isArticleConfidence: number;
  /** 清洗后的标题；缺失时为 null */
  title: string | null;
  /** 标题置信度 */
  titleConfidence: number;
  /** 去重后的作者列表；无署名时为空数组 */
  authors: string[];
  /** 与 authors 一一对应的作者置信度 */
  authorConfidences: number[];
  /** 署名行置信度 */
  bylineConfidence: number;
  /** 页面存在作者的置信度；可能为 null */
  authorPresence: number | null;
  /** 规范化发布日期 YYYY-MM-DD；未知时为 null */
  publishedAt: string | null;
  /** 原始日期文本；未知时为 null */
  publishedAtRaw: string | null;
  /** 发布日期置信度 */
  publishedAtConfidence: number;
  /** 去除导航与样板后的正文；缺失时为 null */
  bodyText: string | null;
  /** 正文置信度 */
  bodyConfidence: number;
  /** 入选正文块的内部编号 */
  bodyBlockIds: number[];
}

/**
 * 加载 tiny.bin 权重。必须在 extract 之前调用。
 * @param weightsUrl 本地权重地址，扩展内应使用 chrome.runtime.getURL
 */
export declare function init(weightsUrl?: string): Promise<unknown>;

/**
 * 从 HTML 字符串抽取文章字段。
 * @param html 渲染后的页面 HTML
 * @param options 可选 URL 与权重地址
 */
export declare function extract(
  html: string,
  options?: BrowserExtractOptions,
): Promise<RawExtractionResult>;

/** 当前打包模型版本 */
export declare const modelVersion: string;
