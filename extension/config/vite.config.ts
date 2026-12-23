/**
 * Vite 构建配置：产出可直接加载的 Chrome MV3 扩展目录。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, URL } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import vue from '@vitejs/plugin-vue';

/** 仓库根目录绝对路径 */
const rootDir = fileURLToPath(new URL('..', import.meta.url));

/**
 * 将多页 HTML 从源码路径提升到 dist 根目录，便于 manifest 引用。
 */
function flattenHtmlPlugin(): Plugin {
  return {
    name: 'flatten-html',
    writeBundle(outputOptions): void {
      const outDir = outputOptions.dir;
      if (outDir === undefined) {
        return;
      }
      const nestedHtml = [
        path.join(outDir, 'src/pages/popup.html'),
        path.join(outDir, 'src/pages/reader.html'),
      ];
      for (const file of nestedHtml) {
        if (!fs.existsSync(file)) {
          continue;
        }
        const target = path.join(outDir, path.basename(file));
        const html = fs.readFileSync(file, 'utf8').replaceAll('../../assets/', './assets/');
        fs.writeFileSync(target, html);
        fs.rmSync(file);
      }
      const nestedSrc = path.join(outDir, 'src');
      if (fs.existsSync(nestedSrc)) {
        fs.rmSync(nestedSrc, { recursive: true, force: true });
      }
    },
  };
}

export default defineConfig({
  root: rootDir,
  base: './',
  publicDir: fileURLToPath(new URL('../public', import.meta.url)),
  plugins: [vue(), flattenHtmlPlugin()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('../src', import.meta.url)),
    },
  },
  build: {
    outDir: fileURLToPath(new URL('../dist', import.meta.url)),
    emptyOutDir: true,
    sourcemap: false,
    rolldownOptions: {
      input: {
        popup: fileURLToPath(new URL('../src/pages/popup.html', import.meta.url)),
        reader: fileURLToPath(new URL('../src/pages/reader.html', import.meta.url)),
      },
      output: {
        entryFileNames: 'assets/[name].js',
        chunkFileNames: 'assets/[name].js',
        assetFileNames: 'assets/[name][extname]',
      },
    },
  },
});
