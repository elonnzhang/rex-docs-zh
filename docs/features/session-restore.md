---
title: "会话恢复"
canonical_url: https://www.superlogical.com/rex/docs/features/session-restore
---

# 会话恢复

当你重启 Rex 客户端（例如 Rex for Mac、Windows 或 iOS）时，它会按原样恢复所有会话并保留完整的历史记录。这是因为所有这些状态都存储在 Rex 服务端中。

当你重启 Rex 服务端时，它会恢复所有会话、标签页和窗格及其标签名。窗格内的程序会通过以下三种方式之一重新启动：

1. 如果该程序支持[程序恢复协议](/build/program-resume)，Rex 会重新启动该程序。
2. 如果该程序通过检测型[恢复规则](/customize/resume-rules#detecting-programs)进行了配置，Rex 会重新启动该程序。
3. 否则，Rex 会在服务端上次退出时所在的工作目录中重新启动你的 Shell。

## 可恢复的程序 {#programs-that-resume}

任何支持[程序恢复协议](/build/program-resume)的程序都可以恢复，但你同时还必须配置一条显式启用的[信任规则](#changing-what-resumes)。

由于程序恢复协议目前仍很新，Rex 为部分程序内置了支持：

| 程序 | 是否可恢复 | 原因 |
| ----------- | ------- | -------------------------------------------- |
| Claude Code | 是 | Rex 的 hook 会上报会话信息。 |
| Codex | 否 | Rex 内置了规则，但程序尚未上报会话信息。 |
| OpenCode | 否 | Rex 内置了规则，但程序尚未上报会话信息。 |
| Pi | 1.6.1 之后 | 从 1.6.1 之后的第一个版本起，Pi 会自行上报会话信息。 |
| Gemini CLI | 否 | Rex 内置了规则，但程序尚未上报会话信息。 |
| Copilot CLI | 否 | Rex 内置了规则，但程序尚未上报会话信息。 |
| Crush | 否 | Rex 内置了规则，但程序尚未上报会话信息。 |

你可以在[恢复规则](/customize/resume-rules#example-neovim-sessions)文档中查看一个示例，了解如何用不到 20 行 Neovim Lua 配置实现 Neovim 会话恢复。

对于从未主动上报的程序（例如 `ssh` 或 `htop`），也可以通过编写使用 `detect` 的规则来恢复。详见[检测程序](/customize/resume-rules#detecting-programs)。

### Claude Code

Claude Code 会恢复到同一个窗格、同一个对话中，并保留规则所允许的启动参数，例如 `--model opus`。当你退出 Claude Code 后，会回到同一目录下的 Shell 中。

恢复后的 Claude Code 会使用新终端的环境变量启动，而不是之前的环境。你在启动前手动 export 的环境变量将不会保留。

恢复 Claude Code 需要满足以下条件：

- 已安装 `rex skill setup` 提供的 hook。详见[智能体设置](/automate/agent-skill#agent-setup)。该 hook 会告诉终端如何重新启动会话。
- 有一条信任该命令的[信任规则](#changing-what-resumes)。Rex 已为 Claude Code 内置了一条规则。
- 你使用的是 Rex 支持用来启动程序的 Shell：`bash`、`zsh`、`fish`、`nushell`、`sh`、`ash`、`dash`、`ksh`、`mksh`、`oksh`、`pdksh` 或 `yash`。

在 Windows 上，支持的 Shell 请参阅[终端与 Shell](/windows/running#terminals-and-shells)。

### Pi

Pi 自 1.6.1 起内置了对程序恢复协议的支持，Rex 也内置了信任它的规则。Pi 会恢复到同一个会话中，但不会保留最初启动时附带的参数。

如果你将 Pi 的会话存放在其他目录中，请为其添加一条规则。详见[添加规则](/customize/resume-rules#adding-a-rule)。

## 更改恢复行为 {#changing-what-resumes}

信任规则决定了 Rex 会恢复哪些程序，但前提仍然是程序自身会**上报**其恢复命令。你可以在 [`init.lua`](/customize/config) 中修改这些规则：

```lua
rex.set("resume.defaults", false)
```

关闭 Rex 内置的所有规则。会话本身仍会被恢复，但不会自动恢复任何程序。

```lua
rex.set("resume.trust.codex", false)
```

移除 Codex 的规则，同时保留其他规则继续生效。

```lua
rex.set("resume.trust.claude.dir", "~/code")
```

仅当 Claude Code 运行在 `~/code` 或其子目录中时才恢复它。

```lua
rex.set("resume.trust.claude.flags.--dangerously-skip-permissions", false)
```

停止恢复启动时带有 `--dangerously-skip-permissions` 参数的 Claude Code。该配置不会去掉此参数后再启动 Claude Code；由于规则不再列出该参数，Rex 将不会信任任何包含该参数的命令。

```lua
rex.set("resume.trust.claude.flags.--dangerously-skip-permissions", "drop")
```

在去掉 `--dangerously-skip-permissions` 参数的情况下恢复 Claude Code，因此恢复后的会话会重新启用权限检查。

`rex config check` 会列出当前生效的规则以及你已关闭的规则。修改会在服务端重新加载配置时生效。关于规则支持的全部能力，请参阅[恢复规则](/customize/resume-rules)。

## 重启时的可执行文件路径 {#restarted-executable-path}

重启时，确定可执行文件路径共有三种情况：

1. **程序上报了它的绝对路径。** 此时 Rex 会校验该路径是否指向正在运行的进程（仅在校验时跟随符号链接）。如果匹配，就保存该路径并在重启时执行它。

2. **Rex 中的信任规则指定了绝对路径。** 此时直接使用该路径。

3. **上报内容是裸程序名（例如 `claude`）。** 此时会进行 `PATH` 查找，具体细节见下文。

在所有情况下，你都可以在程序恢复记录中检查可执行文件路径。如果设置了 `program_path`，则使用该字段；否则使用 `command` 数组的第一个元素（绝对路径）。

```json
{"records":[{"owner":{"pid":81022,"name":"codex"},"program":"codex","program_path":"/opt/homebrew/bin/codex","cwd":"/Users/you/code/app","reported_at":"2026-12-07T18:02:11Z","chosen":true,"trusted":true,"rule":"codex","command":["codex","resume","019a2f7e-5b1c-7d3e-9f40-6a8b2c1d0e57"]}]}
```

对于裸程序名（上述情况 3），Rex 会在该程序启动时的 `PATH` 中查找该名称。Rex 会记录进程创建时的环境变量，并使用该环境进行查找。

`PATH` 中非绝对路径的条目（例如 `.`）会被跳过。在 Windows 上，查找过程会像 `cmd.exe` 一样尝试 `PATHEXT`，但绝不会查找当前目录。通过 [`detect` 规则](/customize/resume-rules#detecting-programs)发现的程序也按相同方式查找。

## 程序未恢复的情况 {#when-a-program-doesnt-resume}

当程序无法恢复时，其所在窗格会像未保存过任何程序一样，在相同目录下恢复为普通的 Shell。以下情况会导致程序未恢复：

- 重启时生效的规则不信任该命令，例如你移除了对应规则，或者移除/丢弃了命令使用的某个参数。
- `init.lua` 在加载完成前发生错误并中止。在配置文件完整加载成功之前，Rex 不会信任任何规则。
- 程序指定了工作目录，但该目录已不存在。
- [保存的程序文件](#restarted-executable-path)已被删除（例如程序已被卸载）或无法再执行。Rex 绝不会回退到仅按程序名查找。
- Rex 已经尝试过恢复同一条保存的程序记录（例如在崩溃之前）。Rex 绝不会重试第二次。
- 你的 Shell 不在 Rex 支持用于启动程序的列表中。
- 当前服务端禁用了程序恢复功能，因为它以 `root` 身份（或在 Windows 上以 `SYSTEM` 身份）运行。

某些程序根本不会被保存，因此在重启后没有任何程序可恢复：

- 该程序运行在另一个非 Shell 的程序下（例如沙箱）。单独重新启动它会绕过沙箱。
- 该次运行没有可供恢复的会话，例如 `claude -p`。
- 你主动退出了该程序。其记录会在退出后约 2 秒被清除。
- 服务端停止时没有任何规则信任它。
- Rex 未能为该程序名找到可信任的可执行文件。详见[重启时的可执行文件路径](#restarted-executable-path)。

## 关闭会话恢复 {#turning-it-off}

如需在不恢复已保存会话的情况下启动服务端，请传入 `--restore=false`：

```sh
rex server run --restore=false
```

此时服务端既不恢复任何会话也不保存任何状态，因此已保存的会话会原封不动地保留，等待下次不带此参数启动时使用。

如需删除已保存的会话，请使用 `--discard` 停止服务端。下次启动时将不会有任何已保存的会话：

```sh
rex server stop --discard
```

如果服务端启动时指定了 `--state-dir`，执行上述命令时也请一并传入。

## 状态存储位置 {#where-state-is-kept}

服务端会将所有会话保存在其状态目录下的 `servers/<id>/snapshot` 中：

| 服务端 | 状态目录 |
| ---------------------------------- | ----------------------------------- |
| Linux、FreeBSD 上的个人服务端 | `~/.local/state/rex`，或 `$XDG_STATE_HOME/rex` |
| macOS 上的个人服务端、Mac 应用 | `~/Library/Application Support/rex` |
| Windows | `%LocalAppData%\rex` |
| 共享服务端 | `/var/lib/rex`，在 FreeBSD 上为 `/var/db/rex` |
| `rex server run --state-dir DIR` | `DIR` |

在 Linux、macOS 和 FreeBSD 上，只有运行服务端的账户可以读取这些保存的文件。文件权限为 `0600`，目录权限为 `0700`。在共享服务端上，该账户为 `rex`。

**保存的命令可能包含敏感信息。** Rex 会以明文保存重启时要执行的命令，以及规则保留的每一个参数（例如传给 Claude Code 的系统提示词）。未来在有可用密钥存储来源的环境中，我们计划对这些文件进行加密。

## 调试 {#debugging}

如需查看某个终端在重启时会恢复什么内容，可以在该终端内部列出其记录：

```sh
rex block call -b "$REX_BLOCK" program_resume_records
```

```json
{"records":[{"owner":{"pid":96556,"name":"2.1.332"},"program":"claude","program_path":"/Users/you/.local/bin/claude","cwd":"/Users/you/Developer/superlogical/rex-docs","reported_at":"2026-11-25T22:31:28Z","chosen":true,"trusted":true,"rule":"claude","command":["claude","--resume","4394937c-b07a-4bd5-b6d0-034e7091ff1f","--model","opus"]}]}
```

`chosen` 表示重启时会选中恢复的那条记录，`trusted` 表示是否有规则信任该记录。对于受信任的记录，`command` 就是重启时实际执行的命令。如果程序上报了不同的内容（例如包含了规则丢弃的参数），记录中还会包含 `reported_command`，即程序原始上报的命令。`program_path` 是该命令的程序在[重启时实际运行的文件](#restarted-executable-path)。

不受信任的记录会改为包含 `untrusted_reason` 字段：

| 原因 | 含义 |
| ------------------- | ------------------------------------------------------------ |
| `no_rule` | 没有任何规则匹配该命令。 |
| `dir_not_allowed` | 程序运行在规则允许的目录之外。 |
| `flag_not_listed` | 程序启动时附带了规则未列出的参数。 |
| `flag_value` | 规则列出的某个参数的值不符合规则要求。 |
| `word_excepted` | 程序启动时使用了规则中 `except` 排除的子命令，例如 `crush run` 中的 `run`。 |
| `extra_argument` | 检测到的程序命令行包含规则未指定的额外参数。 |
| `flags_differ` | 命令超出了不含参数的规则范围，或者已保存的命令包含规则现在要求丢弃的参数。 |
| `program_differs` | 上报的进程并非该命令启动的程序，或者上报的路径指向了另一个文件。 |
| `program_not_found` | 程序的 `PATH` 中的所有绝对路径条目均不包含该程序。 |
| `program_in_dir` | `PATH` 为该程序找到的所有文件都位于其当前运行目录内，且都不是正在运行的进程文件。 |
| `wrapped` | 程序运行在另一个非 Shell 的程序之下。 |
| `launch_unreadable` | Rex 无法读取该程序的启动方式。 |
| `config_incomplete` | `init.lua` 在加载完成前发生错误并中止。 |

如果返回空列表，则表示该终端内没有程序上报过恢复信息，或者之前上报的程序已经退出。

重启后，服务端日志会记录它对每个已保存程序的处理结果。日志只会记录程序名称，绝不会记录完整命令：

```
2026/11/25 14:36:10 INFO  terminal: resuming saved program command="rex server run" program=claude rule=claude
2026/11/25 14:38:27 INFO  terminal: not resuming saved program, starting a shell command="rex server run" program=claude reason=not_trusted trust_reason=no_rule rule=""
```

`reason` 的取值包括 `not_trusted`、`settings_incomplete`、`dir_gone`、`program_gone`、`program_unusable`、`already_tried`、`shell_unsupported`、`program_resume_off` 或 `unknown_source`（表示是由较新版本的 Rex 以当前版本无法校验的方式保存的）。`program_gone` 表示保存的程序文件已不存在（通常是由于程序已被卸载），`program_unusable` 表示文件存在但无法执行。从未被保存的程序不会写入任何日志。

对于由 `rex server start` 或 Mac 应用启动的服务端，请使用 `rex server logs` 查看日志。对于 systemd 用户服务，请运行 `journalctl --user -u rex`。共享服务端请参阅[日志](/linux/shared-server#logs)，Windows 上请参阅[日志](/windows/running#logs)。
