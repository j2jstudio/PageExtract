/**
 * Vue 组合式国际化入口：共享语言状态并在切换后触发重渲染。
 */
import { ref, type Ref } from 'vue';
import { I18nService, type MessageVars } from './I18nService';
import type { LocaleCode } from './LocaleResolver';
import type { MessageKey } from './MessageCatalog';

/** 全局国际化服务 */
const service = new I18nService();
/** 当前语言的响应式副本 */
const locale = ref<LocaleCode>(service.bootstrap());

/**
 * 把语言代码写成 HTML lang 属性。
 * @param code 语言代码
 */
function htmlLang(code: LocaleCode): string {
  if (code === 'zh_CN') {
    return 'zh-CN';
  }
  if (code === 'zh_TW') {
    return 'zh-TW';
  }
  return code;
}

if (typeof document !== 'undefined') {
  document.documentElement.lang = htmlLang(locale.value);
}

/**
 * 读取共享国际化状态。
 */
export function useI18n(): {
  locale: Ref<LocaleCode>;
  t: (key: MessageKey, vars?: MessageVars) => string;
  setLocale: (next: LocaleCode) => void;
} {
  /**
   * 翻译词条。读取 locale 以便语言切换后重新计算。
   * @param key 词条键
   * @param vars 插值变量
   */
  function t(key: MessageKey, vars: MessageVars = {}): string {
    const active = locale.value;
    return active === service.current() ? service.t(key, vars) : service.t(key, vars);
  }

  /**
   * 切换语言并同步页面 lang。
   * @param next 目标语言
   */
  function setLocale(next: LocaleCode): void {
    service.setLocale(next);
    locale.value = next;
    if (typeof document !== 'undefined') {
      document.documentElement.lang = htmlLang(next);
    }
  }

  return { locale, t, setLocale };
}
