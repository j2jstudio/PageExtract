# PageExtract · 页萃

基于开源库 [webxtract](https://github.com/taehnkim/webxtract)（MIT）的 Chrome Manifest V3 扩展。在浏览器本地从当前标签页**渲染后的 DOM** 抽取文章标题、作者、日期与干净正文，不依赖任何后端或外部 API。默认界面语言为英文，可切换 7 种语言。官网静态页位于 `website/`，商店素材位于 `store/`。

## 功能

- 文章判定与元数据抽取（含置信度）
- 阅读模式与干净正文复制
- AI 上下文格式化（字符数与 token 估算）
- Markdown / 纯文本剪藏导出
- APA / MLA / BibTeX 引用生成
- 非文章页、受限页、字段缺失时的中文降级提示与手工补全

## 开发

```bash
npm install
npm run verify
```

`npm run verify` 会依次执行结构检查、类型检查、ESLint、单元测试与生产构建。构建产物位于 `dist/`。

## 加载扩展

1. 打开 Chrome，访问 `chrome://extensions`
2. 打开右上角「开发者模式」
3. 点击「加载已解压的扩展程序」
4. 选择本仓库的 `dist/` 目录
5. 打开一篇文章页，点击工具栏中的「页萃」图标

仅申请 `activeTab` 与 `scripting`：只有在你点击扩展图标后，才会读取当前标签页。

## 许可

本扩展代码按项目仓库许可使用。`vendor/webxtract` 内的浏览器包、`tiny.bin` 权重与第三方声明遵循 webxtract 的 MIT 协议及其第三方许可。
