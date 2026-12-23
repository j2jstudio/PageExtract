/**
 * 去掉抽取正文开头与标题或发布日期重复的行。
 */

/**
 * 正文去重器。
 */
export class BodyDeduper {
  /**
   * 删除正文开头连续出现的标题行或日期行。
   * @param bodyText 原始正文
   * @param title 文章标题
   * @param publishedAt 发布日期，通常为 YYYY-MM-DD
   */
  public stripLeadingDuplicates(bodyText: string, title: string, publishedAt: string): string {
    const lines = bodyText.replaceAll('\r\n', '\n').split('\n');
    let index = 0;
    while (index < lines.length) {
      const line = lines[index]?.trim() ?? '';
      if (line === '') {
        index += 1;
        continue;
      }
      if (this.matchesTitle(line, title) || this.matchesDate(line, publishedAt)) {
        index += 1;
        continue;
      }
      break;
    }
    const rest = lines.slice(index).join('\n').trim();
    return rest === '' ? bodyText.trim() : rest;
  }

  /**
   * 判断一行是否与标题相同。
   * @param line 正文行
   * @param title 标题
   */
  private matchesTitle(line: string, title: string): boolean {
    const expected = title.trim();
    return expected !== '' && line.toLowerCase() === expected.toLowerCase();
  }

  /**
   * 判断一行是否为同一发布日期的常见写法。
   * @param line 正文行
   * @param publishedAt 发布日期
   */
  private matchesDate(line: string, publishedAt: string): boolean {
    const iso = publishedAt.trim();
    if (iso === '') {
      return false;
    }
    const variants = this.dateVariants(iso);
    const normalized = line.replaceAll(',', '').replace(/\s+/g, ' ').trim().toLowerCase();
    return variants.has(normalized);
  }

  /**
   * 生成同一天的常见英文与 ISO 写法。
   * @param isoDate YYYY-MM-DD
   */
  private dateVariants(isoDate: string): Set<string> {
    const variants = new Set<string>([isoDate.toLowerCase(), isoDate.replaceAll('-', '/'), isoDate.replaceAll('-', '.')]);
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
    if (match === null) {
      return variants;
    }
    const year = match[1] ?? '';
    const month = Number(match[2]);
    const day = Number(match[3]);
    const monthName = this.monthName(month);
    if (monthName === '') {
      return variants;
    }
    variants.add(`${monthName} ${String(day)}, ${year}`.replaceAll(',', '').toLowerCase());
    variants.add(`${monthName} ${String(day)} ${year}`.toLowerCase());
    variants.add(`${String(day)} ${monthName} ${year}`.toLowerCase());
    return variants;
  }

  /**
   * 返回英文月份名。
   * @param month 1-12
   */
  private monthName(month: number): string {
    const names = [
      '',
      'january',
      'february',
      'march',
      'april',
      'may',
      'june',
      'july',
      'august',
      'september',
      'october',
      'november',
      'december',
    ];
    return names[month] ?? '';
  }
}
