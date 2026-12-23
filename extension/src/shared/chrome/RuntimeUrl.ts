/**
 * 解析扩展内本地资源地址，确保权重文件不走远程网络。
 */

/**
 * 扩展运行时 URL 助手。
 */
export class RuntimeUrl {
  /**
   * 返回 tiny.bin 的本地地址。
   * 扩展环境使用 chrome.runtime.getURL；测试环境可注入自定义地址。
   * @param overrideUrl 测试或特殊场景下的覆盖地址
   */
  public weightsUrl(overrideUrl?: string): string {
    if (overrideUrl !== undefined && overrideUrl !== '') {
      return overrideUrl;
    }
    return this.extensionUrl('tiny.bin', '无法解析本地权重地址：当前环境没有 chrome.runtime.getURL。');
  }

  /**
   * 返回阅读页的扩展内地址。
   */
  public readerPageUrl(): string {
    return this.extensionUrl('reader.html', '无法解析阅读页地址：当前环境没有 chrome.runtime.getURL。');
  }

  /**
   * 读取扩展内资源地址。测试环境可能没有 chrome 全局对象。
   * @param relativePath 扩展内相对路径
   * @param errorMessage 失败时的中文说明
   */
  private extensionUrl(relativePath: string, errorMessage: string): string {
    const chromeApi = (globalThis as { chrome?: typeof chrome }).chrome;
    if (chromeApi !== undefined && typeof chromeApi.runtime.getURL === 'function') {
      return chromeApi.runtime.getURL(relativePath);
    }
    throw new Error(errorMessage);
  }
}
