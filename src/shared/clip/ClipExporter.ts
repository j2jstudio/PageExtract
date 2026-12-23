/**
 * 将文章记录组装为 Markdown 或纯文本剪藏。
 */
import type { ArticleRecord } from '../types/article';
import type { ClipDocument, ClipFormat, ClipInput } from '../types/clip';

/** 剪藏文案标签，便于按界面语言输出 */
export interface ClipLabels {
  /** 缺省标题 */
  untitled: string;
  /** 缺省作者或日期 */
  unknown: string;
  /** 缺省正文 */
  noBody: string;
  /** 作者标签 */
  author: string;
  /** 日期标签 */
  date: string;
  /** 来源标签 */
  source: string;
}

/** 默认英文剪藏标签 */
const DEFAULT_LABELS: ClipLabels = {
  untitled: 'Untitled article',
  unknown: 'Unknown',
  noBody: '(No body text)',
  author: 'Author',
  date: 'Published',
  source: 'Source',
};

/**
 * 剪藏导出器。
 */
export class ClipExporter {
  /**
   * 从文章记录生成剪藏文档。
   * @param article 文章记录
   * @param format 目标格式
   * @param labels 界面语言标签
   */
  public fromArticle(article: ArticleRecord, format: ClipFormat, labels: ClipLabels = DEFAULT_LABELS): ClipDocument {
    return this.export(
      {
        title: article.title,
        authors: article.authors,
        publishedAt: article.publishedAt,
        sourceUrl: article.sourceUrl,
        bodyText: article.bodyText,
      },
      format,
      labels,
    );
  }

  /**
   * 组装剪藏文档。
   * @param input 剪藏输入
   * @param format 目标格式
   * @param labels 界面语言标签
   */
  public export(input: ClipInput, format: ClipFormat, labels: ClipLabels = DEFAULT_LABELS): ClipDocument {
    const content = format === 'md' ? this.toMarkdown(input, labels) : this.toPlainText(input, labels);
    const ext = format === 'md' ? 'md' : 'txt';
    return {
      fileName: `${this.safeFileStem(input.title)}.${ext}`,
      mimeType: format === 'md' ? 'text/markdown;charset=utf-8' : 'text/plain;charset=utf-8',
      content,
    };
  }

  /**
   * Markdown 剪藏正文。
   * @param input 剪藏输入
   * @param labels 界面语言标签
   */
  public toMarkdown(input: ClipInput, labels: ClipLabels = DEFAULT_LABELS): string {
    const title = input.title.trim() === '' ? labels.untitled : input.title.trim();
    const authors = input.authors.length === 0 ? labels.unknown : input.authors.join(', ');
    const date = input.publishedAt.trim() === '' ? labels.unknown : input.publishedAt.trim();
    const body = input.bodyText.trim() === '' ? labels.noBody : input.bodyText.trim();
    return [
      `# ${title}`,
      '',
      `- ${labels.author}: ${authors}`,
      `- ${labels.date}: ${date}`,
      `- ${labels.source}: ${input.sourceUrl}`,
      '',
      body,
      '',
    ].join('\n');
  }

  /**
   * 纯文本剪藏正文。
   * @param input 剪藏输入
   * @param labels 界面语言标签
   */
  public toPlainText(input: ClipInput, labels: ClipLabels = DEFAULT_LABELS): string {
    const title = input.title.trim() === '' ? labels.untitled : input.title.trim();
    const authors = input.authors.length === 0 ? labels.unknown : input.authors.join(', ');
    const date = input.publishedAt.trim() === '' ? labels.unknown : input.publishedAt.trim();
    const body = input.bodyText.trim() === '' ? labels.noBody : input.bodyText.trim();
    return [
      title,
      `${labels.author}: ${authors}`,
      `${labels.date}: ${date}`,
      `${labels.source}: ${input.sourceUrl}`,
      '',
      body,
      '',
    ].join('\n');
  }

  /**
   * 生成安全的文件名主干。
   * @param title 标题
   */
  public safeFileStem(title: string): string {
    const cleaned = title
      .trim()
      .replace(/[\\/:*?"<>|]+/g, ' ')
      .replace(/\s+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 60);
    return cleaned === '' ? 'clip' : cleaned;
  }
}
