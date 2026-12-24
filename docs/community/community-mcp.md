---
title: "社区 MCP"
canonical_url: https://www.superlogical.com/rex/docs/community/community-mcp
---

# 社区 MCP

Rex 文档、更新日志以及 Rex Discord 社区中的当前与历史讨论，现已作为 MCP 服务端向 AI 智能体开放。

智能体可以通过它检索文档、社区以往的评论与问题，以及 Superlogical 团队的回复和反馈，还可以读取 `#changelog` 频道中发布的每个 Rex 版本的发布说明。

它非常适合用于了解 Rex、查看新功能与即将推出的特性，以及查找埋藏在归档讨论帖中的设计决策背景。该服务受 Discord OAuth 保护，你需要成为 [Rex Discord](/community/discord) 成员才能使用。

## 安装 {#install}

::: code-group

```sh [Claude Code]
claude mcp add -s user --transport http superlogical https://www.superlogical.com/rex/community-mcp
```

```sh [Codex]
codex mcp add superlogical --url https://www.superlogical.com/rex/community-mcp
codex mcp login superlogical
```

```sh [OpenCode]
opencode mcp add superlogical --url https://www.superlogical.com/rex/community-mcp
opencode mcp auth superlogical
```

```sh [Pi]
pi mcp add superlogical --url https://www.superlogical.com/rex/community-mcp
pi mcp login superlogical
```

:::

**说明：** 我们建议将该服务端命名为 `superlogical` 而非 `rex`，以免与 Rex skills、指令以及 CLI 产生冲突。
