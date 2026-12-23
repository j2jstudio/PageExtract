/**
 * 剪藏导出器测试。
 */
import { describe, expect, it } from 'vitest';
import { ClipExporter } from '../../src/shared/clip/ClipExporter';
import type { ClipInput } from '../../src/shared/types/clip';

/** 固定剪藏输入 */
const input: ClipInput = {
  title: 'Why we batched our writes',
  authors: ['Tae Kim'],
  publishedAt: '2026-05-04',
  sourceUrl: 'https://example.org/blog/batched-writes',
  bodyText: 'Our crawler used to write one row per request.',
};

describe('ClipExporter', () => {
  const exporter = new ClipExporter();

  it('Markdown 剪藏包含标题、作者、日期、链接与正文', () => {
    const doc = exporter.export(input, 'md');
    expect(doc.fileName.endsWith('.md')).toBe(true);
    expect(doc.content).toContain('# Why we batched our writes');
    expect(doc.content).toContain('Author: Tae Kim');
    expect(doc.content).toContain('Published: 2026-05-04');
    expect(doc.content).toContain('Source: https://example.org/blog/batched-writes');
    expect(doc.content).toContain('Our crawler used to write one row per request.');
  });

  it('纯文本剪藏使用 txt 扩展名', () => {
    const doc = exporter.export(input, 'txt');
    expect(doc.fileName.endsWith('.txt')).toBe(true);
    expect(doc.mimeType).toContain('text/plain');
    expect(doc.content.startsWith('Why we batched our writes')).toBe(true);
  });

  it('非法文件名字符会被替换', () => {
    expect(exporter.safeFileStem('a/b:c*?"<>|')).toBe('a-b-c');
    expect(exporter.safeFileStem('   ')).toBe('clip');
  });
});
