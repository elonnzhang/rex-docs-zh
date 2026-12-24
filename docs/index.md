---
layout: home

hero:
  name: Rex 中文文档
  text: 基于 libghostty 核心的新一代终端与复用器
  tagline: 会话运行在服务端，断开不断连，任意设备随时接续。非官方简体中文文档镜像。
  image:
    src: /rex-app-icon.png
    alt: Rex
  actions:
    - theme: brand
      text: 什么是 Rex
      link: /what-is-rex
    - theme: alt
      text: 安装指南
      link: /installation
    - theme: alt
      text: 英文原版
      link: https://www.superlogical.com/rex/docs/

features:
  - title: 持久化会话恢复
    details: 客户端重启完整保留所有会话与历史记录；服务端重启或更新后自动恢复会话、标签页与窗格，支持程序恢复协议的工具（如 Claude Code）可从中断处接续。
    link: /features/session-restore
    linkText: 了解会话恢复
  - title: 程序状态协议
    details: 程序可通过程序状态协议上报“运行中”、“等待输入”、“已完成”或“失败”等状态，并在标签页与会话选择器中直观展示。
    link: /build/program-status
    linkText: 查看协议文档
  - title: 一切皆可脚本化
    details: 使用 rex CLI、Lua 脚本及事件回调，或通过面向任意语言的服务端 API，完成打开会话、分屏、输入与屏幕读取等自动化操作。
    link: /automate/cli
    linkText: 探索自动化
  - title: 原生 AI 智能体协作
    details: 内置 Agent Skill，让 Claude Code、Codex 等编码智能体能够与你并行打开标签页、执行命令并读取输出结果。
    link: /automate/agent-skill
    linkText: 配置 AI 智能体
  - title: Lua 驱动配置
    details: 无需任何配置即可开箱即用；需要自定义时，只需一个 init.lua 即可管理快捷键、按键序列与模式、自定义动作及恢复规则。
    link: /customize/config
    linkText: 开始自定义
  - title: 多端与远程访问
    details: 同时连接本机 Unix 套接字、SSH 或 Tailscale 上的多台 Rex 服务端；支持 macOS、iOS 与 Windows（内测）客户端随时切换接续。
    link: /linux/remote-access
    linkText: 了解远程访问
---

::: info 说明
本站点为 [Rex 官方英文文档](https://www.superlogical.com/rex/docs/) 的非官方简体中文翻译镜像，内容与上游官方文档同步。文档版权归 Superlogical 所有，如需查阅最新原文或反馈上游问题，请访问英文原版站点。
:::
