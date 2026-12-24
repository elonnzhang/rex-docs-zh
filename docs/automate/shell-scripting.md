---
title: "Shell 脚本"
canonical_url: https://www.superlogical.com/rex/docs/automate/shell-scripting
---

# Shell 脚本

你也可以在常规 shell 脚本中使用 [`rex` CLI](/automate/cli) 来自动化 Rex 中的一切操作：

```sh
#!/bin/sh
rex new work
rex split -s work -- htop
rex run -s work --label logs -- tail -f app.log
```

如果操作超出连续几条命令的复杂度，建议改用 [Lua 脚本](/automate/lua-scripts)。Lua 可以通过单次服务端连接完成本页中的大部分操作，且无需解析 JSON。不过它无法按名称按键，也无法按标签查找区块，而且读取较长的回滚缓冲区需要多次调用。

## 跟踪 ID {#keeping-track-of-ids}

创建对象的命令在传入 `--json` 时会输出其 ID。保存该 ID 并将其传递给后续命令，这样即使标签发生变化或焦点移动，脚本仍能正常运作。

```
$ rex split --json -- htop
{
  "anchor_block_id": "block:01a10e00-7268-78c6-8b85-86c56d6a53a9",
  "block_ids": [
    "block:01a10e00-729d-7c38-90f7-d6568611b1c4"
  ],
  "split_ids": [
    "split:01a10e00-72ab-7157-b9e0-0d4c2a8a1a68"
  ],
  "revision": 2
}
```

[`jq`](https://jqlang.org) 是提取 ID 最简单的方式：

```sh
block=$(rex split --json -- htop | jq -r '.block_ids[0]')
rex zoom -b "$block"
```

| 命令 | 创建内容 | ID 所在位置 |
| --- | --- | --- |
| `rex new --json` | 包含一个窗口和一个终端的会话 | `.session_id` |
| `rex run --json` | 新窗口中的终端 | `.block_ids[0]`, `.window_id` |
| `rex split --json` | 现有终端旁边的终端 | `.block_ids[0]` |

如果标签是由脚本自己设置的，用标签作为替代也很合适。通过 `--label` 为区块设置标签，然后将其作为目标引用：

```sh
rex split --label logs -- tail -f app.log
rex capture -b logs
```

## 构建布局 {#building-a-layout}

`rex new` 创建会话，`rex run` 向会话添加窗口，`rex split` 拆分现有区块。

```sh
#!/bin/sh
# 打开一个项目：编辑器下方带一个 shell，第二个窗口持续跟踪日志。
rex new api --cwd ~/src/api -- nvim
rex split -s api --split=below --ratio 30 --cwd ~/src/api
rex run -s api --label logs --focus=false -- tail -f ~/src/api/app.log
```

以下选项由 `rex run` 和 `rex split` 共享：

| 选项 | 作用 |
| --- | --- |
| `-- COMMAND` | 运行指定命令，而不是交互式 shell。 |
| `--cwd DIR` | 设置工作目录。 |
| `--label TEXT` | 为新区块设置标签。 |
| `--split DIRECTION` | 将新区块放在锚点区块的 `right`、`left`、`above` 或 `below`。 |
| `--ratio PCT` | 为新区块分配该百分比的分屏比例。 |
| `--focus=false` | 保持焦点在原位置不变。 |
| `--keep-open` | 在命令退出后保持终端打开。 |

命令会在你的登录 shell 环境中运行，因此 `PATH` 会生效，但别名（alias）不会。命令不会经由 shell 解析。如需使用管道或 `&&`，请显式运行 shell：

```sh
rex run -- sh -c 'make build && make test'
```

## 向终端输入 {#typing-into-a-terminal}

`rex send` 向终端输入文本，`rex send-key` 按下按键：

```sh
rex send -b logs 'make test'
rex send-key -b logs enter
```

`rex send` 不会自动为你按下回车。请在它之后紧跟 `rex send-key enter`，或在文本中包含换行符。如需将文本粘贴并按回车作为同一次输入提交，请传入 `--submit`。这对于向将长输入视为粘贴的程序（例如编程代理）提交长提示词同样有效：

```sh
rex send --submit -b logs 'make test'
```

它也可以从标准输入读取内容：

```sh
printf 'make test\n' | rex send -b logs
```

`rex send-key` 使用与[键盘快捷键](/customize/keyboard-shortcuts#writing-keys)相同的按键名称，因此 `rex send-key ctrl+c` 可以中断当前正在运行的程序。

## 读取终端内容 {#reading-a-terminal}

`rex capture` 输出终端的屏幕内容和回滚缓冲区：

```
$ rex capture -b logs --trim
hello from logs
```

| 选项 | 作用 |
| --- | --- |
| `--trim` | 移除末尾空行。 |
| `--unwrap` | 合并被终端自动换行的行。 |
| `--format html` | 以 HTML 格式保留颜色和样式。 |
| `--format vt` | 保留终端的控制序列。 |

每个终端约保留 64 MiB 的回滚缓冲区。在 80 列宽的终端中，这大约相当于 100,000 行纯文本；终端更宽或输出带有样式时，行数会更少。一旦达到上限，最早的行将被丢弃。如需保留长时间运行命令的全部输出，请将其输出重定向到文件。

全屏程序（如编辑器、分页器和许多 TUI 应用）绘制在没有回滚缓冲区的独立屏幕上。当这类程序正在运行时，`rex capture` 仅返回该程序当前显示的内容。程序内部的任何历史记录（例如编辑器的文件内容或聊天应用的早期消息）都保存在程序自身内部。

## 运行命令并等待 {#running-a-command-and-waiting}

为 `rex run` 或 `rex split` 添加 `--wait` 可等待命令执行完毕。随后 `rex` 命令将以该命令自身的退出状态退出：

```sh
if rex run --wait -- make test; then
  echo "tests passed"
fi
```

`rex wait` 可对已经在运行的终端执行相同操作，只需传入其 ID 或标签：

```sh
block=$(rex split --json -- make test | jq -r '.block_ids[0]')
# ... 执行其他操作 ...
rex wait "$block"
echo "make exited with $?"
```

`rex wait` 也接受窗口或会话作为参数，并在其关闭时返回。

使用 `--for` 可在超过一定时间后放弃等待。超时的等待将以状态码 1 退出：

```sh
rex wait --for 10m "$block" || echo "failed or timed out"
```

## 执行动作 {#performing-actions}

`rex do` 按名称执行动作，参数以 `key=value` 形式传入。它既可运行应用内置动作，也可运行配置文件中的[自定义动作](/customize/actions)：

```sh
rex do dev_layout file=app.log
rex do pane.split direction=right
```

诸如 `pane.split` 之类的动作由应用执行，因此应用必须处于运行状态，且其设置中已开启远程控制（Remote Control）。

## 监听事件 {#watching-events}

`rex events` 会实时输出发生的事件，并持续运行直到被中断。使用 `-s` 可跟踪单个会话：

```
$ rex events -s work
14:38:07  block_created         …65951c  session …8f9d5d
14:38:07  session_view_changed  …8f9d5d  revision 11
14:38:07  block_event           …65951c  com.superlogical.terminal.bell {}
```

使用 `--json` 时，它会每行输出一个 JSON 对象，方便配合 `jq` 使用。以下示例会输出每个响铃终端的 ID：

```sh
rex events -s work --json |
  jq -r 'select(.payload.event.payload.name == "bell")
         | .payload.event.payload.block_id'
```

[事件参考](/reference/events#events-on-the-cli)详细描述了 JSON 结构并列出了所有事件。如果需要对事件做出响应而不仅仅是打印它们，使用 [Lua 事件处理器](/automate/lua-events)会比构建管道省事得多。

## 示例：在分屏中运行测试 {#example-run-tests-in-a-split}

该脚本会在当前终端旁边的分屏中运行一条命令。如果命令失败，它会将该分屏缩放至全屏并以失败状态退出。

```sh
#!/bin/sh
# tests.sh
cmd="${1:-make test}"

block=$(rex split --keep-open --focus=false --json -- sh -c "$cmd" |
  jq -r '.block_ids[0]')

if ! rex wait --for 10m "$block"; then
  rex zoom -b "$block" --on
  exit 1
fi
```

```sh
./tests.sh 'go test ./...'
```

对比查看 [Lua 版本的同一脚本](/automate/lua-scripts#example-run-tests-in-a-split)会很有帮助。
