/**
 * 将文章记录格式化为适合喂给 AI 的结构化上下文。
 */
import type { ArticleRecord } from '../types/article';
import { TokenEstimator } from './TokenEstimator';

/** AI 上下文格式化结果 */
export interface AiContextResult {
  /** 结构化上下文全文 */
  text: string;
  /** 字符数 */
  charCount: number;
  /** 估算 token 数 */
  tokenEstimate: number;
}

/**
 * AI 上下文格式化器。
 */
export class AiContextFormatter {
  /** token 估算器 */
  private readonly tokenEstimator: TokenEstimator;

  /**
   * @param tokenEstimator 可注入的估算器
   */
  public constructor(tokenEstimator: TokenEstimator = new TokenEstimator()) {
    this.tokenEstimator = tokenEstimator;
  }

  /**
   * 生成带统计信息的 AI 上下文。
   * @param article 文章记录
   */
  public format(article: ArticleRecord): AiContextResult {
    const authors = article.authors.length === 0 ? '未知' : article.authors.join('、');
    const date = article.publishedAt.trim() === '' ? '未知' : article.publishedAt.trim();
    const title = article.title.trim() === '' ? '未命名文章' : article.title.trim();
    const body = article.bodyText.trim() === '' ? '（无正文）' : article.bodyText.trim();
    const text = [
      '# 文章上下文',
      '',
      `- 标题：${title}`,
      `- 作者：${authors}`,
      `- 发布日期：${date}`,
      `- 来源：${article.sourceUrl}`,
      '',
      '## 正文',
      '',
      body,
      '',
    ].join('\n');
    return {
      text,
      charCount: this.tokenEstimator.charCount(text),
      tokenEstimate: this.tokenEstimator.estimate(text),
    };
  }
}
