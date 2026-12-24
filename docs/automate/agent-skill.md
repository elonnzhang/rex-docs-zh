---
title: "智能体"
canonical_url: https://www.superlogical.com/rex/docs/automate/agent-skill
---

# 智能体

Rex 内置了一项智能体技能（agent skill），可让 Claude Code 或 Codex 等智能体高效地打开标签页、拆分窗格、读取终端屏幕、控制已连接的 Rex 应用等。

即使没有这项技能，现代智能体也足够聪明，能够自行发现并使用 [`rex` CLI](/automate/cli) 来完成任务，但使用该技能会高效得多，因此推荐使用。完成同样的任务会消耗更少的 token，耗时也更短。

## 智能体能做什么 {#what-agents-can-do}

以下是智能体使用 Rex 可以完成的一些示例：

| 你的请求 | 智能体的操作 |
| --- | --- |
| “打开 nvim，并在右侧窄窗格中运行 top。” | 打开一个聚焦于编辑器的标签页，并将右侧三分之一分配给 `top`。 |
| “在另一个标签页启动开发服务器，就绪后告诉我。” | 在不抢占焦点的情况下启动服务器，然后持续读取该标签页，直到服务器提示正在监听。 |
| “在你旁边运行测试，并修复失败的地方。” | 在分屏中运行测试，等待测试完成，从屏幕读取失败信息后再进行修复。 |
| “在 psql 窗格中运行 `\dt`，然后告诉我里面有什么。” | 在 psql 中输入命令并按下回车，然后读取结果。 |
| “把我的 Mac 切换到这个会话，并把字体调大。” | 请求该 Mac 上的应用程序显示此会话并增大字体大小。 |
| “关闭你打开的所有内容。” | 关闭它创建的标签页和窗格，保留其余部分不变。 |

需要更改应用程序本身的请求（例如将你的 Mac 切换到某个会话），要求该应用程序正在运行，并且已在设置中开启 **Remote Control（远程控制）**。

## 配置智能体 {#agent-setup}

在 macOS 上，从命令面板运行 **Install Rex for Agents**（为智能体安装 Rex）。按下 <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd> 即可打开命令面板。

在 CLI 中，`rex skill setup` 会查找此机器上安装的智能体并逐一进行配置。如果你以后安装了新的智能体，可以安全地多次运行此命令。

```
$ rex skill setup
Claude Code
  skill  created      ~/.claude/skills/rex

Codex, OpenCode, Pi, Antigravity CLI
  skill  created      ~/.agents/skills/rex

...

Start a new agent session inside Rex to use it.
```

该命令会安装两样东西：

- **技能（skill）** 教会智能体有哪些 `rex` 命令以及何时使用它们。它会从已安装的 `rex` 中读取指南，因此升级 Rex 后无需重新运行 setup，智能体就能了解最新内容。
- **钩子（hook）** 在每次会话开始时告知智能体它正在 Rex 中运行，以及它位于哪个会话和哪个终端，从而避免花费时间或 token 去自行查找。

Antigravity CLI 的钩子不会直接指明终端，因为当你恢复对话（可能是在另一个窗格中）时，Antigravity CLI 不会重新运行该钩子。它会改为指示智能体从 shell 中读取 `REX_BLOCK`。

Rex 会将其钩子添加到智能体的设置文件中，并保持文件的其余部分不变。再次运行 setup 会将已是最新状态的项目报告为 `unchanged`，并更新旧版 Rex 安装的内容。

Rex 通过智能体的配置目录（例如 `~/.claude`）或 `PATH` 中的程序来查找智能体。要配置 Rex 未找到的智能体，请使用 `--agent` 指定其名称。以下是所有选项：

| 选项 | 作用 |
| --- | --- |
| `--agent NAME` | 仅配置指定的智能体，无论 Rex 是否找到它。可重复使用以指定多个。 |
| `--dry-run` | 报告将会发生的变化，但不实际修改任何内容。 |
| `--project` | 为当前仓库而不是你的账户进行配置。 |
| `--force` | 替换不是由 Rex 安装的同名技能 `rex`。 |
| `--session-naming` | 让智能体无需询问即可根据任务为会话命名。后续不带此标志再次运行 setup 时，会保留已安装的选择。 |
| `--json` | 以 JSON 格式输出结果。 |

### 批准钩子 {#approving-the-hook}

部分智能体在你允许之前不会运行新钩子：

- **Codex** 在运行新增或更改的钩子之前会征求同意。请在 Codex 中使用 `/hooks` 批准 Rex 的钩子。在此之前，Codex 会跳过它。
- **Claude Code** 不会逐个询问钩子，但在你信任它启动所在的文件夹之前，它不会运行任何钩子。

## 支持的智能体 {#supported-agents}

`rex skill setup` 可以配置以下智能体：

| 智能体 | `--agent` | 技能路径 | 钩子文件 |
| --- | --- | --- | --- |
| Claude Code | `claude` | `~/.claude/skills/rex` | `~/.claude/settings.json` |
| Codex | `codex` | `~/.agents/skills/rex` | `~/.codex/hooks.json` |
| OpenCode | `opencode` | `~/.agents/skills/rex` | 不支持 |
| Pi | `pi` | `~/.agents/skills/rex` | 不支持 |
| Antigravity CLI | `agy` | `~/.agents/skills/rex` | `~/.gemini/config/hooks.json` |

Rex 会遵循用于更改智能体目录的环境变量，例如 `CLAUDE_CONFIG_DIR` 和 `CODEX_HOME`。

任何其他能够在 Rex 终端中运行命令的智能体也可以使用 Rex。`rex skill show` 会输出技能提供给智能体的指南，因此你可以让智能体运行该命令并遵循指南即可。

随着时间推移，我们会继续增加对更多常用智能体的支持。

## 工作原理 {#how-it-works}

智能体像其他程序一样在 Rex 终端中运行，因此它拥有与你的 shell 相同的 `REX_BLOCK` [环境变量](/automate/cli#command-targets)。该变量告诉智能体它所在的终端，Rex 命令会作用于包含该终端的会话。

你当前正在查看的会话可能与智能体所在的会话不同。智能体会根据你的表述来选择操作位置：

- **“这里”、“在你旁边”或未指明位置。** 智能体自身所在的会话和终端。
- **“当前聚焦的窗格”或“当前标签页”。** 你正在查看的会话中获得焦点的窗格或标签页。
- **具体名称。** 具有该标签的会话、标签页或窗格。名称的优先级始终高于智能体自身的位置和应用的焦点。

在 Rex 外部启动的智能体没有 `REX_BLOCK`。它会用 `rex ls` 列出所有会话，并在与你的请求匹配的会话中工作；如果匹配到多个会话，它会请你选择。

## 移除技能 {#removing-the-skill}

`rex skill remove` 会从 Rex 已知的所有智能体（包括你后来已卸载的智能体）中移除技能和钩子：

```sh
rex skill remove
```

只会移除由 Rex 安装的内容，包括旧版 Rex 留在智能体读取的其他目录中的技能副本。其他技能、其他钩子以及各设置文件的其余部分都会保持原样。`--agent`、`--project` 和 `--dry-run` 的用法与 `rex skill setup` 相同。

Codex 通过钩子在 `hooks.json` 中的位置来记住你已批准的钩子。如果移除或更新 Rex 的钩子导致排在它后面的钩子位置发生移动，Codex 会要求你重新批准那些钩子，Rex 也会在输出中提示这一点。

## 调试 {#debugging}

`rex skill status` 会报告每个智能体中的安装状态，而不做任何更改：

```
$ rex skill status
Claude Code (found)
  skill  current      ~/.claude/skills/rex
  hook   current      ~/.claude/settings.json

Codex (found)
  skill  outdated     ~/.agents/skills/rex
  hook   current      ~/.codex/hooks.json
...

Run "rex skill setup" to install or update the skill.
```

| 状态 | 含义 |
| --- | --- |
| `current` | 已安装且为最新版本。 |
| `outdated` | 由旧版 Rex 安装，或自安装后已被修改。`rex skill setup` 会更新它。 |
| `missing` | 未安装。 |
| `foreign` | 不是由 Rex 安装的名为 `rex` 的技能。除非传入 `--force`，否则 `rex skill setup` 会保留它不变。 |
| `unreadable` | 无法读取文件。 |
| `unsupported` | 该智能体不支持此项内容，例如在不支持钩子的智能体上安装钩子。 |

如果智能体看起来不知道自己运行在 Rex 中，请检查它的会话是否在运行 `rex skill setup` 之后启动，因为钩子只在会话启动时运行。在 Codex 中，请检查是否已通过 `/hooks` 批准钩子。在 Claude Code 中，请检查是否已信任该文件夹。在 Antigravity CLI 中，请检查 `hooks.json` 中是否含有注释或尾随逗号——如果存在这些内容，Antigravity CLI 会忽略文件中的所有钩子，而且在你移除它们之前，`rex skill setup` 也无法更新那里的 Rex 钩子。
