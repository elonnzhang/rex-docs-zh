---
title: "Rex Lua API"
canonical_url: https://www.superlogical.com/rex/docs/reference/lua
---

# Rex Lua API

本页列出了 Rex 暴露的完整 Lua API。Rex 自身的 API 全部位于全局 `rex` 表中。Rex 运行 Lua 5.1 并提供完整的标准库，包括 `io`、`os` 和 `require`。唯一的例外是 `io.popen` 和 `os.execute`，调用它们会抛出错误；请改用 [`rex.exec`](#rexexecargv-opts) 来运行命令。此外还提供了一些来自更高版本 Lua 的函数，详见 [Lua 5.1 扩展](#extensions-to-lua-51)。

## 各函数的适用场景 {#where-each-function-works}

Rex 在两个地方运行 Lua：配置文件和脚本。下面的每个函数都会标注其适用的位置：

| 标签 | 描述 |
| --- | --- |
| <span class="api-tag">配置</span> | 在[配置文件](/customize/config)中可用（英文原版标注为 `Config`）。 |
| <span class="api-tag">脚本</span> | 在通过 [`rex do`](/automate/lua-scripts) 运行的脚本中可用（英文原版标注为 `Script`）。 |
| <span class="api-tag">配置 <span class="when">加载时</span></span> | 仅在加载时（文件自上而下运行期间）可用。任一标签都可以这样进一步限定（原版为 `at load`）。 |
| <span class="api-tag">配置 <span class="when">稍后</span></span> | 仅在稍后（动作、绑定到快捷键的函数或事件处理函数内部）可用（原版为 `later`）。 |

凡是不能完全正常使用的情况，都会在函数文档的开头加以说明。


| 函数 | 配置，加载时 | 配置，稍后 | 脚本，加载时 | 脚本，稍后 |
| --- | --- | --- | --- | --- |
| `rex.bind`, `rex.unbind` | 是 | 仅函数 | 无效果 | 无效果 |
| `rex.mode`, `rex.bindings`, `rex.modes` | 是 | 报错 | 无效果 | 报错 |
| `rex.action` | 是 | 报错 | 是 | 报错 |
| `rex.host` | 是 | 报错 | 无效果 | 报错 |
| `rex.set` | 是 | 报错 | 无效果 | 报错 |
| `rex.match.*` | 是 | 是 | 是 | 是 |
| `rex.on` | 警告 | 报错 | 是 | 报错 |
| `rex.call`, `rex.session.*`, `rex.block`, `rex.block.call` | 失败 | 是 | 是 | 是 |
| `rex.invoke` | 警告 | 是 | 是 | 是 |
| `rex.client.queue` | 报错 | 仅动作 | 是 | 是 |
| `rex.client.*` | 失败 | 是 | 是 | 是 |
| `rex.ui.*` | 失败 | 仅动作 | 无效果 | 无效果 |
| `rex.exec`, `rex.exec.start` | 是 | 是 | 是 | 是 |
| `rex.exec.session` | 失败 | 是 | 是 | 是 |
| `rex.layout.*`, `rex.json.*` | 是 | 是 | 是 | 是 |
| `rex.log` | 是 | 是 | 是 | 是 |
| `rex.sleep`, `rex.wait`, `rex.stop` | 缺失 | 缺失 | 是 | 是 |
| `rex.after`, `rex.every` | 缺失 | 缺失 | 是 | 是 |
| `rex.args`, `rex.session_id`, `rex.block_id`, `rex.client_id` | 缺失 | 缺失 | 是 | 是 |
| `rex.profile.*` | 是 | 是 | 是 | 是 |
| `bit`, `utf8`, `buffer`, `__mode` | 是 | 是 | 是 | 是 |
| `string.pack`, `string.unpack`, `string.packsize`, `table.move` | 是 | 是 | 是 | 是 |

- **无效果**表示调用会被接受，但不会产生任何实际作用。脚本中的按键绑定和主机声明永远不会传递给按键映射表或服务端。
- **缺失**表示该名称为 `nil`。调用它会报错，因此同时被配置文件和脚本共享的文件应先检查它是否存在。
- **失败**表示调用返回 `nil` 和一条错误消息，并作为警告报告。

## Lua 的运行位置 {#where-lua-runs}

| Lua | 运行位置 | API 调用发往 |
| --- | --- | --- |
| 配置文件 | 加载该配置文件的服务端所在机器。 | 拥有该动作对应会话的服务端。 |
| 脚本 | 你运行 `rex do` 的机器。 | `rex do` 连接的服务端。 |

即使当前聚焦的会话位于远程主机上，Rex for Mac 和 Rex for Windows 也会在本地客户端上使用各自内置服务端的配置文件来运行所有动作。这与上表所述一致（因为这些内置服务端加载的是它们自己的配置文件），但由于它们与客户端打包在一起，我们在此特别说明。

Rex for iOS 没有内置服务端，因此它会在拥有该会话的服务端上运行动作，并使用该服务端的配置文件。同样，这也符合上表所述。

## 按键绑定 {#key-bindings}

请参阅[键盘快捷键](/customize/keyboard-shortcuts)、[按键序列](/customize/key-sequences)和[按键模式](/customize/key-modes)。

### `rex.bind(key, action[, args])`

按名称将按键绑定到动作。`args` 是传递给动作的可选参数表。

```lua
rex.bind("cmd+d", "pane.split", { direction = "right" })
```

`key` 可以是单个按键、用 `>` 连接的按键序列，或者在两者前面加上模式名和斜杠。

### `rex.bind(key, fn)`

将按键绑定到 Lua 函数，调用方式为 `fn(ctx, ev)`。返回 `true` 可将该按键标记为已处理。不能在按键模式中使用。

`ctx` 与动作的 `run` 函数接收到的表相同，且 `ctx.origin` 被设为 `key`。`ctx.client_id` 是按下该按键的客户端。

`ev.keybinding` 是被按下的按键。对于按键序列，`ev.prefix` 是它之前的按键列表。

### `rex.unbind(key[, target])`

移除当前文件和客户端默认设置中该按键的绑定。返回从当前文件中移除的绑定数量。

`target` 可以是动作名称或函数，用于将移除范围限定为指向该目标的绑定。`rex.unbind("mode/key")` 还会屏蔽该模式下的这个按键。

### `rex.unbind{ mode = name }`

移除整个模式：包括其中的绑定、被屏蔽的按键及其选项。

### `rex.unbind(binding)`

根据 `rex.bindings` 返回的绑定表移除一条绑定。返回 1。

### `rex.mode(name[, options])`

声明一个模式并设置其选项。唯一的选项是 `exclusive`，这是一个默认为 `false` 的布尔值。

### `rex.bindings([filter])`

按顺序返回当前文件及其 `require` 的文件到目前为止创建的所有绑定。`filter` 是可选表，可包含 `key`、`mode` 和 `action` 中的任意字段。

每条绑定都是一个表：

| 字段 | 描述 |
| --- | --- |
| `key` | 不带模式前缀的按键或按键序列。 |
| `mode` | 模式名称，或为 `nil`。 |
| `action` | 动作名称，函数绑定时为 `nil`。 |
| `fn` | 绑定的函数，动作绑定时为 `nil`。 |
| `args` | 参数表，或为 `nil`。 |
| `source` | 绑定的来源位置，例如 `keys.lua:3`。 |

### `rex.modes()`

返回到目前为止声明或绑定过的所有模式，每项是一个包含 `name`、`exclusive` 和 `source` 的表。

## 动作 {#actions}

请参阅[自定义动作](/customize/actions)。

### `rex.action{ ... }` {#rexaction123--125}

定义一个动作。

| 字段 | 类型 | 描述 |
| --- | --- | --- |
| `name` | string | 必填。小写字母、数字和下划线。 |
| `title` | string | 必填。显示在命令面板中。 |
| `run` | function | 必填。以 `run(ctx, args)` 方式调用。 |
| `description` | string | 更详细的说明。 |
| `category` | string | 命令面板中的分组。默认为 `Actions`。 |
| `keywords` | string | 用于搜索的额外关键词。 |
| `args` | table | 参数类型定义或 JSON Schema。 |
| `repeats` | boolean | 按住按键时是否重复执行。 |

`args` 支持的类型有 `string`、`number`、`integer`、`boolean`、`object`、`array` 和 `any`。末尾加 `?` 表示该参数可选。

`ctx` 包含 `session_id`、`block_id`、`client_id`、`origin` 和 `server`。Rex 不知道的字段不会出现在表中。`run` 的返回值即为动作的执行结果。

在 `run` 中抛出的错误会使其消息作为动作失败信息。如果抛出的是一个表，则使用它的 `message` 字段作为失败信息，因此 `error({ code = "no_plan", message = "no plan named demo" })` 会以 `no plan named demo` 失败。没有 `message` 字符串的表会以 `(error object is a table value)` 失败。`pcall` 仍然会返回该表本身。

### `rex.invoke(name[, args])`

运行一个动作并返回其结果，失败时返回 `nil` 和错误消息。当动作抛出一个表时，错误消息为该表的 `message` 字段，规则与 [`rex.action`](#rexaction123--125) 相同。

在配置文件中，只能调用该文件自身定义的动作。在脚本中，如果脚本没有定义该名称，则会交由服务端运行，因此脚本可以调用配置文件中定义的动作。

调用最多可嵌套 16 层。

### `rex.client.queue(name[, args])`

请求客户端执行它自己的动作，例如 `pane.zoom`。

在动作中，入队的动作会在 `run` 返回后按顺序执行；如果 `run` 失败，这些动作会被丢弃。在脚本中，每个动作都会立即执行。

当没有可请求的客户端时，会抛出错误。

## 自定义 UI {#custom-ui}

请参阅[自定义 UI](/customize/custom-ui)。

### `rex.ui.input{ ... }`

在命令面板中向用户请求一行文本输入，并返回用户输入的文本。没有获得回答时，返回 `nil`、原因以及详情。

```lua
local name, why = rex.ui.input{ title = "New branch" }
```

| 选项 | 描述 |
| --- | --- |
| `title` | 必填。提问的标题。 |
| `placeholder` | 输入框为空时显示的提示文本。 |
| `value` | 输入框初始填充的文本，供用户编辑。 |
| `confirm` | 提交选项行的标签文本。 |
| `timeout` | 等待回答的秒数。默认 300，最大 3600。 |

原因可能是 `cancelled`、`timeout`、`no_client`、`unsupported`、`busy` 或 `failed`。详情在 `failed` 时为一句说明，其余情况下为 `nil`。请参阅[没有回答时](/customize/custom-ui#when-there-is-no-answer)。

提示仅在动作的 `run` 及其直接调用的函数内部有效。在其他任何地方都会返回 `nil` 和 `failed`。在通过 `rex do` 运行的脚本中，它总是返回 `nil` 和 `unsupported`。

### `rex.ui.pick{ ... }`

在命令面板中显示一个列表，并返回用户所选项目的 `id`。它接受与 `rex.ui.input` 相同的选项，以及以下选项：

```lua
local fruit = rex.ui.pick{
  title = "Pick a fruit",
  items = { "Apple", "Banana", "Cherry" },
}
```

| 选项 | 描述 |
| --- | --- |
| `items` | 必填。供选择的列表，最多 2,000 项。 |
| `multiple` | 设为 `true` 时允许多选，此时返回 id 列表。 |
| `allow_other` | 设为 `true` 时允许用户直接输入自定义文本回答，此时返回 `{ text = "..." }`。 |

每一项可以是一个表，也可以是一个同时作为 `id` 和 `title` 的字符串：

| 字段 | 描述 |
| --- | --- |
| `id` | 必填。`rex.ui.pick` 为该项返回的值，在列表内唯一。 |
| `title` | 项目的主文本，默认为 `id`。 |
| `subtitle` | 第二行较次要的说明文本。 |
| `icon` | [图标名称](/customize/custom-ui#icons)之一。 |
| `detail` | 显示在行尾的简短文本。 |
| `selected` | 设为 `true` 时该项默认处于选中状态。仅在启用 `multiple` 时有效。 |

## 调用 Rex {#calling-rex}

请参阅[Lua 脚本](/automate/lua-scripts#calling-rex)。

本节中的每个调用都会返回一个结果表，或返回 `nil` 和一条错误消息。除非某一条目另有说明，否则失败不会抛出错误。

### `rex.session.<method>(args)`

调用会话方法。`args` 是一个表。省略 `session_id` 时会自动填入。其他 ID（如 `block_id`）不会自动填入。

```lua
local view, err = rex.session.view{}
```

| 方法 | 描述 |
| --- | --- |
| `view` | 返回会话的窗口、布局和区块信息。 |
| `list_blocks` | 列出所有区块及其当前是已放置还是已分离状态。 |
| `list_clients` | 列出附加到该会话的客户端。 |
| `describe_block` | 返回区块的位置信息及它提供的方法。 |
| `new_window` | 从布局创建一个窗口。 |
| `new_split` | 在现有区块旁创建一个分屏。 |
| `new_block` | 创建一个不放入任何布局的区块。 |
| `new_layer` | 在窗口中创建一个浮动层。 |
| `close_window` | 关闭窗口及其中的所有区块。 |
| `close_layer` | 关闭浮动层及其中的所有区块。 |
| `move_block` | 将区块移动到另一个区块旁的新分屏中。 |
| `swap_blocks` | 交换两个区块的位置。 |
| `detach_block` | 将区块从布局中移除，但不关闭它。 |
| `float_block` | 将平铺区块移入一个新的浮动层中。 |
| `zoom_block` | 切换或设置区块是否占满整个窗口。 |
| `resize_pane` | 移动两个区块之间的分隔边框。 |
| `resize_layer` | 设置浮动层的位置和大小。 |
| `set_layer_state` | 最小化浮动层或将其恢复为正常状态。 |
| `raise_layer`, `lower_layer` | 调整浮动层的堆叠顺序。 |
| `move_window` | 调整窗口在标签页顺序中的位置。 |
| `focus_block` | 聚焦指定区块。 |
| `focus_window` | 聚焦指定窗口。 |
| `focus_direction` | 聚焦指定方向上最近的区块。 |
| `focus_next_pane`, `focus_previous_pane` | 聚焦下一个或上一个窗格。 |
| `focus_next_window`, `focus_previous_window` | 聚焦下一个或上一个窗口。 |
| `set_label` | 设置会话的标签。 |
| `set_window_label` | 设置窗口的标签。 |
| `set_block_label` | 设置区块的标签。 |
| `own_block`, `disown_block` | 为调用方客户端认领区块，或放弃认领。 |
| `attach`, `detach` | 更改脚本接收哪个会话的事件。仅在通过 `rex do` 运行的脚本中有效。 |
| `help` | 描述通过该会话可用的方法。 |

要查看某个方法的参数和返回值，请使用其完整名称运行 `rex api describe`：

```sh
rex api describe session.new_split
```

其他任何名称也会被发送给服务端，因此旧版 `rex do` 运行的脚本仍然可以调用仅在新版服务端上存在的方法。服务端上不存在的名称会抛出错误，并提示你可能想输入的名称：

```lua
rex.session.new_spilt{ direction = "horizontal" }
-- session.new_spilt: no such method. Did you mean new_split?
```

若要尝试调用仅部分服务端支持的方法，请使用 `pcall`。当服务端不支持上表中的某个方法时，它仍会返回 `nil` 和错误消息。

`rex.session` 上的每个名称都是一个函数，因此 `if rex.session.foo then` 总是为真，它不能用来判断服务端是否包含 `foo`。

### `rex.client.<method>(args)`

调用客户端方法，例如 `perform` 或 `inspect`。省略 `client_id` 时会从 `ctx.client_id` 自动填入。

```lua
rex.client.perform{
  action = "client.scroll.lines",
  args   = { count = -5 },
}
```

该调用总是发送给运行当前 Lua 代码的服务端，因为客户端正是连接到该服务端的。服务端上不存在的名称会抛出错误，行为与 `rex.session` 相同。

在没有 `ctx.client_id` 的地方（例如 `terminal.bell` 的事件处理函数中），需要显式传入 `client_id`。否则调用会返回 `nil` 和错误消息。

有些方法（如 `set_label` 和 `undo_close`）总是作用于发送请求的那个客户端。在配置文件中，这就是 `ctx.client_id` 对应的客户端，因此下面的动作会给运行它的客户端设置标签：

```lua
rex.action{
  name  = "label_studio",
  title = "Label Studio",
  run   = function(ctx, args)
    rex.client.set_label{ label = "studio" }
  end,
}
```

通过 `rex do` 运行的脚本本身是一个独立的客户端，因此这些方法在脚本中会返回 `nil` 和错误消息，即使指定了 `-C` 也是如此。接受 `client_id` 的方法（如 `perform`）会作用于 `-C` 指定的客户端。较旧的服务端会拒绝从 Lua 调用 `set_label` 和 `undo_close`。

`rex.client.queue` 是唯一的例外，它不会被发送到服务端。请参阅 [`rex.client.queue`](#rexclientqueuename-args)。

要查看某个方法的参数和返回值，请使用其完整名称运行 `rex api describe`，例如 `client.perform`。

### `rex.call(method[, args])`

按完整名称调用任意服务端方法，包括 `rex.session` 未涵盖的方法。

```lua
local result, err = rex.call("session.list")
```

运行 `rex api list` 可列出所有方法。

`rex.call` 不会自动填入任何 ID。要向区块发送输入事件（如粘贴、按键或滚轮滚动），请调用 `block.event` 并写出所有 ID：

```lua
rex.call("block.event", {
  session_id = rex.session_id,
  block_id   = rex.block_id,
  event      = { type = "paste", payload = { text = "make test" } },
})
```

该事件会直接发送到区块，因此按键绑定不会拦截它。[`block.event`](/reference/api#blockevent) 描述了每种事件类型。

### `rex.block.call(creator, method[, args])`

调用区块上的方法。`creator` 是区块类型的完整名称。省略 `block_id` 时会从当前区块自动填入。

```lua
local terminal = "com.superlogical.terminal"
local title = rex.block.call(terminal, "title", {}).title
```

终端提供的方法如下：

| 方法 | 描述 |
| --- | --- |
| `format` | 以纯文本、HTML 或 VT 序列形式返回屏幕内容。 |
| `process` | 描述终端的子进程和前台进程。 |
| `pwd` | 返回终端最后报告的工作目录。 |
| `title` | 返回终端标题。 |
| `size` | 返回终端以单元格和像素计算的尺寸。 |
| `write` | 将字节写入终端，就像键盘输入一样。 |
| `input` | 在一次写入中发送文本、粘贴和按键。 |
| `reset` | 重置终端。 |
| `clear` | 清除屏幕和回滚缓冲区，保留当前行。 |
| `resize` | 请求调整终端尺寸。 |
| `set_theme` | 替换终端的默认配色。 |
| `program_status` | 返回程序已报告的状态记录。 |
| `program_resume_records` | 返回程序为[程序恢复](/build/program-resume)报告的命令。 |
| `list_dir` | 列出指定路径下的目录。 |
| `ports` | 列出终端内程序监听的 TCP 端口。 |
| `modes` | 列出终端模式及其开关状态。 |
| `input_mode` | 返回终端处理键入输入的方式，例如是否回显。 |
| `clipboard_read` | 读取程序复制到剪贴板的文本。 |
| `blob_read` | 读取因体积过大无法在单次响应或事件中返回的结果。 |
| `upload_begin` | 开始向终端所在机器上传文件。 |
| `download_begin` | 开始从终端所在机器下载文件。 |

`input` 接受一个 `parts` 列表，每项可以是 `text`、`paste` 或 `key`，并在一次写入中发送它们，因此中间不会插入其他输入。在粘贴之后紧跟 `enter`，无论程序是否启用了括号粘贴模式，都可以提交该文本：

```lua
rex.block.call(terminal, "input", {
  parts = { { paste = "make test" }, { key = "enter" } },
})
```

向 `format` 传入 `area` 时，它仅返回终端的一部分内容。下面示例返回不含回滚缓冲区的当前活动屏幕：

```lua
local screen = rex.block.call(terminal, "format", {
  area = { from = { tag = "active", x = 0, y = 0 } },
})
```

较旧的服务端会忽略 `area` 并返回整个终端内容。`rex api describe com.superlogical.terminal.format` 描述了 `area` 接受的位置格式。

### `rex.block([target[, creator]])`

返回单个区块的句柄。在句柄上调用的方法都会发往该区块。

```lua
local tests = rex.block("tests")
tests:write{ data = "make test\r" }
```

省略 `target` 时，它指向当前区块（即 `ctx.block_id` 指定的区块）。如果不存在当前区块，则会抛出错误。

`target` 可以是区块 ID 或 `-b` 接受的任何形式（例如标签）。除完整 ID 外的值仅在创建句柄时查找一次，因此即使之后另一个区块使用了相同标签，句柄仍会指向原来的区块。如果没有匹配的区块，或匹配了多个区块，它会返回 `nil` 和错误消息。

`creator` 是区块类型的完整名称，例如 `com.superlogical.terminal`。指定后，如果该区块不是此类型，句柄上的所有调用都会失败。

句柄包含以下成员：

| 方法 | 描述 |
| --- | --- |
| `b:method(args)` | 调用区块上名为 `method` 的方法，例如 `b:program_status{}`。 |
| `b:close([args])` | 关闭该区块。 |
| `b:event(ev)` | 向该区块发送事件，例如 `{ type = "paste", text = "hi" }`。成功投递时返回 `true`。 |
| `b:call(name[, args])` | 调用区块的 `name` 方法，即使方法名为 `close`、`event` 或 `call` 也可调用。 |
| `b.id` | 该区块的 ID。 |
| `b.session_id` | 该区块所属会话的 ID。 |

每个方法的返回值与 `rex.block.call` 相同。请使用冒号调用方法；使用点号调用（如 `b.write{}`）会抛出错误。

在任何需要区块 ID 的调用参数位置都可以直接传入句柄，例如 `rex.session.focus_block{ block_id = b }`。当 `block_id` 是句柄且调用未指定 `session_id` 时，会自动使用该句柄的会话 ID。句柄放在其他字段中时，只会作为其区块 ID 发送。`rex.call` 不会自动填入任何字段，因此在那里请自行传入 `session_id`。

即使焦点切换，句柄仍保持指向原有区块，因此可以将其保存在变量中供以后使用。`rex.server(label).block` 会返回该服务端上区块的句柄。

### `rex.layout`

用于构建 `new_window`、`new_split` 和 `new_layer` 所需 `layout` 表的函数。它们仅构造表，不会发出任何调用。

| 函数 | 描述 |
| --- | --- |
| `rex.layout.block{ flavor, options }` | 单个区块。`flavor` 指定要创建的类型，例如 `com.superlogical.terminal.shell`。 |
| `rex.layout.horizontal(ratio, a, b)` | 两个布局水平拆分。`ratio` 是分配给 `a` 的比例，取值 0 到 1。 |
| `rex.layout.vertical(ratio, a, b)` | 两个布局垂直拆分。 |

终端支持以下选项：

| 选项 | 描述 |
| --- | --- |
| `command` | 包含要运行的程序及其参数的列表。省略时启动交互式 shell。 |
| `shell` | 要使用的 shell。设为 `none` 时直接启动 `command`。 |
| `cwd` | 工作目录。 |
| `initial_input` | 终端启动后输入其中的文本。 |
| `exit` | `{ on_completion = false }` 会让终端在程序退出后保持打开。 |

## 事件 {#events}

请参阅[Lua 事件](/automate/lua-events)。这些函数仅在通过 `rex do` 运行的脚本中有效。

### `rex.on(event, fn)`

每次发生 `event` 时调用 `fn(ctx, ev)`。`ev` 包含事件字段。`ctx` 与动作的 `run` 函数接收到的表相同，且 `ctx.origin` 被设为 `event`。区块事件会设置 `ctx.block_id`，由客户端触发的事件（如 `client_connected`）会设置 `ctx.client_id`。

[事件参考](/reference/events)列出了所有事件名称。

### `rex.wait(event[, filter][, timeout])`

阻塞直到 `event` 发生，并返回 `ev` 和 `ctx`。如果先经过了 `timeout` 秒，则返回 `nil` 和 `"timeout"`。

`filter` 可以是要求事件匹配的字段表，也可以是返回 `true` 表示匹配的函数 `filter(ev, ctx)`。

表中的字段可以是区块句柄，它会自动匹配该区块的 ID，因此 `{ block_id = pane }` 的效果与 `{ block_id = pane.id }` 相同。函数形式的过滤器则必须与 `pane.id` 比较，因为 Lua 从不认为句柄等于字符串。

### `rex.sleep(seconds)`

阻塞指定秒数，支持小数。

### `rex.stop([code])`

立即结束脚本。`rex do` 会以 `code`（默认为 0）作为退出码退出。

## 主机与其他服务端 {#hosts-and-other-servers}

### `rex.host{ ... }`

声明另一个你要连接的 Rex 服务端。仅限配置文件使用。

| 字段 | 描述 |
| --- | --- |
| `label` | 必填。主机名称。 |
| `endpoints` | 必填。地址列表，按顺序尝试连接。 |
| `endpoint` | 单个地址，用于替代 `endpoints`。 |
| `id` | 稳定 ID，使主机在重命名后仍保持同一身份。 |
| `icon` | 供客户端显示的图标名称。 |

### `rex.servers()`

以列表形式返回当前正在运行的动作或脚本可访问的其他服务端标签。

### `rex.server(label)`

返回一个与 `rex` 具有相同 `session`、`block` 和 `call` 函数的表，但其调用会发往该服务端。传入未知标签会抛出错误。

通过它发出的调用不会自动填入 `session_id` 或 `block_id`。

## 设置 {#settings}

请参阅[设置](/customize/config#settings)和[恢复规则](/customize/resume-rules)。

### `rex.set(key, value)`

将点分键名 `key` 对应的设置设为 `value`。

```lua
rex.set("resume.trust.claude.dir", "~/code")
```

`value` 可以是布尔值、数字、字符串或由它们组成的表。对于保存命名项的设置（例如 `resume.trust`），传入 `false` 会移除对应项。

错误的值会触发错误，未知的键会触发警告。两者都会报告在调用所在行，且文件其余部分仍会继续加载。在脚本中，每次调用都会被检查，但不会产生效果。

### `rex.match.uuid`

匹配 UUID 的匹配器。目前仅用于[恢复规则](/customize/resume-rules#adding-a-rule)。

```lua
rex.match.uuid { prefix = "T-" }
```

该匹配器也可以传入选项表进行调用。不带选项调用（如 `rex.match.uuid()`）与直接写 `rex.match.uuid` 等价。

| 选项 | 描述 |
| --- | --- |
| `prefix` | 在同一参数中紧位于 UUID 之前的固定文本，例如 `T-015d3962-6f9e-45c3-92bc-c7cef5068215` 中的 `T-`。必须完全匹配（区分大小写）。 |

出现未知选项或 `prefix` 不是字符串时，使用它的规则会被忽略，并产生警告。

### `rex.match.id`

匹配标识符的匹配器，标识符定义为 1 到 128 个字母、数字和下划线。目前仅用于[恢复规则](/customize/resume-rules#adding-a-rule)。

它接受与 [`rex.match.uuid`](#rexmatchuuid) 相同的选项，例如 `rex.match.id { prefix = "ses_" }`。

### `rex.match.name`

匹配名称的匹配器，例如 `my-proj`、`1234.tty.host` 或 `deploy/web`。名称由 1 到 255 个字母、数字以及 `_ . - @ : /` 组成，必须以字母、数字或 `_` 开头，且不能包含 `/.`。目前仅用于[恢复规则](/customize/resume-rules#adding-a-rule)。

名称不能是选项标志、绝对路径，也不能是类似 `./x` 或 `../x` 的路径。要匹配文件，请改用会检查文件位置的 [`rex.match.under(dir)`](#rexmatchunderdir)。

它接受与 [`rex.match.uuid`](#rexmatchuuid) 相同的选项。

### `rex.match.any`

匹配任意一个非空且不以 `-` 开头的单个参数。它仅在设置了 `detect = true` 的恢复规则中有效。请参阅[检测程序](/customize/resume-rules#detecting-programs)。

未设置 `detect` 却使用它的规则会被忽略，并产生警告，因为自行报告的程序可以在该位置填入任何内容。

### `rex.match.under(dir)`

匹配位于 `dir` 内部（但不等于 `dir` 本身）的绝对路径。`dir` 可以是绝对路径或以 `~` 开头。目前仅用于[恢复规则](/customize/resume-rules#adding-a-rule)。

在设置了 `detect = true` 的规则中，当相对于程序工作目录的路径拼接后位于 `dir` 内部时，它也能匹配该相对路径。

## 其他函数 {#other-functions}

用于运行命令、定时器、JSON、日志记录和性能分析的函数。请参阅[运行命令](/automate/lua-scripts#running-commands)、[定时器](/automate/lua-scripts#timers)和[性能分析](/automate/lua-scripts#profiling)。

### `rex.exec(argv[, opts])`

运行命令，等待其退出并返回结果表。仅当命令根本未能启动时（例如程序不存在）才返回 `nil` 和错误消息。

```lua
local r, err = rex.exec({ "git", "status", "--short" }, { cwd = dir })
```

`argv` 是字符串列表：首先是程序名，随后是它的每个参数。不会经过 shell 解析，因此参数无需转义引号。不含斜杠的程序名会在命令的 `PATH` 中查找。

`opts` 是可选表：

| 选项 | 描述 |
| --- | --- |
| `cwd` | 工作目录，默认为 Rex 自身的工作目录。 |
| `env` | 要设置的环境变量，例如 `{ GIT_DIR = "/repo/.git" }`。设为 `false` 可移除某变量。 |
| `clear_env` | 设为 `true` 时从空环境启动，`env` 仍然生效。 |
| `stdin` | 写入命令标准输入的字符串。 |
| `timeout` | 超时秒数。超时后会先向命令发送 `SIGTERM`，两秒后再发送 `SIGKILL`。 |
| `stdout`, `stderr` | 设为 `false` 时丢弃对应流。默认两者都会被捕获。 |
| `text` | 设为 `false` 时在 Windows 上保留输出中的 `\r\n`。 |

Rex 不认识的选项会被忽略，并产生警告。

结果表包含：

| 字段 | 描述 |
| --- | --- |
| `code` | 退出状态码；如果被信号终止则为 `-1`。 |
| `signal` | 终止信号的名称（例如 `SIGTERM`），否则为 `nil`。 |
| `stdout`, `stderr` | 命令的输出内容。没有输出时为 `""`。 |
| `timed_out` | 如果因 `timeout` 停止则为 `true`。 |
| `ok` | 如果 `code` 为 0 且未超时则为 `true`。 |

非零退出码仍然作为正常结果返回，而不是错误。请检查 `ok` 字段。

当 `timeout` 停止命令时，也会停止该命令启动的子程序（例如 `git fetch` 运行的 `ssh`）。如果命令自行退出时在后台留下了子程序，则不会停止那些程序。

命令运行在定义它的文件所在的同一台机器上。Rex for Mac 中的动作会在 Mac 上启动命令，即使其会话位于远程主机上。

配置文件中的动作在等待命令时，服务端仍会继续处理按键和其他动作。在其他任何地方，等待都会阻塞脚本。

### `rex.exec.start(argv[, opts])`

启动命令并立即返回句柄而不等待，失败时返回 `nil` 和错误消息。它接受与 `rex.exec` 相同的参数，并增加以下选项：

| 选项 | 描述 |
| --- | --- |
| `stdin` | 设为 `true` 时保持标准输入打开，以供 `h:write` 写入。 |
| `stdout`, `stderr` | 回调函数，每当收到一段输出时被调用。单段内容可能在行中截断。 |
| `detach` | 设为 `true` 时允许命令在启动它的任务结束后继续运行。 |

句柄包含以下成员：

| 方法 | 描述 |
| --- | --- |
| `h:wait([seconds])` | 等待命令退出并返回与 `rex.exec` 相同的结果。若先经过 `seconds` 秒则返回 `nil` 和 `"timeout"`。 |
| `h:write(data)` | 写入标准输入。成功返回 `true`，失败返回 `nil` 和错误消息。 |
| `h:close_stdin()` | 关闭标准输入。 |
| `h:kill([signal])` | 发送信号，默认为 `SIGTERM`。`signal` 可以是名称（如 `SIGINT`）或数字。`SIGTERM`、`SIGINT`、`SIGQUIT` 和 `SIGKILL` 也会转发给该命令启动的子程序。 |
| `h:running()` | 返回命令是否仍在运行。 |
| `h.pid` | 命令的进程 ID。 |

命令的生命周期与其启动任务一致。当动作、事件处理函数或定时器返回，或者配置文件加载完成时，Rex 会停止它启动的命令及其子程序。在通过 `rex do` 运行的脚本中，顶层启动的命令会一直运行到整个脚本结束。使用 `detach = true` 启动的命令永远不会被这种方式停止。

### `rex.exec.session(argv[, opts])`

在会话所在主机上运行命令，等待其退出并返回结果表。仅当命令根本未能启动时（例如没有可运行它的会话）才返回 `nil` 和错误消息。

```lua
local r, err = rex.exec.session(
  { "git", "branch", "--show-current" }, { block = ctx.block_id })
```

Rex 会在会话中创建一个终端来运行该命令，并在命令退出后关闭它。该终端不会被放入任何窗口。命令在会话所在的位置执行（即使是远程主机），并使用与你的 shell 相同的 `PATH` 查找程序。shell 启动文件或提示符钩子输出的任何内容（如每日消息 MOTD）都不会包含在 `output` 中。

`opts` 是可选表：

| 选项 | 描述 |
| --- | --- |
| `cwd` | 工作目录，默认为你的主目录。 |
| `block` | 一个终端（例如 `ctx.block_id`）。命令会在该终端中运行程序的工作目录下启动。两者同时设置时 `cwd` 优先。 |
| `env` | 要设置的环境变量，规则同 `rex.exec`。设为 `false` 可移除变量。它们优先级高于 shell 启动文件。 |
| `interactive` | 设为 `true` 时还会读取 shell 的交互式启动文件（如 `~/.zshrc`）并运行提示符钩子。 |
| `timeout` | 等待命令退出的秒数，默认 10。 |
| `max_bytes` | 返回输出的最大字节数。 |

结果表包含：

| 字段 | 描述 |
| --- | --- |
| `code` | 退出状态码；如果被信号终止或超时则为 `-1`。 |
| `output` | 命令输出的内容（按终端显示形式，不含颜色）。 |
| `timed_out` | 如果因 `timeout` 停止则为 `true`。 |
| `truncated` | 如果 `output` 在 `max_bytes` 处被截断则为 `true`。 |
| `ok` | 如果 `code` 为 0 且未超时则为 `true`。 |

命令看到的是终端而不是管道。除非 `env` 显式设置了 `PAGER` 和 `GIT_PAGER`，否则 Rex 会将它们设为 `cat`，这样 `git log` 就不会停在分页器中等待。在终端中仍会分列输出的程序依然如此，因此若需每行一个名称请使用 `ls -1`。`output` 仅包含终端回滚缓冲区所能保留的内容，因此非常大的输出会丢失开头部分。

在本地服务端上，一次调用大约需要 70 ms。对于位于远程主机上的会话，它内部进行的若干次 API 调用每次都会增加一次往返延迟。它的等待行为与 `rex.exec` 相同。

### `rex.after(seconds, fn)`

在 `seconds` 秒后调用一次 `fn(ctx)`，并返回一个拥有与 [`rex.every`](#rexeveryseconds-fn) 相同方法的定时器。`seconds` 可以为 0 或小数。

`ctx` 与动作的 `run` 函数接收到的表相同，且 `ctx.origin` 被设为 `timer`。API 调用默认以脚本的会话和区块为目标。

### `rex.every(seconds, fn)`

每隔 `seconds` 秒调用一次 `fn(ctx)`，直到定时器被取消，并返回一个定时器。`seconds` 必须大于 0。

如果触发时脚本仍在忙，则会在脚本空闲后运行一次 `fn`，并丢弃期间错过的触发。

定时器包含两个方法：

| 方法 | 描述 |
| --- | --- |
| `t:cancel()` | 停止定时器。 |
| `t:active()` | 在定时器被取消或最后一次触发完成之前返回 `true`。 |

`fn` 中发生的错误会被报告，但定时器会继续运行。一个脚本同时最多可拥有 1,024 个定时器；再多创建一个会使脚本以状态码 1 终止。

### `rex.json.encode(value[, opts])`

将 Lua 值编码为 JSON 文本，失败时返回 `nil` 和错误消息。设置 `opts.indent = true` 会使用两个空格进行缩进。

```lua
local text = rex.json.encode({ name = "work", panes = { 1, 2 } })
```

表的转换规则与 API 调用一致：键为 1 到 n 的表会变成数组，其他任何表（包括空表）都会变成对象。函数或自引用表无法编码。

### `rex.json.decode(text)`

将 JSON 文本解码为 Lua 值，失败时返回 `nil` 和错误消息。`null` 会转换为 `nil`，数组中的 `null` 会被丢弃。

### `rex.log([level, ]message)`

写入一条日志消息。`level` 可以是 `debug`、`info`、`warn` 或 `error`，默认为 `info`。在脚本中，消息会直接打印到终端。

在配置文件中，该行会写入[服务端日志](/customize/config#logging)，并以调用所在行作为 `source`：

```lua
rex.log("hello from init")
```

```
INFO  hello from init command="rex server run" component=config source=init.lua:1
```

传入两个或更多参数时，仅当第一个参数恰好是上述四个级别之一时才会将其作为日志级别。否则它会被当作消息的一部分并以 `info` 级别记录，因此 `rex.log("deploy", id)` 会记录以制表符连接的 `deploy` 和 `id`。

对于配置文件，服务端允许突发写入 200 行，之后每秒允许 20 行，多余的行会被丢弃并记录一条 `dropped N lines` 警告。每行最多 4 KiB，超出部分以 `… (N more bytes)` 结尾。换行符会被写成 `\n`，因此一次调用始终对应一行。`rex.log` 永远不会阻塞按键处理。

### `rex.profile.start([opts])`

启动性能分析（profile），用于测量正在运行的 Lua 代码将时间花在何处。调用 [`rex.profile.stop`](#rexprofilestop) 结束分析并返回结果。

```lua
rex.profile.start()
for i = 1, 1000 do build_labels() end
rex.log(rex.profile.stop())
```

分析大约每毫秒检查一次当前正在执行的代码行，每次检查称为一次采样（sample）。`opts.interval` 设置两次采样之间的平均间隔时间（单位为秒），默认为 0.001，小于 0.0001 的值会按 0.0001 处理。

性能分析会覆盖在它停止前脚本或配置文件运行的所有内容，包括事件处理函数、定时器以及其他动作。如果脚本结束或配置文件先重新加载，分析结果会丢失。同一时间只能运行一个性能分析，再次启动会抛出错误。

### `rex.profile.stop()`

结束性能分析并以表的形式返回结果；若当前没有正在运行的分析则返回 `nil`。`print` 和 `rex.log` 会以文本形式显示该表，按耗时从高到低最多列出 20 行代码：

```
412 samples in 0.42 s, each for 1 ms
 71.4%    294.0 ms  /Users/you/labels.lua:42
 20.1%     83.0 ms  /Users/you/labels.lua:47
```

分析结果表包含：

| 字段 | 描述 |
| --- | --- |
| `duration` | 从开始到停止经过的秒数。 |
| `interval` | 每次采样代表的秒数。 |
| `samples` | 总共采集的采样次数。 |
| `dropped` | 因缓冲区已满而未记录行号的采样次数。 |
| `lines` | 采集到样本的代码行列表，按耗时降序排列。每项包含 `source`、`line` 和 `samples`。 |
| `functions` | 采集到样本的函数列表，按 `self` 降序排列。 |

每个函数项是一个表：

| 字段 | 描述 |
| --- | --- |
| `name` | 函数名称，与错误回溯中的格式一致。 |
| `source`, `line` | 函数的起始位置。对于不在任何函数中的顶层代码，`line` 为 0。 |
| `self` | 在该函数自身内部采集到的采样次数。 |
| `total` | 在该函数及其调用的其他函数内部采集到的采样次数。 |

将采样次数乘以 `interval` 即可得到以秒为单位的时间。

调用 Lua 或 Rex 内置函数的时间会计入发起调用的代码行。花在等待上的时间（如 `rex.sleep`、`rex.exec` 或服务端调用）不计入在内。较小的采样数不够可靠，因此在比较只有少量采样的代码行之前，请至少分析一秒钟的工作量。

在配置文件中，`rex.log` 会将整个分析结果写成一行。你可以逐行记录以保持可读性：

```lua
for line in tostring(rex.profile.stop()):gmatch("[^\n]+") do
  rex.log(line)
end
```

## 脚本值 {#script-values}

仅在通过 `rex do` 运行的脚本中设置。

| 值 | 描述 |
| --- | --- |
| `rex.args` | 脚本的参数表。未传参数时为空表。 |
| `rex.session_id` | 脚本运行的会话 ID。 |
| `rex.block_id` | 脚本运行的区块 ID，或为 `nil`。 |
| `rex.client_id` | 通过 [`-C`](/automate/cli#command-targets) 或 `REX_CLIENT` 指定的客户端 ID，或为 `nil`。 |

## Lua 5.1 扩展 {#extensions-to-lua-51}

Rex 实现的是 Lua 5.1，但我们引入了一些来自更高版本 Lua、LuaJIT 和 Luau 的函数。它们是全局变量，而非 `rex` 表的成员；除非某一条目另有说明，否则其行为与原来源一致。

### `bit`

来自 LuaJIT 的 32 位整数位运算函数。

```lua
local red = bit.band(bit.rshift(0x12abcd, 16), 0xff)   -- 0x12
```

| 函数 | 描述 |
| --- | --- |
| `bit.band(a, ...)`, `bit.bor(a, ...)`, `bit.bxor(a, ...)` | 对数字执行按位与、按位或和按位异或。 |
| `bit.bnot(a)` | 按位取反。 |
| `bit.lshift(a, n)`, `bit.rshift(a, n)` | 左移或逻辑右移 `n` 位（高位补零）。 |
| `bit.arshift(a, n)` | 算术右移 `n` 位（保留符号位）。 |
| `bit.rol(a, n)`, `bit.ror(a, n)` | 循环左移或循环右移 `n` 位。 |
| `bit.bswap(a)` | 反转四个字节的顺序。 |
| `bit.tobit(a)` | 将数字转换到其他位运算函数返回的范围内。 |
| `bit.tohex(a[, n])` | 将 `a` 转换为 `n` 位十六进制字符串，默认 8 位。负的 `n` 输出大写字母。 |

结果是有符号的，因此 `bit.bnot(0)` 为 `-1`。

### `utf8`

来自 Lua 5.3 的 UTF-8 字符处理函数。

```lua
local stop = utf8.offset(name, 6)   -- the sixth character
if stop then name = name:sub(1, stop - 1) end
```

| 函数 | 描述 |
| --- | --- |
| `utf8.len(s[, i[, j]])` | 返回字符数量；遇到无效字节时返回 `nil` 及首个无效字节的位置。 |
| `utf8.char(...)` | 将给定码点对应的字符拼接为字符串返回。 |
| `utf8.codepoint(s[, i[, j]])` | 返回从位置 `i` 到 `j` 每个字符的码点。 |
| `utf8.codes(s)` | 遍历字符，例如 `for pos, code in utf8.codes(s) do`。 |
| `utf8.offset(s, n[, i])` | 返回第 `n` 个字符的起始字节位置。 |
| `utf8.charpattern` | 匹配单个字符的模式串，可供 `string.gmatch` 使用。 |

位置按字节计数。一个字符对应一个码点，因此由多个码点组成的 emoji 会被计为多个字符。

### `string.pack(format, ...)`

来自 Lua 5.3，将值打包为二进制数据字符串返回。`format` 指定每个值的存储方式。

```lua
local data = string.pack(">I2 s1", 258, "ab")   -- "\1\2\2ab"
```

| 选项 | 描述 |
| --- | --- |
| `i1` 至 `i16` | 指定字节数的有符号整数。 |
| `I1` 至 `I16` | 指定字节数的无符号整数。 |
| `f`, `d` | 4 字节或 8 字节浮点数。 |
| `s1` 至 `s16` | 带长度前缀的字符串。数字表示长度字段占用的字节数。 |
| `z` | 以零字节结尾的字符串。 |
| `c10` | 恰好 10 字节的字符串，也可指定其他数字。 |
| `x` | 一个用作填充的零字节。 |
| `<`, `>` | 对后续选项使用小端序或大端序。默认为小端序。 |

[Lua 5.3 手册](https://www.lua.org/manual/5.3/manual.html#6.4.2)列出了其余选项。同一格式在所有机器上的含义完全一致。如果数字超出选项所能表示的范围，会抛出错误。

### `string.unpack(format, s[, pos])`

从二进制数据中读取值，起始位置为 `pos` 或第一个字节。先返回读取到的值，最后返回它们之后的字节位置。

```lua
local id, name = string.unpack(">I2 s1", data)   -- 258, "ab"
```

数据过短时会抛出错误。Lua 数字仅能精确表示到 2^53，因此超出该范围的 8 字节整数同样会报错；请改用 `I4 I4` 拆成两半读取，或用 `c8` 按字节读取。

### `string.packsize(format)`

返回 `format` 占用的字节数。包含 `s` 或 `z` 的格式会抛出错误，因为其大小取决于具体字符串。

### `table.move(a, first, last, to[, target])`

来自 Lua 5.3，将列表 `a` 中从 `first` 到 `last` 的元素复制到 `target`（默认为 `a` 本身）的位置 `to` 处，并返回目标列表。

```lua
table.move(list, 1, #list, 2)   -- make room at the front
```

`table.pack(...)` 将参数作为列表返回，并在 `n` 字段记录参数个数。`table.unpack` 与 `unpack` 是同一个函数。

### `buffer`

来自 Luau 的缓冲区类型：一块固定大小、可供脚本原地修改的字节块。

```lua
local b = buffer.create(8)       -- eight bytes, all 0
buffer.writeu8(b, 0, 255)        -- the first byte
local n = buffer.readu8(b, 0)    -- 255
local s = buffer.tostring(b)
```

偏移量从 0 开始计数而非从 1 开始，因此最后一个字节位于 `#b - 1`。

| 函数 | 描述 |
| --- | --- |
| `buffer.create(size)` | 返回一个长度为 `size` 字节、全部初始化为 0 的缓冲区。 |
| `buffer.fromstring(s)`, `buffer.tostring(b)` | 在字符串和缓冲区之间相互转换。 |
| `buffer.len(b)` | 返回字节大小，与 `#b` 相同。 |
| `buffer.readu8(b, offset)` | 读取数字。同样提供 `readi8`、`readi16`、`readu16`、`readi32`、`readu32`、`readf32` 和 `readf64`。 |
| `buffer.writeu8(b, offset, n)` | 写入数字。每个读取函数都有对应的写入函数。 |
| `buffer.readstring(b, offset, count)` | 将 `count` 个字节作为字符串返回。 |
| `buffer.writestring(b, offset, s[, count])` | 写入字符串，或其前 `count` 个字节。 |
| `buffer.fill(b, offset, value[, count])` | 将 `count` 个字节（或从 `offset` 开始的所有剩余字节）设为 `value`。 |
| `buffer.copy(target, offset, source[, from[, count]])` | 在两个缓冲区之间或同一缓冲区内部复制字节。 |
| `buffer.pack(b, offset, format, ...)` | 按 `string.pack` 的规则写入值，并返回它们之后的偏移量。 |
| `buffer.unpack(b, offset, format)` | 按 `string.unpack` 的规则读取值，先返回值，再返回它们之后的偏移量。 |

所有以缓冲区作为第一个参数的函数也可作为方法调用，例如 `b:readu8(0)`。`buffer.pack` 和 `buffer.unpack` 是 Rex 独有的扩展。

读写函数采用小端序。写入整数时只保留其最低位，因此 `writeu8` 会将 256 存为 0。如需大端序数字，或在数字溢出时报错，请使用 `buffer.pack`。

偏移量超出缓冲区范围会抛出错误。`type(b)` 的结果为 `"userdata"`，且两个缓冲区即使字节内容完全相同也不会相等；请使用 `buffer.tostring` 进行比较。

### `__mode`

在表的元表中设置 `__mode` 可将其设为弱表。弱表不会阻止其键或值被垃圾回收，非常适合用作缓存：

```lua
local cache = setmetatable({}, { __mode = "v" })
```

`"k"` 表示弱键，`"v"` 表示弱值，`"kv"` 表示键值均为弱引用。当没有其他引用指向某条目的键或值后，该条目会在一段时间后被清除，而不会立即消失。调用 `collectgarbage()` 会立即清除这些条目。只有表、函数、协程以及缓冲区等 userdata 会被回收；字符串、数字和布尔值会保留。

Rex 从不调用 `__gc`，因此使用完文件或命令后请自行关闭或停止它们。
