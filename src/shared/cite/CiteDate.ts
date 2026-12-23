/**
 * 引用日期格式化工具。
 */

/** 解析后的年月日；缺月或日时对应字段为 null */
export interface ParsedCiteDate {
  /** 四位年份；无法解析时为 null */
  year: string | null;
  /** 月份 1-12；缺失时为 null */
  month: number | null;
  /** 日 1-31；缺失时为 null */
  day: number | null;
}

/** 英文月份名，供 APA / MLA 使用 */
const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

/** MLA 使用的缩写月份 */
const MONTH_ABBR = [
  'Jan.',
  'Feb.',
  'Mar.',
  'Apr.',
  'May',
  'June',
  'July',
  'Aug.',
  'Sept.',
  'Oct.',
  'Nov.',
  'Dec.',
] as const;

/**
 * 引用日期助手。
 */
export class CiteDate {
  /**
   * 解析 YYYY-MM-DD 或 YYYY-MM 或 YYYY。
   * @param value 原始日期文本
   */
  public parse(value: string): ParsedCiteDate {
    const match = /^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/.exec(value.trim());
    if (match === null) {
      return { year: null, month: null, day: null };
    }
    const year = match[1] ?? null;
    const monthRaw = match[2];
    const dayRaw = match[3];
    const month = monthRaw === undefined ? null : Number(monthRaw);
    const day = dayRaw === undefined ? null : Number(dayRaw);
    return {
      year,
      month: month !== null && month >= 1 && month <= 12 ? month : null,
      day: day !== null && day >= 1 && day <= 31 ? day : null,
    };
  }

  /**
   * APA 日期：(Year, Month Day) 或 (Year) 或 (n.d.)。
   * @param value 原始日期
   */
  public toApa(value: string): string {
    const parsed = this.parse(value);
    if (parsed.year === null) {
      return '(n.d.)';
    }
    if (parsed.month === null) {
      return `(${parsed.year})`;
    }
    const monthName = MONTH_NAMES[parsed.month - 1];
    if (monthName === undefined) {
      return `(${parsed.year})`;
    }
    if (parsed.day === null) {
      return `(${parsed.year}, ${monthName})`;
    }
    return `(${parsed.year}, ${monthName} ${parsed.day})`;
  }

  /**
   * MLA 日期：Day Mon. Year。
   * @param value 原始日期
   */
  public toMla(value: string): string {
    const parsed = this.parse(value);
    if (parsed.year === null) {
      return 'n.d.';
    }
    if (parsed.month === null) {
      return parsed.year;
    }
    const abbr = MONTH_ABBR[parsed.month - 1];
    if (abbr === undefined) {
      return parsed.year;
    }
    if (parsed.day === null) {
      return `${abbr} ${parsed.year}`;
    }
    return `${parsed.day} ${abbr} ${parsed.year}`;
  }

  /**
   * 仅返回年份，供 BibTeX 使用。
   * @param value 原始日期
   */
  public yearOf(value: string): string {
    return this.parse(value).year ?? 'n.d.';
  }
}
