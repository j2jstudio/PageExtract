/**
 * 正文开头重复标题与日期的去重测试。
 */
import { describe, expect, it } from 'vitest';
import { BodyDeduper } from '../../src/shared/text/BodyDeduper';

describe('BodyDeduper', () => {
  const deduper = new BodyDeduper();

  it('去掉正文开头与标题、发布日期重复的行', () => {
    const body = [
      'Why we batched our writes',
      'May 4, 2026',
      'Our crawler used to write one row per request.',
    ].join('\n');
    expect(deduper.stripLeadingDuplicates(body, 'Why we batched our writes', '2026-05-04')).toBe(
      'Our crawler used to write one row per request.',
    );
  });

  it('保留正文中间出现的标题文字', () => {
    const body = 'Intro line.\nWhy we batched our writes\nMore text.';
    expect(deduper.stripLeadingDuplicates(body, 'Why we batched our writes', '2026-05-04')).toBe(body);
  });

  it('日期的 ISO 写法也会被去掉', () => {
    const body = '2026-05-04\nClean paragraph.';
    expect(deduper.stripLeadingDuplicates(body, 'Title', '2026-05-04')).toBe('Clean paragraph.');
  });
});
