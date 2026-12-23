/**
 * ArticleExtractor 封装测试：真实加载浏览器包与 tiny.bin。
 */
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { ArticleExtractor } from '../../src/shared/extract/ArticleExtractor';
import { WeightsLoader } from '../../src/shared/extract/WeightsLoader';
import { RuntimeUrl } from '../../src/shared/chrome/RuntimeUrl';

/** 测试目录 */
const here = path.dirname(fileURLToPath(import.meta.url));

/**
 * 将本地 tiny.bin 转为 data URL，避免 Node fetch 不支持 file 协议。
 */
async function weightsDataUrl(): Promise<string> {
  const binPath = path.resolve(here, '../../vendor/webxtract/tiny.bin');
  const buf = await readFile(binPath);
  return `data:application/octet-stream;base64,${buf.toString('base64')}`;
}

/**
 * 读取 HTML 夹具。
 * @param name 文件名
 */
async function readFixture(name: string): Promise<string> {
  return readFile(path.resolve(here, '../fixtures', name), 'utf8');
}

describe('ArticleExtractor', () => {
  it('能从文章 HTML 抽出标题、作者、日期和正文', async () => {
    const loader = new WeightsLoader(new RuntimeUrl(), await weightsDataUrl());
    const extractor = new ArticleExtractor(loader);
    const html = await readFixture('sample-article.html');
    const result = await extractor.extractFromHtml(html, 'https://example.org/blog/batched-writes');

    expect(result.isArticle).toBe(true);
    expect(result.title).toBe('Why we batched our writes');
    expect(result.authors).toContain('Tae Kim');
    expect(result.publishedAt).toBe('2026-05-04');
    expect(result.bodyText).toContain('batched');
    expect(result.confidences.title).toBeGreaterThan(0.5);
    expect(result.modelVersion).toContain('webxtract');
  });

  it('空 HTML 会抛出中文错误', async () => {
    const extractor = new ArticleExtractor(new WeightsLoader(new RuntimeUrl(), await weightsDataUrl()));
    await expect(extractor.extractFromHtml('   ', 'https://example.org')).rejects.toThrow('页面 HTML 为空');
  });
});
