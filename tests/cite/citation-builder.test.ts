/**
 * 引用生成器测试。
 */
import { describe, expect, it } from 'vitest';
import { CitationBuilder } from '../../src/shared/cite/CitationBuilder';
import type { CitationInput } from '../../src/shared/types/citation';

/** 固定引用输入 */
const input: CitationInput = {
  title: 'Why we batched our writes',
  authors: ['Tae Kim'],
  publishedAt: '2026-05-04',
  sourceUrl: 'https://example.org/blog/batched-writes',
  siteName: 'example.org',
  accessedAt: '2026-12-23',
};

describe('CitationBuilder', () => {
  const builder = new CitationBuilder();

  it('生成 APA 引用', () => {
    const result = builder.build(input, 'apa');
    expect(result.style).toBe('apa');
    expect(result.text).toContain('Kim, T.');
    expect(result.text).toContain('(2026, May 4)');
    expect(result.text).toContain('Why we batched our writes');
    expect(result.text).toContain('https://example.org/blog/batched-writes');
    expect(result.text).toContain('example.org');
  });

  it('本地地址缺少站点名时使用可读回退', () => {
    const local: CitationInput = {
      ...input,
      sourceUrl: 'http://127.0.0.1:8765/sample-article.html',
      siteName: '',
    };
    expect(builder.build(local, 'apa').text).toContain('Local page');
  });

  it('生成 MLA 引用', () => {
    const result = builder.build(input, 'mla');
    expect(result.text).toContain('Kim, Tae');
    expect(result.text).toContain('"Why we batched our writes."');
    expect(result.text).toContain('4 May 2026');
    expect(result.text).toContain('Accessed 23 Dec. 2026');
  });

  it('生成 BibTeX 引用', () => {
    const result = builder.build(input, 'bibtex');
    expect(result.text).toContain('@misc{');
    expect(result.text).toContain('author = {Tae Kim}');
    expect(result.text).toContain('year = {2026}');
    expect(result.text).toContain('url = {https://example.org/blog/batched-writes}');
  });

  it('缺作者与日期时仍能输出可读引用', () => {
    const sparse: CitationInput = {
      ...input,
      authors: [],
      publishedAt: '',
      title: '',
    };
    expect(builder.build(sparse, 'apa').text).toContain('(n.d.)');
    expect(builder.build(sparse, 'mla').text).toContain('Untitled');
    expect(builder.build(sparse, 'bibtex').text).toContain('year = {n.d.}');
  });
});
