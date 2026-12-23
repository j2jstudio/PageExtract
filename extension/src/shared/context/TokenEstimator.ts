/**
 * 粗略估算文本 token 数：CJK 字符按 1 token，其余按约 4 字符 1 token。
 */

/** CJK 统一汉字与常见扩展区 */
const CJK_PATTERN = /[\u3400-\u9FFF\uF900-\uFAFF\u3040-\u30FF\uAC00-\uD7AF]/u;

/**
 * Token 估算器。
 */
export class TokenEstimator {
  /**
   * 估算 token 数量。
   * @param text 输入文本
   */
  public estimate(text: string): number {
    let cjk = 0;
    let other = 0;
    for (const char of text) {
      if (CJK_PATTERN.test(char)) {
        cjk += 1;
      } else if (char.trim() !== '') {
        other += 1;
      }
    }
    return cjk + Math.ceil(other / 4);
  }

  /**
   * 统计字符数（含空白）。
   * @param text 输入文本
   */
  public charCount(text: string): number {
    return Array.from(text).length;
  }
}
