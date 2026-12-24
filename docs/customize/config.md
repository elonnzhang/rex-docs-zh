---
title: "配置文件"
canonical_url: https://www.superlogical.com/rex/docs/customize/config
---

# 配置文件

Rex 的配置使用 [Lua](https://www.lua.org) 编写，保存在单个文件 `init.lua` 中。它用于绑定按键、定义自定义动作、声明你要连接的其他服务端等。它还可以通过 `require` 加载其他 Lua 文件，以便你按自己的方式拆分配置。

Rex 不强制要求任何配置文件，因此你可以直接开始使用 Rex，等有需要修改的地方时再创建配置文件。

## 文件位置 {#file-location}

在 **macOS 和 Linux** 上，如果设置了环境变量 `$XDG_CONFIG_HOME`，配置文件位于 `$XDG_CONFIG_HOME/rex/init.lua`；否则位于 `~/.config/rex/init.lua`。

在 **Windows** 上，配置文件位于 `%AppData%\rex\init.lua`。

将环境变量 `REX_CONFIG` 设为另一个文件的路径即可改用该文件。该环境变量必须在 Rex 服务端进程的环境中设置，因为配置文件由服务端负责读取。

## 快速示例 {#quick-example}

下面是一个只包含一条按键绑定的最小配置示例：

```lua
rex.bind("cmd+d", "pane.split", { direction = "right" })
```

使用 CLI 重新加载配置。已连接的客户端会收到新配置通知，配置将立即生效。Rex 目前不会监听文件变化，因此必须通过 CLI 触发重载。

```sh
rex config reload
```

配置文件由 Rex 服务端读取，因此它位于服务端所在的机器上。`rex config reload` 也必须在该机器上运行，通过远程连接执行会被拒绝。

按下 <kbd>Cmd</kbd>+<kbd>D</kbd>，当前聚焦的窗格就会向右拆分。

[Lua API 参考](/reference/lua)列出了所有可用的 Lua API。

## 设置 {#settings}

`rex.set` 用于设置一项 Rex 配置：

```lua
rex.set("resume.trust.codex", false)
```

设置名称是以点号分隔的键名，方便设置嵌套值。值可以是布尔值、数字、字符串或表（table），具体类型取决于所配置的设置键。

目前设置仅用于[恢复规则](/customize/resume-rules)，但未来版本的 Rex 会使用同一套接口来管理所有通用设置。

如果某项设置在当前版本的 Rex 中不受识别，只会产生警告而不会报错，因此同一份配置文件可以兼容新旧版本。

设置只能在文件加载期间应用。在动作回调中调用 `rex.set` 会报错。

## 校验 {#validation}

`rex config check` 会在不改动任何状态的情况下加载配置文件并报告问题。如果没有问题，它会输出检测到的变更汇总：

```
$ rex config check
path: /Users/you/.config/rex/init.lua
exists: yes
bindings: 8
removals: 0
modes: 1
actions: 0
settings: 0
resume rules: 7
...
```

这两个命令（`rex config check` 和 `rex config reload`）都会打印文件中的错误，并在存在任何错误时以状态码 1 退出。向 `rex config check` 传入路径参数，可以校验你自己的配置文件以外的文件（例如草稿）。

### 校验错误 {#validation-errors}

对 `rex` 函数的错误调用会被跳过，文件中的其余部分仍会继续加载。下面的第 2 行在需要按键字符串的地方传入了一张表：

```lua
rex.bind("cmd+d", "pane.split", { direction = "right" })
rex.bind({ "cmd+k" }, "pane.split")
rex.bind("ctrl+b>c", "window.new")
```

```
$ rex config check
...
bindings: 2
...
error init.lua:2: rex.bind: expected a string, got table
Error: the configuration has errors
```

另外两条绑定仍然会正常工作。

Lua 本身无法通过的错误（例如语法错误）会导致整个文件加载失败。在执行重载时发生此类情况，服务端会保留上一次成功加载时的绑定和动作。

有些错误仅凭配置文件本身无法发现。例如 `pane.split` 是否为真实存在的动作取决于客户端，因为这些动作由客户端提供。`rex keymap` 会向运行中的服务端查询合并后的结果，并报告此类问题。

## 拆分配置 {#splitting-configuration}

使用 `require` 可以加载存放在同一目录下的其他 Lua 文件：

```lua
-- ~/.config/rex/init.lua
require("keys")
```

```lua
-- ~/.config/rex/keys.lua
rex.bind("cmd+d", "pane.split", { direction = "right" })
rex.bind("ctrl+b>c", "window.new")
```

错误报告会附带所在文件的文件名和行号，例如 `keys.lua:2`。

## 执行模型 {#execution-model}

每次加载时，配置文件会从上到下顺序执行。

这种加载时执行用于定义绑定、动作等。它们的回调函数会推迟到实际触发时才执行。在加载时调用诸如列出会话或创建新窗口之类的 Rex API 无法工作，因为 API 调用是代表某个客户端发出的，而加载时不存在客户端。这类调用会被报告为警告，文件中的其余部分仍会继续加载。

示例：

```lua
rex.action{
  name  = "scratch",
  title = "Open Scratch Window",
  run   = function(ctx, args)
    rex.session.new_window{
      layout = rex.layout.block{
        flavor = "com.superlogical.terminal.shell",
      },
    }
  end,
}
```

这段代码定义了 `scratch` 动作，但在通过命令面板、按键绑定等方式实际触发该动作之前，不会执行其中调用 `rex.session.new_window` 的回调函数。

如果想针对正在运行的会话一次性从上到下运行一段 Lua 代码，请单独编写一个脚本并使用 `rex do` 来运行。

## 日志 {#logging}

你可以使用 `rex.log` 向服务端日志写入内容。在加载时或回调函数中（基本上是任何 Lua 代码中）都可以调用它。

```lua
rex.log("hello from init")
```

```
INFO  hello from init command="rex server run" component=config source=init.lua:1
```

日志的输出位置如下：

| 启动方式 | 查看位置 |
| --- | --- |
| Mac 应用或 `rex server start` | `rex server logs --follow` |
| 在终端中运行 `rex server run` | 该终端的标准错误输出（stderr） |
| systemd 用户服务 | `journalctl --user -u rex` |
| `rex.service` 或 `rex.socket` | `journalctl -u rex.service`。请参阅[日志](/linux/shared-server#logs)。 |
| Alpine 上的 OpenRC | `/var/log/rex/server.log` |
| FreeBSD 的 rc.d | syslog，位于 `/var/log/messages` |
| Windows | `rex server logs --follow`。请参阅[日志](/windows/running#logs)。 |

`debug` 级别的日志仅在服务端以调试级别记录日志时才会显示，例如通过 `rex server start --log-level debug` 启动的服务端。

写日志不会阻塞按键处理程序。如果由于任何原因导致写日志耗时过长，该条日志会被静默丢弃。过长的日志行会自动截断。请参阅 [`rex.log`](/reference/lua#rexloglevel-message)。
