/**
 * 官网主页：主题切换、九语言文案与本地偏好。
 */
(function () {
  /** 支持的语言 */
  var LOCALES = ['en', 'de', 'fr', 'es', 'it', 'ja', 'ko', 'zh_CN', 'zh_TW'];
  /** 语言偏好键 */
  var LOCALE_KEY = 'pageextract.site.locale';
  /** 主题偏好键 */
  var THEME_KEY = 'pageextract.site.theme';

  /**
   * 把浏览器语言归一到支持列表。
   * @param {string} raw 原始语言标签
   * @returns {string} 语言代码
   */
  function normalize(raw) {
    var tag = String(raw || '').trim().replace(/_/g, '-').toLowerCase();
    if (tag === 'zh-tw' || tag === 'zh-hk' || tag === 'zh-hant' || tag.indexOf('zh-hant-') === 0) {
      return 'zh_TW';
    }
    if (tag === 'zh' || tag === 'zh-cn' || tag === 'zh-hans' || tag.indexOf('zh-hans-') === 0) {
      return 'zh_CN';
    }
    var primary = tag.split('-')[0];
    if (LOCALES.indexOf(primary) !== -1) {
      return primary;
    }
    return 'en';
  }

  /**
   * 安全读取 localStorage。
   * @param {string} key 键名
   * @returns {string} 读到的值，失败时为空串
   */
  function readStore(key) {
    try {
      return localStorage.getItem(key) || '';
    } catch {
      return '';
    }
  }

  /**
   * 安全写入 localStorage。
   * @param {string} key 键名
   * @param {string} value 值
   */
  function writeStore(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // 忽略无法写入的环境
    }
  }

  /**
   * 读取已保存语言，否则跟随浏览器。
   * @returns {string} 语言代码
   */
  function initialLocale() {
    var saved = readStore(LOCALE_KEY);
    if (LOCALES.indexOf(saved) !== -1) {
      return saved;
    }
    return normalize(navigator.language);
  }

  /**
   * 应用一套文案到带 data-i18n 的节点。
   * @param {string} locale 语言代码
   */
  function applyLocale(locale) {
    var packs = window.PageExtractSiteMessages || {};
    var pack = packs[locale] || packs.en || {};
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var node of nodes) {
      var key = node.getAttribute('data-i18n');
      if (key && typeof pack[key] === 'string') {
        node.textContent = pack[key];
      }
    }
    document.documentElement.lang = locale === 'zh_CN' ? 'zh-CN' : locale === 'zh_TW' ? 'zh-TW' : locale;
    var select = document.getElementById('locale-select');
    if (select instanceof HTMLSelectElement) {
      select.value = locale;
    }
    writeStore(LOCALE_KEY, locale);
  }

  /**
   * 应用浅色或深色主题。
   * @param {string} theme light 或 dark
   */
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    writeStore(THEME_KEY, theme);
  }

  var localeSelect = document.getElementById('locale-select');
  if (localeSelect) {
    localeSelect.addEventListener('change', function (event) {
      var target = event.target;
      if (target instanceof HTMLSelectElement) {
        applyLocale(target.value);
      }
    });
  }

  var themeButton = document.getElementById('theme-toggle');
  if (themeButton) {
    themeButton.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  applyTheme(readStore(THEME_KEY) === 'dark' ? 'dark' : 'light');
  applyLocale(initialLocale());
})();
