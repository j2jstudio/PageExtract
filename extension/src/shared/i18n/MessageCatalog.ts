/**
 * 汇总 9 种语言词条，并提供按语言读取的入口。
 */
import { deMessages } from './western/de';
import { enMessages } from './western/en';
import { esMessages } from './western/es';
import { frMessages } from './western/fr';
import { itMessages } from './western/it';
import { jaMessages } from './cjk/ja';
import { koMessages } from './cjk/ko';
import { zhCNMessages } from './cjk/zhCN';
import { zhTWMessages } from './cjk/zhTW';
import type { LocaleCode } from './LocaleResolver';

/** 词条键名，以英文词典为准 */
export type MessageKey = keyof typeof enMessages;

/** 完整语言包 */
export type Messages = Record<MessageKey, string>;

/** 全部语言包 */
const CATALOG: Record<LocaleCode, Messages> = {
  en: enMessages,
  de: deMessages,
  fr: frMessages,
  es: esMessages,
  it: itMessages,
  ja: jaMessages,
  ko: koMessages,
  zh_CN: zhCNMessages,
  zh_TW: zhTWMessages,
};

/**
 * 语言词条目录。
 */
export class MessageCatalog {
  /**
   * 返回指定语言的全部词条键，按字母序排列。
   * @param locale 语言代码
   */
  public keysOf(locale: LocaleCode): MessageKey[] {
    return (Object.keys(CATALOG[locale]) as MessageKey[]).sort();
  }

  /**
   * 读取一条词条；缺失时回退英文。
   * @param locale 语言代码
   * @param key 词条键
   */
  public text(locale: LocaleCode, key: MessageKey): string {
    const pack = CATALOG[locale];
    const value = pack[key];
    if (value.trim() !== '') {
      return value;
    }
    return CATALOG.en[key];
  }
}
