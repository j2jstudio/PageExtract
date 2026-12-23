/**
 * 结构规范校验：单目录直接文件数不超过 5，代码文件不超过 400 行。
 * 排除 node_modules、.git、dist、coverage。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/** 扩展目录 */
const extensionDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
/** 仓库根目录：从扩展目录向上一级，覆盖 extension、website 与 store */
const rootDir = path.resolve(extensionDir, '..');
/** 遍历时跳过的目录名 */
const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', 'coverage']);
/** 需要检查行数的代码扩展名 */
const CODE_EXT = new Set(['.ts', '.vue', '.js', '.mjs', '.css']);
/** 单目录允许的最大直接文件数 */
const MAX_FILES_PER_DIR = 5;
/** 单文件允许的最大行数 */
const MAX_LINES = 400;

/**
 * 递归收集违规项。
 * @param {string} dir 当前目录
 * @param {string[]} dirViolations 目录文件数违规
 * @param {string[]} lineViolations 行数违规
 */
function walk(dir, dirViolations, lineViolations) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = entries.filter((entry) => entry.isFile());
  if (files.length > MAX_FILES_PER_DIR) {
    const rel = path.relative(rootDir, dir) || '.';
    dirViolations.push(`${rel} 含有 ${files.length} 个直接文件，超过上限 ${MAX_FILES_PER_DIR}`);
  }
  for (const file of files) {
    const ext = path.extname(file.name);
    if (!CODE_EXT.has(ext)) {
      continue;
    }
    const full = path.join(dir, file.name);
    const text = fs.readFileSync(full, 'utf8');
    const lines = text === '' ? 0 : text.split(/\r?\n/).length;
    if (lines > MAX_LINES) {
      lineViolations.push(`${path.relative(rootDir, full)} 共 ${lines} 行，超过上限 ${MAX_LINES}`);
    }
  }
  for (const entry of entries) {
    if (entry.isDirectory() && !SKIP_DIRS.has(entry.name)) {
      walk(path.join(dir, entry.name), dirViolations, lineViolations);
    }
  }
}

const dirViolations = [];
const lineViolations = [];
walk(rootDir, dirViolations, lineViolations);

if (dirViolations.length === 0 && lineViolations.length === 0) {
  console.log('结构检查通过：每个目录直接文件数 <= 5，代码文件行数 <= 400。');
  process.exit(0);
}

for (const item of dirViolations) {
  console.error(`目录违规：${item}`);
}
for (const item of lineViolations) {
  console.error(`行数违规：${item}`);
}
process.exit(1);
