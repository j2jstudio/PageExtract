/**
 * 剪贴板复制助手。
 */

/**
 * 将文本写入系统剪贴板。
 */
export class ClipboardCopy {
  /**
   * 复制纯文本。
   * @param text 待复制内容
   */
  public async copy(text: string): Promise<void> {
    if (text.trim() === '') {
      throw new Error('没有可复制的内容。');
    }
    await navigator.clipboard.writeText(text);
  }
}
