---
title: "自定义界面"
canonical_url: https://www.superlogical.com/rex/docs/customize/custom-ui
---

# 自定义界面

[自定义动作](/customize/actions)可以在执行途中暂停，在命令面板中向用户提问，然后带着用户的回答继续执行。`rex.ui.input` 用于请求输入一行文本，`rex.ui.pick` 用于显示一个可供选择的列表。

```lua
rex.action{
  name  = "new_branch",
  title = "Git: New Branch…",
  run   = function(ctx, args)
    local name, why = rex.ui.input{
      title       = "New branch",
      placeholder = "feature/…",
      value       = "feature/",
      confirm     = "Create branch",
    }
    if name == nil then return end

    -- 在当前聚焦的终端提示符中输入命令。
    rex.block.call("com.superlogical.terminal", "write", {
      data = "git switch -c " .. name .. "\r",
    })
  end,
}

rex.bind("alt+cmd+b", "new_branch")
```


运行 `rex config reload`，然后按 <kbd>Option</kbd>+<kbd>Cmd</kbd>+<kbd>B</kbd>。命令面板会打开并显示一个标题为 "New branch" 的文本框。按 <kbd>Return</kbd> 后，动作会带着你输入的内容继续执行。

动作等待回答期间不会阻塞其他任何操作。提问保持打开期间，按键、其他动作和事件都能继续正常工作，而且用户思考花费的时间不计入动作的执行超时。

## 请求文本输入 {#asking-for-text}

`rex.ui.input` 接受一个表，并返回用户提交的文本：

```lua
local name, why = rex.ui.input{ title = "Your name" }
```


| 字段 | 说明 |
| --- | --- |
| `title` | 提问的标题。必填。 |
| `placeholder` | 输入框为空时显示的提示文本。 |
| `value` | 输入框的初始文本，可供用户编辑。 |
| `confirm` | 提交行的标签。若不设置，该行会显示 `Use "…"` 加上已输入的文本。 |
| `timeout` | 等待回答的秒数。默认为 300，最大为 3600。 |

返回的文本与用户输入的内容完全一致，包括首尾空格。它也可能是空字符串，因为用户可以提交空输入框。

## 请求选择 {#asking-for-a-choice}

`rex.ui.pick` 会显示一个列表，并返回用户所选项的 `id`。它接受与 `rex.ui.input` 相同的字段（其中 `placeholder` 和 `value` 作用于筛选列表的输入框），另外还增加了一个 `items` 字段：

```lua
local dir, why = rex.ui.pick{
  title       = "Open project",
  placeholder = "Filter projects",
  items = {
    { id = "/Users/me/Apps/rex", title = "rex",
      subtitle = "~/Apps/rex", icon = "folder" },
    { id = "/Users/me/Apps/rex-app", title = "rex-app",
      subtitle = "~/Apps/rex-app", icon = "folder" },
  },
}
if dir == nil then return end

rex.session.new_window{
  layout = rex.layout.block{
    flavor  = "com.superlogical.terminal.shell",
    options = { cwd = dir },
  },
}
```


`items` 是一个按显示顺序排列的列表，最多包含 2,000 项，也可以为空。每一项都是一个表：

| 字段 | 说明 |
| --- | --- |
| `id` | `rex.ui.pick` 为该项返回的值。必填，且在列表内唯一。 |
| `title` | 该项的主文本。默认为 `id`。 |
| `subtitle` | 第二行较次要的说明文本。 |
| `icon` | 以下图标名称之一。 |
| `detail` | 显示在行尾的简短文本，例如文件状态。 |
| `selected` | 设为 `true` 可默认勾选该项。仅在开启 `multiple` 时有效。 |

每一项也可以是纯字符串，这是 `id` 和 `title` 均为该字符串的简写形式：

```lua
rex.ui.pick{ title = "Pick a fruit", items = { "Apple", "Banana", "Cherry" } }
```

### 图标 {#icons}

`icon` 可以是以下名称之一。每个 Rex 应用会按各自的风格绘制它们。

`document`、`folder`、`branch`、`terminal`、`code`、`server`、`database`、`package`、`globe`、`link`、`person`、`tag`、`clock`、`star`、`gear`、`plus`

任何其他名称都会被忽略并发出警告，该项将不显示图标。

### 选择多个项 {#choosing-several-items}

设置 `multiple = true` 后，用户可以勾选任意数量的项，返回结果是按 `items` 顺序排列的 `id` 列表。如果用户在未勾选任何项时确认，则返回空列表。命令面板会在 `confirm` 标签旁显示已勾选的数量，按 <kbd>Cmd</kbd>+<kbd>Return</kbd> 确认。

```lua
local files = rex.ui.pick{
  title       = "Stage files",
  placeholder = "Filter changed files",
  multiple    = true,
  confirm     = "Stage",
  items = {
    { id = "README.md", icon = "document", detail = "??", selected = true },
    { id = "docs/notes.md", title = "notes.md", subtitle = "docs",
      icon = "document", detail = "??" },
  },
}
-- files 是一个类似 { "README.md", "docs/notes.md" } 的列表
```


### 接受输入的文本 {#accepting-typed-text}

设置 `allow_other = true` 后，用户可以用输入框里键入的内容作为回答，而不必从列表中选择。此时返回结果是表 `{ text = "..." }`，以免与某个 `id` 混淆。`allow_other` 不能与 `multiple` 同时使用。

```lua
local fruit = rex.ui.pick{
  title       = "Favourite fruit",
  items       = { "Apple", "Banana", "Cherry" },
  allow_other = true,
}
if type(fruit) == "table" then fruit = fruit.text end
```

## 没有答复时 {#when-there-is-no-answer}

如果没有收到答复，这两个函数都会返回 `nil`、一个原因，以及有时会附带一个详情：

```lua
local name, why, detail = rex.ui.input{ title = "New branch" }
if name == nil then
  if why == "cancelled" then return end
  rex.log("warn", "new_branch: " .. why .. " " .. (detail or ""))
  return
end
```

原因始终是以下词语之一：

| 原因 | 含义 |
| --- | --- |
| `cancelled` | 用户未作答便关闭了提示。 |
| `timeout` | 在超时时间内无人作答。 |
| `no_client` | 没有连接的 Rex 应用，或者所有正在显示该提示的应用都断开了连接。 |
| `unsupported` | 没有已连接的应用支持显示提示，通常是因为应用版本旧于服务端。 |
| `busy` | 所有能够显示提示的应用都在显示另一个提示。 |
| `failed` | 其他原因。`detail` 是一句说明具体情况的描述。 |

除了 `failed` 之外的所有原因，`detail` 均为 `nil`。`detail` 的措辞可能会在不同版本的 Rex 之间变化，因此请判断原因本身，而不是判断 `detail`。

调用本身有误（例如缺少 `title`，或两个项的 `id` 相同）则会直接抛出错误。

## 会询问哪些应用 {#which-apps-are-asked}

所有连接到该服务端的 Rex 应用都会收到询问，包括你其他设备上的应用，只要其版本足够新以支持显示提示且当前没有在显示其他提示。最先给出的答复生效，其他应用上的提示随之关闭。在其中任何一个应用上取消，都会在所有应用上取消该提示。

通过 `rex do` 运行动作时也是如此：问题会出现在已连接的应用中，`rex do` 会等待直到有人作答。可使用 `--timeout` 限制等待时长。参见 [`rex do`](/reference/cli)。

## 可以在何处询问 {#where-you-can-ask}

提示会暂停发起它的动作，因此它只能在 Rex 能够暂停的地方工作：即动作的 `run` 函数内部，以及由该函数直接调用的函数中。它无法在以下位置使用：

- 直接绑定到按键的函数，例如 `rex.bind(key, function() ... end)`
- 通过 [`rex.on`](/automate/lua-events) 注册的事件处理器
- 配置文件的顶层
- 通过 `rex.invoke` 运行的动作
- 由库调用的函数，例如 `table.sort` 的比较函数

- 通过 `pcall` 或 `xpcall` 调用的函数

在这些位置，这两个函数都不会询问任何人，而是直接返回 `nil` 和 `failed`。如果在配置文件的顶层调用，还会产生一条警告。如果要从按键发起提问，请定义一个动作，然后将按键绑定到该动作的名称。

## 无人交互时运行 {#running-without-a-person}

动作可以接受回答作为参数，仅在参数缺失时才发起提问。这样脚本或 CI 任务就可以在无人值守的情况下运行它：

```lua
rex.action{
  name  = "greet",
  title = "Greet",
  args  = { name = "string?" },
  run   = function(ctx, args)
    local name = args.name or rex.ui.input{ title = "Your name" }
    if name == nil then return end
    rex.log("info", "Hello, " .. name)
  end,
}
```

```sh
rex do greet name=Ada
```

## 服务端 API {#server-api}

应用会以 `client_prompt_requested` 事件的形式收到提示，并使用 `client.reply` 作出答复。收到询问但未作答的应用会在提示关闭时收到 `client_prompt_ended`。提示功能需要控制 API 修订版 17。参见[服务端 API 方法](/reference/api)。
