/**
 * 将文章记录组装为 Markdown 或纯文本剪藏。
 */
import type { ArticleRecord } from '../types/article';
import type { ClipDocument, ClipFormat, ClipInput } from '../types/clip';

/**
 * 剪藏导出器。
 */
export class ClipExporter {
  /**
   * 从文章记录生成剪藏文档。
   * @param article 文章记录
   * @param format 目标格式
   */
  public fromArticle(article: ArticleRecord, format: ClipFormat): ClipDocument {
    return this.export(
      {
        title: article.title,
        authors: article.authors,
        publishedAt: article.publishedAt,
        sourceUrl: article.sourceUrl,
        bodyText: article.bodyText,
      },
      format,
    );
  }

  /**
   * 组装剪藏文档。
   * @param input 剪藏输入
   * @param format 目标格式
   */
  public export(input: ClipInput, format: ClipFormat): ClipDocument {
    const content = format === 'md' ? this.toMarkdown(input) : this.toPlainText(input);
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
   */
  public toMarkdown(input: ClipInput): string {
    const title = input.title.trim() === '' ? '未命名文章' : input.title.trim();
    const authors = input.authors.length === 0 ? '未知' : input.authors.join('、');
    const date = input.publishedAt.trim() === '' ? '未知' : input.publishedAt.trim();
    const body = input.bodyText.trim() === '' ? '（无正文）' : input.bodyText.trim();
    return [
      `# ${title}`,
      '',
      `- 作者：${authors}`,
      `- 发布日期：${date}`,
      `- 原文：${input.sourceUrl}`,
      '',
      body,
      '',
    ].join('\n');
  }

  /**
   * 纯文本剪藏正文。
   * @param input 剪藏输入
   */
  public toPlainText(input: ClipInput): string {
    const title = input.title.trim() === '' ? '未命名文章' : input.title.trim();
    const authors = input.authors.length === 0 ? '未知' : input.authors.join('、');
    const date = input.publishedAt.trim() === '' ? '未知' : input.publishedAt.trim();
    const body = input.bodyText.trim() === '' ? '（无正文）' : input.bodyText.trim();
    return [
      title,
      `作者：${authors}`,
      `发布日期：${date}`,
      `原文：${input.sourceUrl}`,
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
