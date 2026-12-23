/**
 * 隐私政策页：英文与简体中文切换，并同步主题。
 */
(function () {
  /** 语言偏好键 */
  var LOCALE_KEY = 'pageextract.privacy.locale';
  /** 主题偏好键 */
  var THEME_KEY = 'pageextract.site.theme';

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
   * 显示指定语言区块。
   * @param {string} locale en 或 zh_CN
   */
  function applyLocale(locale) {
    var english = document.getElementById('privacy-en');
    var chinese = document.getElementById('privacy-zh');
    if (english) {
      english.hidden = locale !== 'en';
    }
    if (chinese) {
      chinese.hidden = locale !== 'zh_CN';
    }
    document.documentElement.lang = locale === 'zh_CN' ? 'zh-CN' : 'en';
    var select = document.getElementById('privacy-locale');
    if (select instanceof HTMLSelectElement) {
      select.value = locale;
    }
    writeStore(LOCALE_KEY, locale);
  }

  /**
   * 应用主题。
   * @param {string} theme light 或 dark
   */
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    writeStore(THEME_KEY, theme);
  }

  var select = document.getElementById('privacy-locale');
  if (select) {
    select.addEventListener('change', function (event) {
      var target = event.target;
      if (target instanceof HTMLSelectElement) {
        applyLocale(target.value === 'zh_CN' ? 'zh_CN' : 'en');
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

  var savedLocale = readStore(LOCALE_KEY);
  if (savedLocale !== 'zh_CN' && savedLocale !== 'en') {
    savedLocale = String(navigator.language || '').toLowerCase().indexOf('zh') === 0 ? 'zh_CN' : 'en';
  }
  applyTheme(readStore(THEME_KEY) === 'dark' ? 'dark' : 'light');
  applyLocale(savedLocale);
})();
