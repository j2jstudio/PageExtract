/**
 * 在用户点击扩展后，读取当前激活标签页渲染完成的 DOM。
 */
import { ExtractError, type ExtractFailure, type PageSnapshot } from '../types/extraction';
import { RestrictedUrl } from '../chrome/RestrictedUrl';

/** executeScript 注入函数的返回结构 */
interface InjectedSnapshot {
  /** 页面 URL */
  url: string;
  /** 文档标题 */
  documentTitle: string;
  /** 完整 HTML */
  html: string;
  /** 可见纯文本 */
  rawText: string;
  /** 站点名 */
  siteName: string;
}

/**
 * 当前标签页采集器。仅使用 activeTab + scripting。
 */
export class TabCapture {
  /** 受限地址判定器 */
  private readonly restrictedUrl: RestrictedUrl;

  /**
   * @param restrictedUrl 可注入的受限地址判定器
   */
  public constructor(restrictedUrl: RestrictedUrl = new RestrictedUrl()) {
    this.restrictedUrl = restrictedUrl;
  }

  /**
   * 采集当前激活标签页快照。
   */
  public async captureActiveTab(): Promise<PageSnapshot> {
    const tab = await this.queryActiveTab();
    if (tab === null) {
      throw this.fail('noTab', '');
    }
    if (this.restrictedUrl.isRestricted(tab.url)) {
      throw this.fail('restricted', tab.url ?? '');
    }
    if (tab.id === undefined) {
      throw this.fail('noTab', 'missing-id');
    }
    return this.injectAndRead(tab.id);
  }

  /**
   * 查询当前窗口的激活标签页。
   */
  private async queryActiveTab(): Promise<chrome.tabs.Tab | null> {
    const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
    return tabs[0] ?? null;
  }

  /**
   * 向目标标签页注入只读采集函数。
   * @param tabId 标签页 ID
   */
  private async injectAndRead(tabId: number): Promise<PageSnapshot> {
    try {
      const results = await chrome.scripting.executeScript({
        target: { tabId },
        func: collectRenderedSnapshot,
      });
      const first = results[0];
      const payload = first?.result;
      if (!this.isSnapshot(payload)) {
        throw this.fail('injectFailed', '');
      }
      if (payload.html.trim() === '') {
        throw this.fail('emptyHtml', '');
      }
      return payload;
    } catch (error: unknown) {
      if (this.isFailure(error)) {
        throw error;
      }
      const detail = error instanceof Error ? error.message : String(error);
      throw this.fail('injectFailed', detail);
    }
  }

  /**
   * 校验注入结果结构。
   * @param value 未知返回值
   */
  private isSnapshot(value: unknown): value is InjectedSnapshot {
    if (typeof value !== 'object' || value === null) {
      return false;
    }
    const record = value as Record<string, unknown>;
    return (
      typeof record['url'] === 'string' &&
      typeof record['documentTitle'] === 'string' &&
      typeof record['html'] === 'string' &&
      typeof record['rawText'] === 'string' &&
      typeof record['siteName'] === 'string'
    );
  }

  /**
   * 判断是否为本类抛出的失败对象。
   * @param error 捕获值
   */
  private isFailure(error: unknown): error is ExtractFailure {
    if (typeof error !== 'object' || error === null) {
      return false;
    }
    const record = error as Record<string, unknown>;
    return typeof record['code'] === 'string' && typeof record['message'] === 'string';
  }

  /**
   * 构造结构化失败对象。
   * @param code 失败代码
   * @param message 中文说明
   */
  private fail(code: ExtractFailure['code'], message: string): ExtractError {
    return new ExtractError(code, message);
  }
}

/**
 * 注入到页面中执行的采集函数。必须保持自包含，不能引用外部闭包。
 */
function collectRenderedSnapshot(): InjectedSnapshot {
  const rawText = document.body.innerText;
  const meta = document.querySelector('meta[property="og:site_name"]');
  const siteName = meta?.getAttribute('content')?.trim() ?? '';
  return {
    url: location.href,
    documentTitle: document.title,
    html: document.documentElement.outerHTML,
    rawText,
    siteName,
  };
}
