/**
 * 降级策略与文章组装测试。
 */
import { describe, expect, it } from 'vitest';
import { ArticleAssembler } from '../../src/shared/extract/ArticleAssembler';
import { FallbackPolicy } from '../../src/shared/extract/FallbackPolicy';
import type { NormalizedExtraction, PageSnapshot } from '../../src/shared/types/extraction';

/** 构造最小快照 */
function snapshot(partial: Partial<PageSnapshot> = {}): PageSnapshot {
  return {
    url: 'https://example.org/post',
    documentTitle: '文档标题',
    html: '<html><body>hello</body></html>',
    rawText: '原始可见文本',
    siteName: '',
    ...partial,
  };
}

/** 构造最小抽取结果 */
function extraction(partial: Partial<NormalizedExtraction> = {}): NormalizedExtraction {
  return {
    modelVersion: 'webxtract-test',
    isArticle: true,
    title: '抽出标题',
    authors: ['Ada Lovelace'],
    publishedAt: '2024-02-03',
    bodyText: '干净正文',
    confidences: {
      isArticle: 0.9,
      title: 0.9,
      byline: 0.8,
      authorPresence: 0.8,
      publishedAt: 0.7,
      body: 0.85,
    },
    ...partial,
  };
}

describe('FallbackPolicy', () => {
  it('非文章页会给出提示代码', () => {
    const policy = new FallbackPolicy();
    const decision = policy.decide(extraction({ isArticle: false }), snapshot());
    expect(decision.notices).toContain('notArticle');
  });

  it('正文缺失时回退到原始文本', () => {
    const policy = new FallbackPolicy();
    const decision = policy.decide(extraction({ bodyText: null }), snapshot());
    expect(decision.usedRawFallback).toBe(true);
    expect(decision.bodyText).toBe('原始可见文本');
  });

  it('用户补全会覆盖缺失字段', () => {
    const policy = new FallbackPolicy();
    const decision = policy.decide(
      extraction({ authors: [], publishedAt: null }),
      snapshot(),
      { authors: ['手动作者'], publishedAt: '2020-01-01' },
    );
    expect(decision.authors).toEqual(['手动作者']);
    expect(decision.publishedAt).toBe('2020-01-01');
    expect(decision.missingFields).not.toContain('authors');
  });
});

describe('ArticleAssembler', () => {
  it('组装后的记录保留来源 URL 与置信度', () => {
    const assembler = new ArticleAssembler();
    const record = assembler.assemble(snapshot(), extraction());
    expect(record.sourceUrl).toBe('https://example.org/post');
    expect(record.siteName).toBe('example.org');
    expect(record.title).toBe('抽出标题');
    expect(record.confidences.body).toBe(0.85);
    expect(record.usedRawFallback).toBe(false);
  });
});
