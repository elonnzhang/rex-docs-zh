---
title: "自定义动作"
canonical_url: https://www.superlogical.com/rex/docs/customize/actions
---

# 自定义动作

自定义动作是在[配置文件](/customize/config)中使用 `rex.action` 定义的具名 Lua 函数。定义完成后，它的工作方式与内置动作完全相同：可以绑定到按键，会出现在命令面板中，也可以通过 CLI 运行。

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

rex.bind("shift+cmd+n", "scratch")
```

修改文件后运行 `rex config reload`，该动作即可生效。随后按 <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>N</kbd>，在命令面板中搜索 "Open Scratch Window"，或通过 CLI 运行它：

```sh
rex do scratch
```

## 定义动作 {#defining-an-action}

`rex.action` 接受一个表。`name`、`title` 和 `run` 为必填项。

| 字段 | 说明 |
| --- | --- |
| `name` | 在 `rex.bind` 和 CLI 中引用该动作的名称。仅限小写字母、数字和下划线。 |
| `title` | 在命令面板和菜单中显示的文本。 |
| `run` | 运行该动作时调用的函数。 |
| `description` | 用于命令面板的详细说明。 |
| `category` | 命令面板中的分组。默认为 `Actions`。 |
| `keywords` | 命令面板搜索时应匹配的额外关键词。 |
| `args` | 动作接受的参数。参见[参数](#arguments)。 |
| `repeats` | 设为 `true` 时，按住按键期间会重复执行该动作。 |

自定义动作的名称不能包含点号。像 `pane.split` 这样带点号的名称属于客户端和区块。所有自定义动作都不含点号。这种简洁的视觉约定便于分辨某个动作的来源。

如果两次定义了相同的名称，系统会报告警告，且以后面的定义为准。

## 参数 {#arguments}

`args` 用于声明动作接受的每个参数及其类型。末尾的 `?` 将参数标记为可选：

```lua
rex.action{
  name  = "dev_layout",
  title = "Open Dev Layout",
  args  = { file = "string", ratio = "number?" },
  run   = function(ctx, args)
    local shell = "com.superlogical.terminal.shell"
    local w, err = rex.session.new_window{
      layout = rex.layout.horizontal(args.ratio or 0.5,
        rex.layout.block{ flavor = shell },
        rex.layout.block{
          flavor  = shell,
          options = { command = { "tail", "-f", args.file } },
        }),
    }
    if err ~= nil then error(err, 0) end
    return { window_id = w.window_id }
  end,
}
```

支持的类型有 `string`、`number`、`integer`、`boolean`、`object`、`array` 和 `any`。

声明参数可以让 Rex 在动作运行前捕获错误。如果按键绑定传入了拼写错误或类型不符的参数，客户端加载按键映射时会报告警告；通过 CLI 运行时则会直接拒绝：

```
$ rex do dev_layout file=app.log bogus=1
Error: no argument named "bogus"; the action takes file, ratio?
```

未声明 `args` 的动作会接受任何参数。

如果需要更精细的控制，`args` 也可以是写成 Lua 表形式的 [JSON Schema](https://json-schema.org)。包含 `type` 键的表会被视为 schema，并按原样使用。

## Run 函数 {#the-run-function}

`run` 调用时会收到两个表：`ctx` 描述动作运行的上下文，`args` 保存传入的参数。即使没有传入任何参数，`args` 始终是一个表。

| 字段 | 说明 |
| --- | --- |
| `ctx.session_id` | 该动作作用的会话。 |
| `ctx.block_id` | 该动作作用的区块，通常是当前聚焦的区块。 |
| `ctx.client_id` | 发起该动作的客户端。 |
| `ctx.origin` | 动作的触发来源：`key`、`palette`、`api` 或 `script`。CLI 会上报为 `api`。 |
| `ctx.server` | 当拥有该会话的服务端不是执行动作的服务端时，表示该服务端。 |

当 Rex 不知道某个字段的值时，该字段将不存在。

`run` 内部的 Rex API 调用默认作用于当前动作所在的会话，因此本页示例均未传递 `session_id`。作用于单个区块的调用（例如 `rex.session.set_block_label`）仍然需要传递 `block_id`。可传递 `ctx.block_id` 以操作当前聚焦的区块。完整的调用列表请参见 [Lua API 参考](/reference/lua)。

### 错误 {#errors}

API 调用失败不会终止函数执行，而是返回 `nil` 和错误消息，因此当结果至关重要时请检查第二个返回值：

```lua
local w, err = rex.session.new_window{ layout = layout }
if err ~= nil then error(err, 0) end
```

使用 `error` 抛出错误会使动作执行失败，并将错误消息报告给调用方。

你也可以抛出一个包含 `message` 字段的表，以便使用 `pcall` 捕获它的 Lua 代码能同时获取其他字段：

```lua
error({ code = "no_plan", message = "no plan named demo" })
```

该动作会以 `no plan named demo` 失败。不包含 `message` 字段的表会以 `(error object is a table value)` 失败。

### 返回值 {#return-values}

`run` 返回的任何内容都会作为该动作的结果，CLI 会将其打印为 JSON：

```
$ rex do dev_layout file=app.log
{"window_id":"window:01a10dd6-ce31-760a-a9e5-c273c73fdd7e"}
```

不返回值，或返回 `nil`、`true`，均表示没有结果。

## 运行动作 {#running-an-action}

**通过按键运行。** 像内置动作一样按名称绑定。参见[键盘快捷键](/customize/keyboard-shortcuts)。

```lua
rex.bind("shift+cmd+l", "dev_layout", { file = "app.log" })
```

**通过命令面板运行。** 搜索动作的标题。

**通过 CLI 运行。** 使用 `rex do`，加上动作名称和以 `key=value` 形式传递的参数。添加 `--json` 可获得格式化输出。

```sh
rex do dev_layout file=app.log ratio=0.3
```

`rex actions` 会列出服务端已加载的自定义动作。

## 调用其他动作 {#calling-other-actions}

`rex.invoke` 可以在 `run` 内部运行另一个自定义动作并返回其结果。它会沿用同一个会话、区块和客户端。

```lua
rex.action{
  name  = "dev_layout_main",
  title = "Open Dev Layout for app.log",
  run   = function(ctx, args)
    local result, err = rex.invoke("dev_layout", {
      file = "app.log",
    })
    if err ~= nil then error(err, 0) end
    return result
  end,
}
```

`rex.client.queue` 会请求发起该动作的客户端执行其自身的一个动作，例如关闭命令面板或缩放窗格。入队的动作会在 `run` 返回后按顺序执行；如果 `run` 失败，这些动作会被丢弃。

```lua
rex.action{
  name  = "focus_mode",
  title = "Focus Mode",
  run   = function(ctx, args)
    rex.client.queue("pane.zoom")
    rex.client.queue("client.sidebar.toggle")
  end,
}
```

`rex.client.queue` 需要有客户端才能运行，因此当通过 CLI 运行动作且找不到客户端时，它会抛出错误。另外，应用也仅在设置中开启“远程控制”（Remote Control）时才接受来自 CLI 的动作。

## 运行命令 {#running-commands}

`rex.exec` 会运行一条命令，并返回其输出和退出状态：

```lua
rex.action{
  name  = "pull_dotfiles",
  title = "Pull Dotfiles",
  run   = function(ctx, args)
    local r, err = rex.exec(
      { "git", "pull", "--ff-only" },
      { cwd = os.getenv("HOME") .. "/dotfiles", timeout = 20 })
    if r == nil then error(err, 0) end
    if not r.ok then error(r.stderr, 0) end
    return { output = r.stdout }
  end,
}
```

`exec` 中的命令会在执行 Lua 的位置运行。在 `rex.action` 中，那就是定义该动作的配置文件所在的机器。如果要在动作所属会话的主机上运行命令，请改用 [`rex.exec.session`](/reference/lua#rexexecsessionargv-opts)。

在动作等待命令完成期间，服务端仍会继续处理按键和其他动作，因此慢命令不会阻塞其他操作。该动作仍有 30 秒的完成时限，并且它启动的任何命令都会在动作返回时被停止。如果希望命令继续运行，请使用 [`rex.exec.start`](/reference/lua#rexexecstartargv-opts) 并设置 `detach = true`。

[Lua 脚本](/automate/lua-scripts#running-commands)更详细地介绍了 `rex.exec`。

## 重载前试用动作 {#trying-an-action-before-reloading}

`rex do` 可以直接加载一个文件并运行其中的某个动作，而不会影响当前正在运行的配置。只需传入文件路径，并用 `--action` 指定动作名称：

```sh
rex do ~/.config/rex/init.lua --action dev_layout file=app.log
```

这是一种快速迭代动作的方法。该动作会针对你运行命令时所在的会话真实执行。

## 请求输入 {#asking-for-input}

动作可以在执行途中暂停，并在命令面板中以文本框或选择列表的形式向用户提问。参见[自定义界面](/customize/custom-ui)。
