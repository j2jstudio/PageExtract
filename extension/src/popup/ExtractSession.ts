/**
 * 弹窗抽取会话：采集当前页、本地抽取、组装记录并保存。
 */
import { ArticleAssembler } from '../shared/extract/ArticleAssembler';
import { ArticleExtractor } from '../shared/extract/ArticleExtractor';
import { TabCapture } from '../shared/extract/TabCapture';
import { ArticleStore } from '../shared/store/ArticleStore';
import type { ArticleOverrides, ArticleRecord } from '../shared/types/article';
import {
  ExtractError,
  type ExtractFailure,
  type NormalizedExtraction,
  type PageSnapshot,
} from '../shared/types/extraction';

/**
 * 抽取会话编排类。
 */
export class ExtractSession {
  /** 标签页采集器 */
  private readonly tabCapture: TabCapture;
  /** 文章抽取器 */
  private readonly extractor: ArticleExtractor;
  /** 记录组装器 */
  private readonly assembler: ArticleAssembler;
  /** 本地仓库 */
  private readonly store: ArticleStore;
  /** 最近一次页面快照 */
  private snapshot: PageSnapshot | null;
  /** 最近一次标准化抽取结果 */
  private extraction: NormalizedExtraction | null;

  /**
   * 允许测试注入依赖。
   */
  public constructor(
    tabCapture: TabCapture = new TabCapture(),
    extractor: ArticleExtractor = new ArticleExtractor(),
    assembler: ArticleAssembler = new ArticleAssembler(),
    store: ArticleStore = new ArticleStore(),
  ) {
    this.tabCapture = tabCapture;
    this.extractor = extractor;
    this.assembler = assembler;
    this.store = store;
    this.snapshot = null;
    this.extraction = null;
  }

  /**
   * 采集并抽取当前激活标签页。
   */
  public async run(): Promise<ArticleRecord> {
    const snapshot = await this.tabCapture.captureActiveTab();
    const extraction = await this.extractor.extractFromHtml(snapshot.html, snapshot.url);
    this.snapshot = snapshot;
    this.extraction = extraction;
    const record = this.assembler.assemble(snapshot, extraction);
    await this.store.saveLatest(record);
    return record;
  }

  /**
   * 在已有抽取结果上应用用户补全或原文回退。
   * @param overrides 用户补全
   * @param preferRawText 是否展示原始文本
   */
  public async reassemble(overrides: ArticleOverrides, preferRawText: boolean): Promise<ArticleRecord> {
    if (this.snapshot === null || this.extraction === null) {
      throw new ExtractError('extractFailed', 'not-ready');
    }
    const record = this.assembler.assemble(this.snapshot, this.extraction, overrides, preferRawText);
    await this.store.saveLatest(record);
    return record;
  }

  /**
   * 将未知错误转为中文失败信息。
   * @param error 捕获值
   */
  public toFailure(error: unknown): ExtractFailure {
    if (error instanceof ExtractError) {
      return { code: error.code, message: error.message };
    }
    if (this.isFailure(error)) {
      return error;
    }
    const message = error instanceof Error ? error.message : String(error);
    if (message.includes('tiny.bin')) {
      return { code: 'weightsFailed', message };
    }
    return { code: 'extractFailed', message };
  }

  /**
   * 判断是否为结构化失败对象。
   * @param error 捕获值
   */
  private isFailure(error: unknown): error is ExtractFailure {
    if (typeof error !== 'object' || error === null) {
      return false;
    }
    const record = error as Record<string, unknown>;
    return typeof record['code'] === 'string' && typeof record['message'] === 'string';
  }
}
