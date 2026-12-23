/**
 * 引用站点名解析测试。
 */
import { describe, expect, it } from 'vitest';
import { SiteName } from '../../src/shared/text/SiteName';

describe('SiteName', () => {
  const siteName = new SiteName();

  it('优先使用 og:site_name', () => {
    const html = '<html><head><meta property="og:site_name" content="Example Notes"></head></html>';
    expect(siteName.resolve(html, 'https://www.example.org/post')).toBe('Example Notes');
  });

  it('没有站点元数据时使用清理后的域名', () => {
    expect(siteName.resolve('<html></html>', 'https://www.example.org/post')).toBe('example.org');
  });

  it('本地地址在缺少站点名时给出可读回退', () => {
    expect(siteName.resolve('<html></html>', 'http://127.0.0.1:8765/sample-article.html')).toBe('Local page');
  });
});
