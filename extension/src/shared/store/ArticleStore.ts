/**
 * 使用 IndexedDB 在扩展源内保存最近一次抽取结果。
 * 不申请 storage 权限，弹窗与阅读页可共享同一扩展源。
 */
import type { ArticleRecord } from '../types/article';

/** 数据库名 */
const DB_NAME = 'page-extract';
/** 对象仓库名 */
const STORE_NAME = 'articles';
/** 最近记录主键 */
const LATEST_KEY = 'latest';

/**
 * 文章本地仓库。
 */
export class ArticleStore {
  /**
   * 保存最近一次文章记录。
   * @param article 文章记录
   */
  public async saveLatest(article: ArticleRecord): Promise<void> {
    const db = await this.open();
    await this.requestToPromise(db.transaction(STORE_NAME, 'readwrite').objectStore(STORE_NAME).put(article, LATEST_KEY));
    db.close();
  }

  /**
   * 读取最近一次文章记录；没有时返回 null。
   */
  public async loadLatest(): Promise<ArticleRecord | null> {
    const db = await this.open();
    const value: unknown = await this.requestToPromise(
      db.transaction(STORE_NAME, 'readonly').objectStore(STORE_NAME).get(LATEST_KEY),
    );
    db.close();
    return this.isArticleRecord(value) ? value : null;
  }

  /**
   * 打开或创建数据库。
   */
  private open(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, 1);
      request.onupgradeneeded = (): void => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      request.onsuccess = (): void => {
        resolve(request.result);
      };
      request.onerror = (): void => {
        reject(request.error ?? new Error('无法打开本地文章库。'));
      };
    });
  }

  /**
   * 将 IDBRequest 转为 Promise。
   * @param request IndexedDB 请求
   */
  private requestToPromise<T>(request: IDBRequest<T>): Promise<T> {
    return new Promise((resolve, reject) => {
      request.onsuccess = (): void => {
        resolve(request.result);
      };
      request.onerror = (): void => {
        reject(request.error ?? new Error('本地文章库读写失败。'));
      };
    });
  }

  /**
   * 粗校验读取结果是否为文章记录。
   * @param value 未知值
   */
  private isArticleRecord(value: unknown): value is ArticleRecord {
    if (typeof value !== 'object' || value === null) {
      return false;
    }
    const record = value as Record<string, unknown>;
    return typeof record['sourceUrl'] === 'string' && typeof record['bodyText'] === 'string';
  }
}
