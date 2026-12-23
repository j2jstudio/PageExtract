/**
 * 解析引用中使用的站点名：优先 og:site_name，否则清理域名。
 */

/**
 * 站点名解析器。
 */
export class SiteName {
  /**
   * 从页面 HTML 与 URL 得到展示用站点名。
   * @param html 渲染后的 HTML
   * @param sourceUrl 页面地址
   */
  public resolve(html: string, sourceUrl: string): string {
    const fromMeta = this.fromOpenGraph(html);
    if (fromMeta !== '') {
      return fromMeta;
    }
    return this.fromUrl(sourceUrl);
  }

  /**
   * 读取 og:site_name。
   * @param html 页面 HTML
   */
  public fromOpenGraph(html: string): string {
    const patterns = [
      /<meta\b[^>]*\bproperty\s*=\s*["']og:site_name["'][^>]*\bcontent\s*=\s*["']([^"']+)["'][^>]*>/i,
      /<meta\b[^>]*\bcontent\s*=\s*["']([^"']+)["'][^>]*\bproperty\s*=\s*["']og:site_name["'][^>]*>/i,
    ];
    for (const pattern of patterns) {
      const match = pattern.exec(html);
      const value = match?.[1]?.trim() ?? '';
      if (value !== '') {
        return value;
      }
    }
    return '';
  }

  /**
   * 从 URL 得到清理后的站点名。
   * @param sourceUrl 页面地址
   */
  public fromUrl(sourceUrl: string): string {
    try {
      const host = new URL(sourceUrl).hostname.replace(/^www\./i, '');
      if (host === '' || host === 'localhost' || this.isIpAddress(host)) {
        return 'Local page';
      }
      return host;
    } catch {
      return 'Web';
    }
  }

  /**
   * 判断主机名是否为 IP。
   * @param host 主机名
   */
  private isIpAddress(host: string): boolean {
    return /^\d{1,3}(?:\.\d{1,3}){3}$/.test(host) || host.includes(':');
  }
}
