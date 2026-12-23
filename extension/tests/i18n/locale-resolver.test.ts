/**
 * 语言归一化与回退测试。
 */
import { describe, expect, it } from 'vitest';
import { LocaleResolver } from '../../src/shared/i18n/LocaleResolver';

describe('LocaleResolver', () => {
  const resolver = new LocaleResolver();

  it('把浏览器语言标签归一到 9 种支持语言', () => {
    expect(resolver.normalize('en-US')).toBe('en');
    expect(resolver.normalize('de-DE')).toBe('de');
    expect(resolver.normalize('fr-FR')).toBe('fr');
    expect(resolver.normalize('es-ES')).toBe('es');
    expect(resolver.normalize('es-MX')).toBe('es');
    expect(resolver.normalize('it-IT')).toBe('it');
    expect(resolver.normalize('ja-JP')).toBe('ja');
    expect(resolver.normalize('ko-KR')).toBe('ko');
    expect(resolver.normalize('zh-CN')).toBe('zh_CN');
    expect(resolver.normalize('zh-Hans')).toBe('zh_CN');
    expect(resolver.normalize('zh-TW')).toBe('zh_TW');
    expect(resolver.normalize('zh-HK')).toBe('zh_TW');
    expect(resolver.normalize('zh-Hant')).toBe('zh_TW');
  });

  it('无法匹配时回退到英文', () => {
    expect(resolver.normalize('pt-BR')).toBe('en');
    expect(resolver.normalize('')).toBe('en');
    expect(resolver.normalize(undefined)).toBe('en');
  });

  it('优先使用已保存的语言，否则使用界面语言', () => {
    expect(resolver.resolve('ja', 'de-DE')).toBe('ja');
    expect(resolver.resolve(null, 'zh-TW')).toBe('zh_TW');
    expect(resolver.resolve('nope', 'fr')).toBe('fr');
    expect(resolver.resolve('es', 'it-IT')).toBe('es');
    expect(resolver.resolve(null, 'it-CH')).toBe('it');
  });
});
