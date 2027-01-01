---
title: "什么是 Rex？"
canonical_url: https://www.superlogical.com/rex/docs/what-is-rex
---

# 什么是 Rex？

Rex 是一种全新的终端。它将基于 [libghostty](https://ghostty.org) 核心构建的原生终端应用与强大的复用器融为一体。

你的会话运行在 Rex 服务端上，因此即使断开连接，会话也会继续运行，任意设备都可以从上次离开的地方无缝接续。无论是在你的 Mac、开发机、构建服务器还是家庭实验室上运行服务端，操作起来都像访问 `localhost` 一样自然流畅。

前往[安装 Rex](/installation) 即可开始使用。

## Rex 能做什么 {#what-rex-does}

**任何组件重启都不会丢失状态。** 重启客户端应用后，所有会话都会按原样呈现，并保留完整的历史记录。在更新或系统重启后重新启动服务端时，它会恢复每一个会话、标签页和窗格。支持恢复协议的程序（例如 Claude Code）还能从中断的位置继续运行。详见[会话恢复](/features/session-restore)。

**程序可以告知 Rex 它正在做什么。** 借助[程序状态协议](/build/program-status)，程序可以声明当前是正在工作、等待你的输入、已完成还是已失败。Rex 会在程序所在的标签页以及会话选择器中展示这些状态，让你无需逐个查看就能知道哪些智能体或构建任务需要关注。

**一切皆可脚本化。** [`rex` CLI](/automate/cli) 可以打开会话、拆分窗格、向终端输入内容以及读取屏幕内容。[Lua 脚本](/automate/lua-scripts)可以完成客户端能做的任何操作，包括响应[事件](/automate/lua-events)。使用任意编程语言的程序都可以调用[服务端 API](/automate/server-api)。

**AI 智能体也能直接使用。** Rex 内置了一个 [agent skill](/automate/agent-skill)，让 Claude Code 和 Codex 等编码智能体能够在你身边打开标签页、运行命令并读取结果。

**通过 Lua 进行配置。** Rex 开箱即用，无需任何配置即可启动。当你想要调整行为时，只需一个 [`init.lua`](/customize/config) 文件即可配置[快捷键](/customize/keyboard-shortcuts)、[按键序列](/customize/key-sequences)与[按键模式](/customize/key-modes)、[自定义动作](/customize/actions)，以及哪些程序需要[自动恢复](/customize/resume-rules)。

## 服务端与客户端 {#the-server-and-the-apps}

Rex 由两部分组成。

**Rex 服务端**负责运行你的 Shell 以及其中的程序。它会保存每个终端的屏幕内容和历史记录，并在没有任何应用连接时继续保持运行。Rex for Mac 会自动在你的 Mac 上运行一个服务端。你也可以将服务端安装在 [Linux](/linux/installation)、[FreeBSD](/freebsd/installation) 和 [Windows](/windows/installation) 机器上，例如构建机或云虚拟机。

**Rex 客户端**负责连接到服务端，并展示上面正在运行的内容。目前提供的客户端包括：

- **Rex for Mac。**
- **Rex for iOS**，支持 iPhone 和 iPad。
- **Rex for Windows**，目前处于内测阶段。
- **[`rex` CLI](/automate/cli)**，同时也供脚本与 AI 智能体使用。

单个客户端可以同时连接到多个服务端，连接方式可以是本机的 Unix 套接字、SSH 或 Tailscale。详情请参阅[远程访问](/linux/remote-access)。由于终端状态由服务端保管，你可以随时关闭一个应用，在另一台设备上打开另一个客户端，一切都会停留在你离开时的状态。

## 会话、窗口与区块 {#sessions-windows-and-blocks}

Rex 按以下层级组织你的工作：

- **会话（session）** 是一组相关的工作，例如一个项目。无论是否有客户端正在查看，它都会持续运行。
- **窗口（window）** 是会话中的标签页。它包含由多个区块组成的布局。
- **区块（block）** 是窗口中的一个分屏窗格。目前每个区块始终是一个终端。

以上每个对象都有一个永不改变的 ID，同时也可以设置你自定义的标签名。CLI、脚本与 AI 智能体通过这些标识来指定要操作的对象。详情请参阅[术语分类](/automate/cli#taxonomy)。
