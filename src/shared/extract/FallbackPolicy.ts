/**
 * 根据抽取结果生成降级提示，并决定是否回退到原始文本。
 */
import type { ArticleOverrides, EditableField } from '../types/article';
import type { NormalizedExtraction, PageSnapshot } from '../types/extraction';

/** 降级决策结果 */
export interface FallbackDecision {
  /** 最终标题 */
  title: string;
  /** 最终作者 */
  authors: string[];
  /** 最终日期 */
  publishedAt: string;
  /** 最终正文 */
  bodyText: string;
  /** 仍缺失的字段 */
  missingFields: EditableField[];
  /** 中文提示列表 */
  notices: string[];
  /** 是否使用了原始文本作为正文 */
  usedRawFallback: boolean;
}

/**
 * 边界与降级策略。
 */
export class FallbackPolicy {
  /**
   * 合并模型结果、页面快照与用户补全。
   * @param extraction 标准化抽取结果
   * @param snapshot 页面快照
   * @param overrides 用户手工补全
   * @param preferRawText 用户是否主动要求查看原始文本
   */
  public decide(
    extraction: NormalizedExtraction,
    snapshot: PageSnapshot,
    overrides: ArticleOverrides = {},
    preferRawText = false,
  ): FallbackDecision {
    const notices: string[] = [];
    if (!extraction.isArticle) {
      notices.push('当前页不是文章页。你仍可查看抽取结果，或回退到原始文本并手工补全字段。');
    }

    const title = this.pickText(overrides.title, extraction.title, snapshot.documentTitle);
    const authors = overrides.authors ?? extraction.authors;
    const publishedAt = this.pickText(overrides.publishedAt, extraction.publishedAt, '');
    const extractedBody = this.pickText(overrides.bodyText, extraction.bodyText, '');

    let bodyText = extractedBody;
    let usedRawFallback = false;
    if (preferRawText || extractedBody === '') {
      const raw = snapshot.rawText.trim();
      if (raw !== '') {
        bodyText = raw;
        usedRawFallback = true;
        notices.push(
          preferRawText
            ? '已按你的选择展示页面原始文本。'
            : '未能得到干净正文，已回退展示页面原始文本。你可以手工编辑后再导出。',
        );
      }
    }

    const missingFields = this.collectMissing(title, authors, publishedAt, bodyText);
    if (missingFields.length > 0) {
      notices.push(`以下字段缺失，请手工补充：${missingFields.map((field) => this.labelOf(field)).join('、')}。`);
    }

    return { title, authors, publishedAt, bodyText, missingFields, notices, usedRawFallback };
  }

  /**
   * 选择第一个非空文本。
   * @param override 用户覆盖
   * @param extracted 模型结果
   * @param fallback 最后回退
   */
  private pickText(override: string | undefined, extracted: string | null, fallback: string): string {
    if (override !== undefined && override.trim() !== '') {
      return override.trim();
    }
    if (extracted !== null && extracted.trim() !== '') {
      return extracted.trim();
    }
    return fallback.trim();
  }

  /**
   * 收集仍然缺失的字段。
   */
  private collectMissing(
    title: string,
    authors: string[],
    publishedAt: string,
    bodyText: string,
  ): EditableField[] {
    const missing: EditableField[] = [];
    if (title === '') {
      missing.push('title');
    }
    if (authors.length === 0) {
      missing.push('authors');
    }
    if (publishedAt === '') {
      missing.push('publishedAt');
    }
    if (bodyText === '') {
      missing.push('bodyText');
    }
    return missing;
  }

  /**
   * 字段中文名。
   * @param field 字段标识
   */
  private labelOf(field: EditableField): string {
    switch (field) {
      case 'title':
        return '标题';
      case 'authors':
        return '作者';
      case 'publishedAt':
        return '发布日期';
      case 'bodyText':
        return '正文';
    }
  }
}
