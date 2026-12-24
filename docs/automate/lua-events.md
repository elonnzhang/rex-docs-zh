---
title: "Lua 事件"
canonical_url: https://www.superlogical.com/rex/docs/automate/lua-events
---

# Lua 事件

[Lua 脚本](/automate/lua-scripts)可以保持运行并对 Rex 中发生的事情做出反应：终端切换目录、程序退出、窗口关闭、会话创建。脚本通过 `rex.on` 订阅事件。

```lua
-- label.lua: 以每个终端所在的目录为其命名标签
rex.on("terminal.pwd_changed", function(ctx, ev)
  local dir = ev.pwd:match("([^/]+)/?$")
  rex.session.set_block_label{
    block_id = ctx.block_id,
    label    = dir,
  }
end)
```

```
$ rex do label.lua
listening: 1 handler, session work; Ctrl-C to stop
```

在会话中的任意终端切换目录，其标签就会自动更新。

## 处理函数 {#handlers}

`rex.on` 接受一个事件名称和一个在每次该事件发生时调用的函数：

```lua
rex.on(event, function(ctx, ev)
  -- ...
end)
```

调用了 `rex.on` 的脚本在执行到最后一行时不会退出。`rex do` 会让它持续运行，并在事件到达时逐个调用其处理函数。

处理函数必须在脚本初次运行时注册。之后在处理函数内部调用 `rex.on` 会报错。

`ev` 包含事件的字段，`ctx` 则说明事件发生的位置：

| 字段 | 说明 |
| --- | --- |
| `ctx.session_id` | 事件发生的会话。 |
| `ctx.block_id` | 对于区块事件，事件来自哪个区块。 |
| `ctx.client_id` | 引发事件的客户端。 |
| `ctx.origin` | 目前始终为 `event`。 |

处理函数内部的 API 调用会默认作用于该事件所在的会话，而不是启动脚本时的会话，因此单个处理函数可以同时适用于它监听的每个会话。

## 事件名称 {#event-names}

事件名称有三种类型：

| 名称 | 匹配对象 |
| --- | --- |
| `block_closed`, `window_created`, ... | 按类型匹配的会话或服务端事件。 |
| `terminal.pwd_changed`, `terminal.bell`, ... | 来自区块的某一种事件。 |
| `block_event` | 来自所有区块的所有事件。 |

区块事件由区块类型和事件名通过点号连接而成。`terminal.bell` 是 `com.superlogical.terminal.bell` 的简写，两种写法均可使用。

以下是常见事件：

| 事件 | 触发时机 | `ev` 中的字段 |
| --- | --- | --- |
| `terminal.pwd_changed` | 终端切换目录。 | `pwd`（`file://` URL） |
| `terminal.title_changed` | 终端标题变化。 | `title` |
| `terminal.bell` | 终端响铃。 | |
| `terminal.child_exited` | 终端中的程序退出。 | `exit_code` |
| `block_created`, `block_closed` | 区块被创建或关闭。 | `block_id` |
| `window_created`, `window_closed` | 窗口被创建或关闭。 | `window_id` |
| `session_created`, `session_destroyed` | 会话被创建或销毁。 | |

完整列表请参阅[事件参考](/reference/events)。

Rex 不会对照列表校验事件名称，因此拼写错误不会报错——处理函数会被注册，但永远不会被调用。

## 事件作用域 {#event-scope}

默认情况下，脚本只响应一个会话的事件：运行脚本时所在的会话，或通过 `-s` 指定的会话。

```sh
rex do label.lua            # 当前会话
rex do -s build label.lua   # 标签为 "build" 的会话
```

传入 `--all` 可监听所有会话，包括在脚本启动后新建的会话：

```sh
rex do label.lua --all
```

## 停止运行 {#stopping}

带有处理函数的脚本会一直运行，直到发生以下情况之一：

- 某个处理函数调用 `rex.stop(code)`。`rex do` 会以该状态码退出，省略时以 0 退出。
- 通过 `--for` 指定的时间已耗尽，例如 `--for 10m`。
- 它所监听的会话被销毁。使用 `--all` 运行的脚本不会因此停止。
- 你按下 <kbd>Ctrl</kbd>+<kbd>C</kbd>。

```lua
-- 以首个失败程序的退出状态码退出
rex.on("terminal.child_exited", function(ctx, ev)
  if ev.exit_code ~= 0 then rex.stop(ev.exit_code) end
end)
```

## 处理函数故障 {#handler-failures}

处理函数或[定时器](/automate/lua-scripts#timers)中的错误会被打印出来，脚本会继续运行，这样单个异常事件不会终止长期运行的脚本：

```
Error: watch.lua:7: attempt to index a nil value
```

传入 `--fail-fast` 可改为在第一次失败时以状态码 1 退出。

请记住，失败的 API 调用会返回 `nil` 和错误消息，而不会抛出错误。在关键位置请检查第二个返回值。

## 处理函数还是 `rex.wait` {#handlers-or-rexwait}

[`rex.wait`](/automate/lua-scripts#sleeping-and-waiting) 和 `rex.on` 都可以接收事件，分别适合不同的脚本：

- 当脚本按顺序一步步执行操作时使用 `rex.wait`：启动命令、等待退出，然后根据结果采取行动。
- 当脚本需要在运行期间每次事件发生时都做出响应时使用 `rex.on`。

`rex.wait` 和 `rex.sleep` 也可以在处理函数内部使用。在它们返回之前，不会处理其他事件。

## 在处理函数中使用定时器 {#timers-in-handlers}

需要稍后执行操作的处理函数可以启动一个[定时器](/automate/lua-scripts#timers)并立即返回，而不是通过休眠阻塞其他所有事件。

这非常适合处理集中爆发到达的事件。几乎每次布局更改后都会触发 `session_view_changed`，因此以下代码会在一批更改的最后一次变化过去半秒后调用一次 `export` 函数：

```lua
local pending
rex.on("session_view_changed", function(ctx, ev)
  if pending then pending:cancel() end
  pending = rex.after(0.5, export)
end)
```

定时器的 API 调用默认作用于启动脚本时的会话，而不是事件所在的会话。要作用于事件所在的会话，请把 `ctx.session_id` 一并传进去：

```lua
rex.on("session_view_changed", function(ctx, ev)
  if pending then pending:cancel() end
  pending = rex.after(0.5, function()
    export(ctx.session_id)
  end)
end)
```

## 在配置文件中无效 {#invalid-in-configuration-files}

`rex.on` 仅在通过 `rex do` 运行的脚本中有效。[配置文件](/customize/config)永远不会收到事件，因此在那里注册的处理函数会报告警告且永远不会被调用。

如果要让处理函数一直运行，请在启动会话时启动该脚本，例如在专门为此保留的终端中运行它。

## 示例：响铃时发送通知 {#example-notify-on-bell}

许多程序在完成任务或需要关注时会触发终端响铃。以下脚本会将任意会话中任意终端的响铃转换为包含会话名称的 macOS 通知：

```lua
-- notify.lua
local function notify(title, text)
  rex.exec{
    "osascript", "-e",
    string.format("display notification %q with title %q", text, title),
  }
end

rex.on("terminal.bell", function(ctx, ev)
  local view = rex.session.view{}
  notify("Rex", "Bell in " .. view.label)
end)
```

```sh
rex do notify.lua --all
```

调用 `rex.session.view` 时没有传入 `session_id`，因此它描述的是响铃发生的会话。这正是单个处理函数能够准确指出是哪个会话需要你关注的方式。
