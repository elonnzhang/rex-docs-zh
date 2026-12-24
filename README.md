# Rex 中文文档

[Rex 官方文档](https://www.superlogical.com/rex/docs/)的非官方简体中文镜像，基于 [VitePress](https://vitepress.dev/) 构建。

Rex 是由 Superlogical 开发的新一代终端与复用器，结合了基于 `libghostty` 核心的原生终端应用与持久化服务端会话。

## 内容范围

完整镜像并翻译了上游全部 **41 篇**文档页面，涵盖：

- **概览**：什么是 Rex、安装指南（含 macOS / iOS / Windows / Linux / FreeBSD 下载卡片与安装命令）
- **功能特性**：会话恢复
- **自定义配置**：配置文件、快捷键、按键序列、按键模式、恢复规则、自定义动作、自定义界面
- **自动化**：CLI 工具、AI 智能体技能、Lua 脚本、Lua 事件、Shell 脚本、服务端 API
- **为 Rex 开发**：程序状态协议、程序恢复协议（OSC 7577）
- **服务端**：Linux / FreeBSD / Windows 安装与运行、服务端模式、共享服务端、登录服务端、远程访问、设备策略、升级指南
- **参考手册**：CLI 命令参考、服务端 API 方法、Mac/iOS 动作与设置参考、Rex Lua API、事件参考
- **安全与隐私**：隐私与遥测、在工作中使用 Rex、后量子密码学 (PQC)
- **社区**：Discord 社区、社区 MCP

每篇镜像文档顶部均保留了英文原页链接（`查看英文原页 ↗`），并保留原页英文锚点（`{#original-slug}`）以便直接对照跳转。

## 本地开发与构建

环境要求：Node.js 20+（推荐 Node.js 22）。

```sh
# 安装依赖
npm install

# 启动本地开发预览
npm run docs:dev

# 构建静态站点
npm run docs:build

# 预览构建产物
npm run docs:preview
```

如需构建到子路径（例如 GitHub Pages）：

```sh
BASE_URL=/rex-docs-zh/ npm run docs:build
```

## 同步上游与校验

仓库保留了上游原文快照（`upstream/`）和自动化脚本：

```sh
# 检查上游文档是否有新增、修改或删除（无变化退出码为 0，有变化为 1）
npm run sync:check

# 拉取上游全部 Markdown 文档、安装选项数据、MCP 安装命令与图标资源
npm run sync

# 校验中文译文的完整性、结构一致性、Vue 模板安全性及站内链接/锚点
npm run verify
```

## 部署

仓库包含 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)。在 GitHub 仓库设置中启用 **Pages → Source: GitHub Actions** 后，每次推送到 `main` 分支都会自动校验、构建并部署到 GitHub Pages。

## 版权与许可

- 原文档内容版权归 **Superlogical** 所有：[https://www.superlogical.com/rex/docs/](https://www.superlogical.com/rex/docs/)
- 本镜像站点的构建脚本、主题配置与仓库组织代码采用 [MIT License](LICENSE)。
