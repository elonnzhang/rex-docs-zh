---
title: "事件"
canonical_url: https://www.superlogical.com/rex/docs/reference/events
---

# 事件

每当状态发生变化时，Rex 都会发出事件：窗口打开、终端切换目录、程序退出、会话被销毁等。事件可以在 Lua 中使用 [`rex.on` 和 `rex.wait`](/automate/lua-events) 处理，也可以通过 CLI 使用 `rex events` 实时输出。

事件来自三个来源：

| 类型 | 描述 | Lua 名称 |
| --- | --- | --- |
| [会话事件](#session-events) | 单个会话中的窗口、区块和客户端变更。 | 事件自身的类型名，例如 `block_closed`。 |
| [终端事件](#terminal-events) | 终端报告的各类事项。 | `terminal.` 加上事件名，例如 `terminal.bell`。 |
| [服务端事件](#server-events) | 整个服务端层面的变更。 | 事件自身的类型名，例如 `session_created`。 |

## Lua 中的事件 {#events-in-lua}

事件处理函数被调用时会传入 `ctx` 和 `ev`。本页为每个事件列出的字段都可以直接从 `ev` 上读取：

```lua
rex.on("terminal.child_exited", function(ctx, ev)
  print(ctx.block_id, ev.exit_code)
end)
```

每个 `ev` 还包含以下字段：

| 字段 | 描述 |
| --- | --- |
| `ev.type` | 事件的类型。对于所有终端事件，该值都是 `block_event`。 |
| `ev.session_id` | 事件所属的会话 ID。大多数服务端事件不包含此字段。 |
| `ev.payload` | 该事件自身字段组成的独立表。 |

终端事件以及其他所有区块事件还会额外包含：

| 字段 | 描述 |
| --- | --- |
| `ev.block_id` | 产生该事件的区块 ID。 |
| `ev.creator_name` | 区块类型名，例如 `com.superlogical.terminal`。 |
| `ev.name` | 不带创建者前缀的事件名，例如 `bell`。 |

`ctx.session_id` 和 `ctx.block_id` 保存相同的 ID，并且是处理函数中 API 调用的默认目标。

注册 `block_event` 可以接收所有区块产生的所有事件，然后通过 `ev.creator_name` 和 `ev.name` 区分它们。

## 会话事件 {#session-events}

这些事件描述单个会话。脚本会接收其目标会话的这些事件；如果传入 `--all`，则会接收所有会话的这些事件。

| 事件 | 触发时机 | 字段 |
| --- | --- | --- |
| `window_created` | 创建了窗口。 | `window_id`, `label` |
| `window_closed` | 关闭了窗口。 | `window_id` |
| `window_label_changed` | 窗口被重命名。 | `window_id`, `label` |
| `active_window_changed` | 另一个窗口成为当前活动窗口。 | `window_id` |
| `block_created` | 创建了区块。 | `block_id`, `creator_name`, `flavor`, `label` |
| `block_closed` | 关闭了区块。 | `block_id`, `creator_name`, `flavor`, `label`, `reason` |
| `block_owner_changed` | 区块的所有者发生变化。 | `block_id`, `owner`, `previous`, `reason` |
| `session_label_changed` | 会话被重命名。 | `label` |
| `session_view_changed` | 会话布局发生任何变化。 | `revision` |
| `client_connected` | 客户端附加到会话。 | `client_id`, `principal`, `connected_at` |
| `client_disconnected` | 客户端与会话分离。 | `client_id`, `principal` |
| `client_connection_changed` | 已附加客户端的连接断开或恢复。 | `client_id`, `principal`, `connection_state` |
| `creator_changed` | 会话可创建的区块类型发生变化。 | |

`session_view_changed` 几乎会跟随此表中的所有其他事件一起触发，因为大多数事件都会改变布局。你可以处理它以响应任何结构性变化，并调用 `rex.session.view` 获取新布局。

在 `block_closed` 中，`label` 是区块关闭前的标签。`reason` 在客户端关闭区块、其浮动层或窗口时为 `request`；在区块自行关闭时（如终端中的程序退出）为 `exit`；在会话被销毁或服务端停止时为 `session`。较新的服务端可能会增加更多原因值，因此遇到未知值时应按 `request` 处理。较旧的服务端在 `block_created` 和 `block_closed` 这两个事件中仅发送 `block_id`。

在 `block_owner_changed` 中，`owner` 和 `previous` 是客户端 ID，没有所有者时对应字段不存在。`reason` 为 `create`、`take`、`request`、`disown`、`lost`、`disconnect` 或 `restore`。较新的服务端可能会增加更多原因值。区块关闭时不会触发此事件。

## 终端事件 {#terminal-events}

这些事件来自终端区块。在 Lua 中，可以写作 `terminal.` 加上事件名，或者使用完整名称 `com.superlogical.terminal.` 加上事件名。

| 事件 | 触发时机 | 字段 |
| --- | --- | --- |
| `terminal.child_exited` | 终端中的程序退出。 | `exit_code`，以及非零退出时的 `error` |
| `terminal.pwd_changed` | 程序报告了新的工作目录。 | `pwd`, `owner` |
| `terminal.title_changed` | 终端标题发生变化。 | `title`, `owner` |
| `terminal.bell` | 终端收到响铃字符。 | |
| `terminal.process_changed` | 前台进程发生变化。 | `generation`, `foreground`, `ancestors` |
| `terminal.ports_changed` | 终端内程序监听的 TCP 端口发生变化。 | `status`, `ports`, `processes` |
| `terminal.size_changed` | 终端尺寸发生变化。 | `columns`, `rows`, `cell_width_px`, `cell_height_px`, `owner`, `principal` |
| `terminal.selection_copied` | 你用鼠标完成文本选择。 | `text`, `id`, `bytes` |
| `terminal.url_clicked` | 你点击了程序输出的链接。 | `url` |
| `terminal.desktop_notification` | 程序请求发送桌面通知。 | `title`, `body` |
| `terminal.progress_report` | 程序报告进度。 | `state`, `progress` |
| `terminal.clipboard_written` | 程序写入剪贴板。 | `text` |
| `terminal.program_status_changed` | 程序报告或更新其状态。 | `id`, `record`, `reason` |
| `terminal.program_status_removed` | 程序状态记录被移除。 | `ids`, `reason` |
| `terminal.program_resume_changed` | 终端的程序恢复记录发生变化。 | `records`, `reason` |

关于这些事件的几点说明：

- `terminal.child_exited` 针对的是终端最初启动的程序（通常是你的 shell）。它不会在 shell 中每运行一条命令时都触发。使用 `command` 启动的终端会在该命令退出时触发它。
- `pwd` 是类似 `file://hostname/Users/you/src` 的 URL，而不是普通路径。只有配置了目录报告的 shell 才会报告此值。
- `owner` 是一个包含作出更改的进程的 `pid` 和 `name` 的表。而在 `terminal.size_changed` 中，它是其尺寸被应用的客户端 ID。
- `foreground` 是描述前台进程的表，包含 `name`、`cwd`、`pid` 等字段。它可能为 `nil`。
- `terminal.ports_changed` 包含完整列表，与终端的 `ports` 方法返回的结果一致。该事件可能需要一秒到几分钟才会到达。
- 当选中内容过大时，`terminal.selection_copied` 中的 `text` 字段会缺失。此时可通过终端的 `blob_read` 方法配合 `id` 读取内容。
- `records` 是终端最新的完整[程序恢复](/build/program-resume)记录列表。每条记录包含 `owner`、`program`、`cwd`、`reported_at`、`chosen`、`trusted`、`rule` 和 `untrusted_reason`，其中值为 false 或空的字段会被省略。记录不包含命令本身，因为命令可能含有敏感信息，而每个监听器都会收到该事件。如需读取命令，请调用终端的 `program_resume_records` [方法](/automate/server-api#block-methods)。
- `terminal.program_resume_changed` 中的 `reason` 为 `report`、`clear`、`rejected`、`owner_exited` 或 `rules_changed`。较新的服务端可能会增加更多原因值。

## 服务端事件 {#server-events}

这些事件描述服务端整体，而非单个会话。在 Lua 中，脚本需要通过 `--all` 运行才能接收到它们。

| 事件 | 触发时机 | 字段 |
| --- | --- | --- |
| `session_created` | 创建了会话。 | `session`，包含 `session_id` 和 `label` 的表 |
| `session_destroyed` | 销毁了会话。 | `session_id` |
| `client_joined` | 客户端连接到服务端。 | `client` |
| `client_left` | 客户端断开与服务端的连接。 | `client_id` |
| `client_changed` | 已连接客户端的详细信息发生变化。 | `client` |
| `keymap_changed` | 重新加载了配置文件。 | `generation`, `hash` |
| `hosts_changed` | 主机列表发生变化。 | `hash` |
| `tailscale_status_changed` | 服务端的 Tailscale 状态发生变化。 | |

`client` 是一个包含客户端 `client_id`、`info`（内含 `kind`、`name`、`platform` 和 `version`）、`principal` 以及 `connected_at` 的表。

## CLI 中的事件 {#events-on-the-cli}

`rex events --json` 会每行输出一个 JSON 对象。每个对象包含一个 `type`，以及保存本页所列字段的 `payload`：

```json
{"type":"session_created","payload":{"session":{"session_id":"session:01a1...","label":"work"}}}
```

会话事件会被包裹在一层 `session_event` 中，其中附带了它所属的会话信息。终端事件还会再包裹一层 `block_event`（以下为便于阅读拆分为多行显示）：

```json
{"type":"session_event","payload":{
  "session_id":"session:01a1...",
  "event":{"type":"block_event","payload":{
    "block_id":"block:01a1...",
    "creator_name":"com.superlogical.terminal",
    "name":"child_exited",
    "payload":{"exit_code":2,"error":"exit status 2"}}}}}
```

Lua 会自动剥离这两层包裹，这也是处理函数可以直接在 `ev` 上读取 `exit_code` 的原因。

`rex events` 输出的内容取决于其作用域：

| 命令 | 输出内容 |
| --- | --- |
| `rex events` | 会话的创建、销毁和变更事件。 |
| `rex events -s SESSION` | 单个会话中的所有事件，包括终端事件。 |
| `rex events --all` | 所有事件，包括客户端的加入和离开。 |

## 未知事件 {#unknown-events}

新版本的 Rex 会增加新的事件和字段。Rex 从不针对固定列表校验事件名称，因此你可以提前为仅在较新服务端上发送的事件注册处理函数。遇到不认识的字段时请忽略它们，而不要因此报错。
