/**
 * webxtract 抽取服务封装：本地初始化权重并标准化输出字段。
 */
import { extract, modelVersion } from '../../../vendor/webxtract/webxtract.browser.mjs';
import type { RawExtractionResult } from '../../../vendor/webxtract/webxtract.browser.mjs';
import type { ConfidenceScores, NormalizedExtraction } from '../types/extraction';
import { WeightsLoader } from './WeightsLoader';

/**
 * 文章抽取服务。
 */
export class ArticleExtractor {
  /** 权重加载器 */
  private readonly weightsLoader: WeightsLoader;

  /**
   * @param weightsLoader 可注入的权重加载器，便于测试替换地址
   */
  public constructor(weightsLoader: WeightsLoader = new WeightsLoader()) {
    this.weightsLoader = weightsLoader;
  }

  /**
   * 从渲染后的 HTML 抽取文章信息。
   * @param html 页面 HTML
   * @param url 页面 URL，仅作为模型上下文
   */
  public async extractFromHtml(html: string, url: string): Promise<NormalizedExtraction> {
    if (html.trim() === '') {
      throw new Error('页面 HTML 为空，无法抽取。');
    }
    await this.weightsLoader.ensureReady();
    const raw = await extract(html, { url });
    return this.normalize(raw);
  }

  /**
   * 将 webxtract 原始结果映射为内部结构。
   * @param raw 浏览器包返回值
   */
  public normalize(raw: RawExtractionResult): NormalizedExtraction {
    const confidences: ConfidenceScores = {
      isArticle: raw.isArticleConfidence,
      title: raw.titleConfidence,
      byline: raw.bylineConfidence,
      authorPresence: raw.authorPresence,
      publishedAt: raw.publishedAtConfidence,
      body: raw.bodyConfidence,
    };
    return {
      modelVersion: raw.modelVersion === '' ? modelVersion : raw.modelVersion,
      isArticle: raw.isArticle,
      title: this.emptyToNull(raw.title),
      authors: raw.authors.filter((name) => name.trim() !== ''),
      publishedAt: this.emptyToNull(raw.publishedAt),
      bodyText: this.emptyToNull(raw.bodyText),
      confidences,
    };
  }

  /**
   * 将空白字符串视为缺失。
   * @param value 原始字段
   */
  private emptyToNull(value: string | null): string | null {
    if (value === null) {
      return null;
    }
    const trimmed = value.trim();
    return trimmed === '' ? null : trimmed;
  }
}
