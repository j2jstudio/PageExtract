# PageExtract 官网

静态页面，部署目标子域名为 `https://pageextract.tools.place`。

- 主页：`index.html`，canonical 与 Open Graph 均指向该子域名
- 隐私政策：`privacy.html`，对应 `https://pageextract.tools.place/privacy.html`
- 反馈：主页 Feedback 区块以 iframe 嵌入 `https://feedback.tools.place/?embedded=1&product_name=PageExtract`，由反馈服务提交到 `POST https://feedback.tools.place/api/v1/feedback`。静态源码不包含任何 appSecret。备用链接为 `https://feedback.tools.place/?product_name=PageExtract`

本目录只提供可直接静态托管的文件，不执行线上部署。
