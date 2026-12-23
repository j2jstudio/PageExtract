/**
 * 将快照、抽取结果与降级决策组装为界面可用的文章记录。
 */
import type { ArticleOverrides, ArticleRecord } from '../types/article';
import type { NormalizedExtraction, PageSnapshot } from '../types/extraction';
import { BodyDeduper } from '../text/BodyDeduper';
import { SiteName } from '../text/SiteName';
import { FallbackPolicy } from './FallbackPolicy';

/**
 * 文章记录组装器。
 */
export class ArticleAssembler {
  /** 降级策略 */
  private readonly fallbackPolicy: FallbackPolicy;
  /** 正文去重器 */
  private readonly bodyDeduper: BodyDeduper;
  /** 站点名解析器 */
  private readonly siteName: SiteName;

  /**
   * @param fallbackPolicy 可注入的降级策略
   * @param bodyDeduper 可注入的正文去重器
   * @param siteName 可注入的站点名解析器
   */
  public constructor(
    fallbackPolicy: FallbackPolicy = new FallbackPolicy(),
    bodyDeduper: BodyDeduper = new BodyDeduper(),
    siteName: SiteName = new SiteName(),
  ) {
    this.fallbackPolicy = fallbackPolicy;
    this.bodyDeduper = bodyDeduper;
    this.siteName = siteName;
  }

  /**
   * 生成完整文章记录。
   * @param snapshot 页面快照
   * @param extraction 抽取结果
   * @param overrides 用户补全
   * @param preferRawText 是否强制原始文本
   */
  public assemble(
    snapshot: PageSnapshot,
    extraction: NormalizedExtraction,
    overrides: ArticleOverrides = {},
    preferRawText = false,
  ): ArticleRecord {
    const decision = this.fallbackPolicy.decide(extraction, snapshot, overrides, preferRawText);
    const bodyText = this.bodyDeduper.stripLeadingDuplicates(decision.bodyText, decision.title, decision.publishedAt);
    const resolvedSite =
      snapshot.siteName.trim() !== '' ? snapshot.siteName.trim() : this.siteName.resolve(snapshot.html, snapshot.url);
    return {
      sourceUrl: snapshot.url,
      siteName: resolvedSite,
      capturedAt: new Date().toISOString(),
      isArticle: extraction.isArticle,
      title: decision.title,
      authors: decision.authors,
      publishedAt: decision.publishedAt,
      bodyText,
      rawText: snapshot.rawText,
      confidences: extraction.confidences,
      missingFields: decision.missingFields,
      notices: decision.notices,
      usedRawFallback: decision.usedRawFallback,
    };
  }
}
