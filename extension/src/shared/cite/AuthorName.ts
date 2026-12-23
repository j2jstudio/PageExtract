/**
 * 作者姓名拆分与各引用格式的署名写法。
 */

/** 拆分后的作者姓名 */
export interface SplitAuthor {
  /** 原始完整姓名 */
  full: string;
  /** 名；无法拆分时为空串 */
  given: string;
  /** 姓；无法拆分时回退为完整姓名 */
  family: string;
}

/**
 * 作者姓名格式化器。
 */
export class AuthorName {
  /**
   * 按空白拆分姓名：最后一个词视为姓。
   * @param full 完整姓名
   */
  public split(full: string): SplitAuthor {
    const trimmed = full.trim().replace(/\s+/g, ' ');
    if (trimmed === '') {
      return { full: '', given: '', family: '' };
    }
    const parts = trimmed.split(' ');
    if (parts.length === 1) {
      return { full: trimmed, given: '', family: trimmed };
    }
    const family = parts[parts.length - 1] ?? trimmed;
    const given = parts.slice(0, -1).join(' ');
    return { full: trimmed, given, family };
  }

  /**
   * APA 作者列表：Family, G.
   * @param authors 作者数组
   */
  public toApa(authors: string[]): string {
    const formatted = authors
      .map((name) => this.split(name))
      .filter((item) => item.full !== '')
      .map((item) => this.apaOne(item));
    return this.joinApa(formatted);
  }

  /**
   * MLA 作者列表：第一作者 Family, Given，其余 Given Family。
   * @param authors 作者数组
   */
  public toMla(authors: string[]): string {
    const items = authors.map((name) => this.split(name)).filter((item) => item.full !== '');
    if (items.length === 0) {
      return '';
    }
    const first = items[0];
    if (first === undefined) {
      return '';
    }
    const head = first.given === '' ? first.family : `${first.family}, ${first.given}`;
    if (items.length === 1) {
      return head;
    }
    const rest = items.slice(1).map((item) => item.full);
    if (rest.length === 1) {
      return `${head}, and ${rest[0] ?? ''}`;
    }
    return `${head}, et al.`;
  }

  /**
   * BibTeX 作者：用 and 连接完整姓名。
   * @param authors 作者数组
   */
  public toBibtex(authors: string[]): string {
    return authors
      .map((name) => name.trim())
      .filter((name) => name !== '')
      .join(' and ');
  }

  /**
   * 单个 APA 作者。
   * @param item 拆分结果
   */
  private apaOne(item: SplitAuthor): string {
    if (item.given === '') {
      return item.family;
    }
    const initials = item.given
      .split(' ')
      .map((part) => `${part.charAt(0).toUpperCase()}.`)
      .join(' ');
    return `${item.family}, ${initials}`;
  }

  /**
   * APA 多人连接规则。
   * @param items 已格式化作者
   */
  private joinApa(items: string[]): string {
    if (items.length === 0) {
      return '';
    }
    if (items.length === 1) {
      return items[0] ?? '';
    }
    if (items.length === 2) {
      return `${items[0] ?? ''}, & ${items[1] ?? ''}`;
    }
    const last = items[items.length - 1] ?? '';
    return `${items.slice(0, -1).join(', ')}, & ${last}`;
  }
}
