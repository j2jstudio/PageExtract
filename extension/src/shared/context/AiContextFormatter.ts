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

/** AI 上下文文案标签 */
export interface AiContextLabels {
  /** 文档标题 */
  heading: string;
  /** 标题标签 */
  title: string;
  /** 作者标签 */
  author: string;
  /** 日期标签 */
  date: string;
  /** 来源标签 */
  source: string;
  /** 正文标题 */
  body: string;
  /** 缺省标题 */
  untitled: string;
  /** 缺省作者或日期 */
  unknown: string;
  /** 缺省正文 */
  noBody: string;
}

/** 默认英文标签 */
const DEFAULT_LABELS: AiContextLabels = {
  heading: 'Article context',
  title: 'Title',
  author: 'Author',
  date: 'Published',
  source: 'Source',
  body: 'Body',
  untitled: 'Untitled article',
  unknown: 'Unknown',
  noBody: '(No body text)',
};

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
   * @param labels 界面语言标签
   */
  public format(article: ArticleRecord, labels: AiContextLabels = DEFAULT_LABELS): AiContextResult {
    const authors = article.authors.length === 0 ? labels.unknown : article.authors.join(', ');
    const date = article.publishedAt.trim() === '' ? labels.unknown : article.publishedAt.trim();
    const title = article.title.trim() === '' ? labels.untitled : article.title.trim();
    const body = article.bodyText.trim() === '' ? labels.noBody : article.bodyText.trim();
    const text = [
      `# ${labels.heading}`,
      '',
      `- ${labels.title}: ${title}`,
      `- ${labels.author}: ${authors}`,
      `- ${labels.date}: ${date}`,
      `- ${labels.source}: ${article.sourceUrl}`,
      '',
      `## ${labels.body}`,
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
