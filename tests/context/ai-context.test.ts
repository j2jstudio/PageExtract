/**
 * AI 上下文格式化与 token 估算测试。
 */
import { describe, expect, it } from 'vitest';
import { AiContextFormatter } from '../../src/shared/context/AiContextFormatter';
import { TokenEstimator } from '../../src/shared/context/TokenEstimator';
import type { ArticleRecord } from '../../src/shared/types/article';

/** 最小文章记录 */
const article: ArticleRecord = {
  sourceUrl: 'https://example.org/blog/batched-writes',
  siteName: 'example.org',
  capturedAt: '2026-12-23T00:00:00.000Z',
  isArticle: true,
  title: 'Why we batched our writes',
  authors: ['Tae Kim'],
  publishedAt: '2026-05-04',
  bodyText: 'Our crawler used to write one row per request.',
  rawText: 'raw',
  confidences: {
    isArticle: 0.9,
    title: 0.9,
    byline: 0.9,
    authorPresence: 0.9,
    publishedAt: 0.9,
    body: 0.9,
  },
  missingFields: [],
  notices: [],
  usedRawFallback: false,
};

describe('AiContextFormatter', () => {
  it('输出包含标题、作者、日期、来源与正文的结构化上下文', () => {
    const formatter = new AiContextFormatter();
    const result = formatter.format(article);
    expect(result.text).toContain('Title: Why we batched our writes');
    expect(result.text).toContain('Author: Tae Kim');
    expect(result.text).toContain('Published: 2026-05-04');
    expect(result.text).toContain('Source: https://example.org/blog/batched-writes');
    expect(result.text).toContain('Our crawler used to write one row per request.');
    expect(result.charCount).toBeGreaterThan(20);
    expect(result.tokenEstimate).toBeGreaterThan(5);
  });
});

describe('TokenEstimator', () => {
  it('中文按字估算，英文按约 4 字符 1 token', () => {
    const estimator = new TokenEstimator();
    expect(estimator.estimate('汉字')).toBe(2);
    expect(estimator.estimate('abcd')).toBe(1);
    expect(estimator.charCount('汉字ab')).toBe(4);
  });
});
