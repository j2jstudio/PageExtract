/**
 * 受限 URL 与标签页采集失败路径测试。
 */
import { describe, expect, it, vi } from 'vitest';
import { RestrictedUrl } from '../../src/shared/chrome/RestrictedUrl';
import { TabCapture } from '../../src/shared/extract/TabCapture';

describe('RestrictedUrl', () => {
  const restricted = new RestrictedUrl();

  it('chrome 内部页与空地址视为受限', () => {
    expect(restricted.isRestricted('chrome://extensions')).toBe(true);
    expect(restricted.isRestricted('chrome://settings')).toBe(true);
    expect(restricted.isRestricted(undefined)).toBe(true);
    expect(restricted.isRestricted('https://example.org/article')).toBe(false);
  });

  it('说明返回受限页面地址', () => {
    expect(restricted.explain('chrome://extensions')).toBe('chrome://extensions');
  });
});

describe('TabCapture', () => {
  it('受限页不会调用 scripting', async () => {
    const query = vi.fn().mockResolvedValue([{ id: 1, url: 'chrome://extensions' }]);
    const executeScript = vi.fn();
    vi.stubGlobal('chrome', {
      tabs: { query },
      scripting: { executeScript },
    });
    const capture = new TabCapture();
    await expect(capture.captureActiveTab()).rejects.toMatchObject({ code: 'restricted' });
    expect(executeScript).not.toHaveBeenCalled();
    vi.unstubAllGlobals();
  });
});
