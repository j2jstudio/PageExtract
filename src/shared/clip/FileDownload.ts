/**
 * 在扩展页内触发本地文件下载，无需 downloads 权限。
 */
import type { ClipDocument } from '../types/clip';

/**
 * 浏览器本地下载助手。
 */
export class FileDownload {
  /**
   * 将剪藏文档保存为本地文件。
   * @param documentClip 剪藏文档
   */
  public save(documentClip: ClipDocument): void {
    const blob = new Blob([documentClip.content], { type: documentClip.mimeType });
    const objectUrl = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = objectUrl;
    anchor.download = documentClip.fileName;
    anchor.rel = 'noopener';
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(objectUrl);
  }
}
