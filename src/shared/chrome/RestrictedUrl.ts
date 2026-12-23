/**
 * 判断当前标签页 URL 是否允许注入脚本。
 */

/** 受保护协议：扩展无法读取这些页面的渲染 DOM */
const RESTRICTED_PROTOCOLS = new Set([
  'chrome:',
  'chrome-extension:',
  'edge:',
  'about:',
  'devtools:',
  'view-source:',
  'chrome-search:',
  'chrome-untrusted:',
]);

/**
 * 受限 URL 判定器。
 */
export class RestrictedUrl {
  /**
   * 判断给定地址是否禁止脚本注入。
   * @param url 标签页 URL；缺失时视为受限
   */
  public isRestricted(url: string | undefined): boolean {
    if (url === undefined || url.trim() === '') {
      return true;
    }
    try {
      const parsed = new URL(url);
      if (RESTRICTED_PROTOCOLS.has(parsed.protocol)) {
        return true;
      }
      // Chrome 网上应用店页面同样禁止注入
      if (parsed.hostname === 'chrome.google.com' && parsed.pathname.startsWith('/webstore')) {
        return true;
      }
      if (parsed.hostname === 'chromewebstore.google.com') {
        return true;
      }
      return false;
    } catch {
      return true;
    }
  }

  /**
   * 返回受限页面地址，供界面按当前语言组织说明。
   * @param url 当前地址
   */
  public explain(url: string | undefined): string {
    return url === undefined || url.trim() === '' ? 'unknown' : url;
  }
}
