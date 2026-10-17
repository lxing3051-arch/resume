# 秋招助手

零成本的 Boss 直聘秋招/春招投递管理工具。

## 在线使用

**直接打开：[https://lxing3051-arch.github.io/resume/](https://lxing3051-arch.github.io/resume/)**

这是已经部署好的正式网页。日常使用只需打开上面的链接，不需要执行安装、运行或发布命令。

## 特点

- 投递看板、进度跟踪、面经笔记、日历、数据统计
- Boss 直聘 **浏览器插件** 一键抓取 JD
- **Gemini / Ollama** AI 解析（可选）
- 截图 OCR、简历 PDF 本地存储、深色模式、PWA
- CSV / JSON 导出

## 开发者本地运行

以下内容仅供修改项目代码时使用，普通使用者可以跳过。

```bash
npm install
npm run dev
```

浏览器打开 `http://localhost:5173`

## 项目维护者：重新部署网站

这一节是写给项目维护者的，不是让网页访客操作。只有复制项目或重新部署到另一个 GitHub 仓库时才需要执行。

**GitHub Pages 详细步骤 → [GITHUB_PAGES.md](./GITHUB_PAGES.md)**

简要流程：

1. 用 **GitHub Desktop** 把本项目 Publish 到 GitHub（仓库名如 `resume`）
2. 仓库 **Settings → Pages → Source** 选 **GitHub Actions**
3. 等 Actions 跑完，访问 `https://<用户名>.github.io/<仓库名>/`
4. 插件设置里把地址改成上述链接

未登录时数据保存在当前浏览器；登录后可使用云同步。详见部署文档。

## 浏览器插件

```text
chrome://extensions → 开发者模式 → 加载 extension 文件夹
```

插件 **设置** 里的「秋招助手地址」请填写：

```text
https://lxing3051-arch.github.io/resume/
```

详见 [extension/README.md](extension/README.md)

## 成本

**0 元** — 无服务器、无付费 API（Gemini 免费额度另计）。
