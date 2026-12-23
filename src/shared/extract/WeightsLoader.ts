/**
 * 负责在本地加载 webxtract 浏览器包与 tiny.bin 权重。
 */
import { init } from '../../../vendor/webxtract/webxtract.browser.mjs';
import { RuntimeUrl } from '../chrome/RuntimeUrl';

/**
 * 权重加载器：保证 MV3 下只从扩展包内读取 tiny.bin。
 */
export class WeightsLoader {
  /** 运行时 URL 助手 */
  private readonly runtimeUrl: RuntimeUrl;
  /** 可选的权重地址覆盖，供单元测试注入 data URL */
  private readonly overrideUrl: string | undefined;
  /** 进行中的初始化 Promise，避免重复 fetch */
  private pending: Promise<void> | null;

  /**
   * @param runtimeUrl 运行时 URL 助手
   * @param overrideUrl 可选权重地址覆盖
   */
  public constructor(runtimeUrl: RuntimeUrl = new RuntimeUrl(), overrideUrl?: string) {
    this.runtimeUrl = runtimeUrl;
    this.overrideUrl = overrideUrl;
    this.pending = null;
  }

  /**
   * 加载并初始化权重；重复调用会复用同一次加载。
   */
  public async ensureReady(): Promise<void> {
    this.pending ??= this.loadOnce();
    await this.pending;
  }

  /**
   * 执行一次实际加载。
   */
  private async loadOnce(): Promise<void> {
    const weightsUrl = this.runtimeUrl.weightsUrl(this.overrideUrl);
    try {
      await init(weightsUrl);
    } catch (error: unknown) {
      this.pending = null;
      const detail = error instanceof Error ? error.message : String(error);
      throw new Error(`本地权重 tiny.bin 加载失败：${detail}`, { cause: error });
    }
  }
}
