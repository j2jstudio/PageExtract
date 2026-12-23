/**
 * 扩展界面的语言状态：在 9 种语言间检测、切换、持久化与词条插值。
 */
import { MessageCatalog, type MessageKey } from './MessageCatalog';
import { LOCALE_STORAGE_KEY, LocaleResolver, type LocaleCode } from './LocaleResolver';

/** 词条插值变量 */
export type MessageVars = Record<string, string | number>;

/**
 * 国际化服务。
 */
export class I18nService {
  /** 词条目录 */
  private readonly catalog: MessageCatalog;
  /** 语言归一化器 */
  private readonly resolver: LocaleResolver;
  /** 当前语言 */
  private locale: LocaleCode;

  /**
   * @param catalog 词条目录
   * @param resolver 语言归一化器
   */
  public constructor(catalog: MessageCatalog = new MessageCatalog(), resolver: LocaleResolver = new LocaleResolver()) {
    this.catalog = catalog;
    this.resolver = resolver;
    this.locale = 'en';
  }

  /**
   * 读取当前语言。
   */
  public current(): LocaleCode {
    return this.locale;
  }

  /**
   * 根据本地保存值和浏览器界面语言初始化。
   */
  public bootstrap(): LocaleCode {
    this.locale = this.resolver.resolve(this.readSaved(), this.detectUiLanguage());
    return this.locale;
  }

  /**
   * 切换语言并写入 localStorage。
   * @param locale 目标语言
   */
  public setLocale(locale: LocaleCode): void {
    this.locale = locale;
    this.writeSaved(locale);
  }

  /**
   * 读取并插值一条词条。
   * @param key 词条键
   * @param vars 插值变量
   */
  public t(key: MessageKey, vars: MessageVars = {}): string {
    let text = this.catalog.text(this.locale, key);
    for (const [name, value] of Object.entries(vars)) {
      text = text.replaceAll(`{${name}}`, String(value));
    }
    return text;
  }

  /**
   * 读取浏览器界面语言。
   */
  private detectUiLanguage(): string | undefined {
    const chromeApi = globalThis.chrome as { i18n?: { getUILanguage?: () => string } } | undefined;
    const fromChrome = chromeApi?.i18n?.getUILanguage?.();
    if (typeof fromChrome === 'string' && fromChrome.trim() !== '') {
      return fromChrome;
    }
    if (typeof navigator !== 'undefined' && navigator.language.trim() !== '') {
      return navigator.language;
    }
    return undefined;
  }

  /**
   * 读取已保存语言。
   */
  private readSaved(): string | null {
    try {
      return globalThis.localStorage.getItem(LOCALE_STORAGE_KEY);
    } catch {
      return null;
    }
  }

  /**
   * 保存语言偏好。
   * @param locale 语言代码
   */
  private writeSaved(locale: LocaleCode): void {
    try {
      globalThis.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // 隐私模式或测试环境可能禁用 localStorage，忽略即可
    }
  }
}
