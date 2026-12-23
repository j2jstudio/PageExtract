/**
 * 将浏览器语言标签归一到扩展支持的 9 种语言。
 */

/** 扩展支持的语言代码 */
export const SUPPORTED_LOCALES = ['en', 'de', 'fr', 'es', 'it', 'ja', 'ko', 'zh_CN', 'zh_TW'] as const;

/** 支持的语言代码联合类型 */
export type LocaleCode = (typeof SUPPORTED_LOCALES)[number];

/** 本地保存语言偏好的键名 */
export const LOCALE_STORAGE_KEY = 'pageextract.locale';

/**
 * 语言归一化器。
 */
export class LocaleResolver {
  /**
   * 判断字符串是否为支持的语言代码。
   * @param value 待检查值
   */
  public isSupported(value: string): value is LocaleCode {
    return (SUPPORTED_LOCALES as readonly string[]).includes(value);
  }

  /**
   * 将任意语言标签归一到支持列表；无法匹配时回退英文。
   * @param raw 浏览器或用户给出的语言标签
   */
  public normalize(raw: string | undefined): LocaleCode {
    if (raw === undefined) {
      return 'en';
    }
    const tag = raw.trim().replaceAll('_', '-').toLowerCase();
    if (tag === '') {
      return 'en';
    }
    if (tag === 'zh-tw' || tag === 'zh-hk' || tag === 'zh-mo' || tag === 'zh-hant' || tag.startsWith('zh-hant-')) {
      return 'zh_TW';
    }
    if (tag === 'zh' || tag === 'zh-cn' || tag === 'zh-sg' || tag === 'zh-hans' || tag.startsWith('zh-hans-') || tag.startsWith('zh-cn')) {
      return 'zh_CN';
    }
    const primary = tag.split('-')[0] ?? '';
    if (
      primary === 'de' ||
      primary === 'fr' ||
      primary === 'es' ||
      primary === 'it' ||
      primary === 'ja' ||
      primary === 'ko' ||
      primary === 'en'
    ) {
      return primary;
    }
    return 'en';
  }

  /**
   * 优先采用已保存语言，否则根据界面语言匹配。
   * @param saved 本地保存值
   * @param uiLanguage 浏览器界面语言
   */
  public resolve(saved: string | null, uiLanguage: string | undefined): LocaleCode {
    if (saved !== null && this.isSupported(saved)) {
      return saved;
    }
    return this.normalize(uiLanguage);
  }
}
