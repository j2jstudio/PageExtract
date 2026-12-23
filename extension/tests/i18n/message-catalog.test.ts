/**
 * 九种语言词条完整度测试。
 */
import { describe, expect, it } from 'vitest';
import { MessageCatalog } from '../../src/shared/i18n/MessageCatalog';
import { SUPPORTED_LOCALES } from '../../src/shared/i18n/LocaleResolver';

describe('MessageCatalog', () => {
  const catalog = new MessageCatalog();

  it('九种语言都包含与英文相同的全部词条', () => {
    const englishKeys = catalog.keysOf('en');
    expect(SUPPORTED_LOCALES).toHaveLength(9);
    expect(englishKeys.length).toBeGreaterThan(40);
    for (const locale of SUPPORTED_LOCALES) {
      expect(catalog.keysOf(locale)).toEqual(englishKeys);
      for (const key of englishKeys) {
        expect(catalog.text(locale, key).trim()).not.toBe('');
      }
    }
  });

  it('默认英文品牌名与中文品牌名符合约定', () => {
    expect(catalog.text('en', 'appName')).toBe('PageExtract');
    expect(catalog.text('zh_CN', 'appName')).toBe('页萃 · PageExtract');
    expect(catalog.text('zh_TW', 'appName')).toBe('頁萃 · PageExtract');
  });
});
