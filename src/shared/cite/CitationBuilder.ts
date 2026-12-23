/**
 * 根据抽取元数据生成 APA、MLA 与 BibTeX 引用。
 */
import type { ArticleRecord } from '../types/article';
import type { CitationInput, CitationResult, CitationStyle } from '../types/citation';
import { AuthorName } from './AuthorName';
import { CiteDate } from './CiteDate';

/**
 * 引用生成器。
 */
export class CitationBuilder {
  /** 作者姓名格式化器 */
  private readonly authorName: AuthorName;
  /** 日期格式化器 */
  private readonly citeDate: CiteDate;

  /**
   * @param authorName 作者格式化器
   * @param citeDate 日期格式化器
   */
  public constructor(authorName: AuthorName = new AuthorName(), citeDate: CiteDate = new CiteDate()) {
    this.authorName = authorName;
    this.citeDate = citeDate;
  }

  /**
   * 从文章记录生成指定格式引用。
   * @param article 文章记录
   * @param style 引用格式
   * @param accessedAt 访问日期 YYYY-MM-DD
   */
  public fromArticle(article: ArticleRecord, style: CitationStyle, accessedAt: string): CitationResult {
    return this.build(
      {
        title: article.title,
        authors: article.authors,
        publishedAt: article.publishedAt,
        sourceUrl: article.sourceUrl,
        accessedAt,
      },
      style,
    );
  }

  /**
   * 从最小元数据生成引用。
   * @param input 引用输入
   * @param style 引用格式
   */
  public build(input: CitationInput, style: CitationStyle): CitationResult {
    switch (style) {
      case 'apa':
        return { style, text: this.toApa(input) };
      case 'mla':
        return { style, text: this.toMla(input) };
      case 'bibtex':
        return { style, text: this.toBibtex(input) };
    }
  }

  /**
   * APA 7 网页文章格式。
   * @param input 引用输入
   */
  public toApa(input: CitationInput): string {
    const authors = this.authorName.toApa(input.authors);
    const date = this.citeDate.toApa(input.publishedAt);
    const title = input.title.trim() === '' ? 'Untitled' : input.title.trim();
    const site = this.siteName(input.sourceUrl);
    const lead = authors === '' ? `${title}.` : `${authors} ${date}.`;
    const body = authors === '' ? ` ${date}.` : ` ${title}.`;
    return `${lead}${body} ${site}. ${input.sourceUrl}`.replace(/\s+/g, ' ').trim();
  }

  /**
   * MLA 9 网页文章格式。
   * @param input 引用输入
   */
  public toMla(input: CitationInput): string {
    const authors = this.authorName.toMla(input.authors);
    const title = input.title.trim() === '' ? 'Untitled' : input.title.trim();
    const site = this.siteName(input.sourceUrl);
    const date = this.citeDate.toMla(input.publishedAt);
    const accessed = this.citeDate.toMla(input.accessedAt);
    const lead = authors === '' ? `"${title}."` : `${authors}. "${title}."`;
    return `${lead} ${site}, ${date}, ${input.sourceUrl}. Accessed ${accessed}.`;
  }

  /**
   * BibTeX misc 条目。
   * @param input 引用输入
   */
  public toBibtex(input: CitationInput): string {
    const key = this.bibKey(input);
    const author = this.authorName.toBibtex(input.authors);
    const year = this.citeDate.yearOf(input.publishedAt);
    const title = this.escapeBib(input.title.trim() === '' ? 'Untitled' : input.title.trim());
    const lines = [
      `@misc{${key},`,
      `  title = {${title}},`,
    ];
    if (author !== '') {
      lines.push(`  author = {${this.escapeBib(author)}},`);
    }
    lines.push(`  year = {${year}},`);
    if (input.publishedAt.trim() !== '') {
      lines.push(`  date = {${this.escapeBib(input.publishedAt.trim())}},`);
    }
    lines.push(`  url = {${this.escapeBib(input.sourceUrl)}},`);
    lines.push(`  urldate = {${this.escapeBib(input.accessedAt)}}`);
    lines.push('}');
    return lines.join('\n');
  }

  /**
   * 从 URL 提取站点名。
   * @param sourceUrl 来源地址
   */
  private siteName(sourceUrl: string): string {
    try {
      return new URL(sourceUrl).hostname.replace(/^www\./, '');
    } catch {
      return 'Web';
    }
  }

  /**
   * 生成 BibTeX 引用键。
   * @param input 引用输入
   */
  private bibKey(input: CitationInput): string {
    const family = this.authorName.split(input.authors[0] ?? 'anon').family || 'anon';
    const year = this.citeDate.yearOf(input.publishedAt).replace(/\D/g, '') || 'nd';
    const slug = (input.title || 'untitled')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '')
      .slice(0, 16);
    return `${family.toLowerCase().replace(/[^a-z0-9]/g, '')}${year}${slug || 'page'}`;
  }

  /**
   * 转义 BibTeX 特殊字符。
   * @param value 原始文本
   */
  private escapeBib(value: string): string {
    return value.replace(/[{}\\]/g, '\\$&');
  }
}
