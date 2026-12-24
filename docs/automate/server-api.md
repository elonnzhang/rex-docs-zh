---
title: "服务端 API"
canonical_url: https://www.superlogical.com/rex/docs/automate/server-api
---

# 服务端 API

服务端自带其 API 的文档。你可以全部通过 CLI 列出每个方法、查阅方法的参数和返回值，并直接调用它：

```sh
rex api list
rex api describe session.new_split
rex api call server.version
```

由于文档直接来自你所连接的服务端，它始终与该服务端的版本保持一致。

CLI 和 Lua API 都是从所连接的服务端 API 动态派生的，因此这些命令对于更高层级的脚本编写和自动化同样至关重要。

## 发现方法 {#discovering-methods}

`rex api list` 会输出每个方法及其简短描述：

```
$ rex api list
METHOD              DESCRIPTION
block.close         Close a block within a session. ...
block.event         Deliver an external event to a block within a session.
block.method        Invoke a typed method on a block within a session ...
...
```

第二张表格列出了[由区块提供的方法](#block-methods)，例如读取终端屏幕内容。

使用 `-q` 仅输出方法名，便于搜索：

```
$ rex api list -q | grep label
client.set_label
session.set_block_label
session.set_label
session.set_window_label
```

## 阅读方法文档 {#reading-a-methods-documentation}

`rex api describe` 会输出服务端所知的关于单个方法的全部信息：其功能、接受的参数、返回值，以及请求和响应的示例。

```
$ rex api describe session.set_block_label
Update a block's human-readable display label. ...

Method: session.set_block_label

Input schema:
{
  "type": "object",
  "properties": {
    "block_id": { "type": ["string", "null"] },
    "label": { "type": "string" },
    "session_id": { "type": "string" }
  },
  "required": ["session_id"],
  "additionalProperties": false
}

Output schema:
{
  "type": "object",
  "properties": {
    "revision": { "type": "integer", "minimum": 0 }
  },
  "required": ["revision"],
  "additionalProperties": false
}

Request example:
{
  "session_id": "session:<uuid>",
  "block_id": "block:<uuid>",
  "label": "shell"
}

Response example:
{"revision": 42}
```

这些 schema 采用 [JSON Schema](https://json-schema.org) 格式。阅读方式如下：

- `properties` 列出每个参数及其类型。
- `required` 列出必须提供的参数。
- `additionalProperties: false` 表示拼写错误的参数会报错，而不是被忽略。

请求示例通常是最快了解调用格式的方式。部分方法还会输出验证说明（validation notes），描述 schema 无法表达的规则。

## 调用方法 {#calling-a-method}

`rex api call` 调用指定方法并将结果输出为 JSON：

```
$ rex api call server.version
{
  "rex_version": "0.1.0",
  "platform": "darwin_arm64",
  ...
}
```

参数是一个单独的 JSON 对象。你可以直接传入、通过 `@` 从文件读取，或通过 `-` 从标准输入读取：

```sh
rex api call -s work session.set_label '{"label": "api"}'
rex api call session.create @layout.json
echo '{"label": "work"}' | rex api call session.create -
```

大多数 `session.` 方法都需要 `session_id`。使用 `-s` 指定会话，`rex api call` 会自动将其添加到参数中：

```sh
rex api call -s work session.view
```

与其他 `rex` 命令不同，`rex api call` 不会默认使用你当前所在的会话。在 Rex 终端内，请传入 `-s "$REX_BLOCK"` 来指定它。区块的 ID 同时标明了该区块所在的会话。

其他 ID 不会被自动填充。作用于某个区块的方法必须在参数中显式提供 `block_id`。

输出到终端时结果会带缩进；通过管道输出时结果会压缩为单行，方便配合 [`jq`](https://jqlang.org) 使用：

```sh
rex api call -s work session.view | jq '.windows | length'
```

### 错误 {#errors}

调用失败时会输出服务端的错误信息并以非零状态码退出：

```
$ rex api call -s work session.set_block_label '{"lable": "x"}'
Error: ... input: validating: block_id is required (status=400 code=bad_request)
```

`code` 指明了失败类型。`bad_request` 表示参数有误；`method_not_found` 表示服务端没有该方法，当你正在阅读的文档版本高于服务端版本时就可能发生这种情况。

## 从 Lua 调用 {#calling-from-lua}

`rex.call` 接受方法的完整名称以及作为 table 传入的参数：

```lua
local version = rex.call("server.version")
print(version.rex_version)
```

每个作用于单个会话的 `session.` 方法在 `rex.session` 下也都有一个同名辅助函数：

| API 方法 | Lua |
| --- | --- |
| `session.view` | `rex.session.view{}` |
| `session.set_label` | `rex.session.set_label{ label = "work" }` |
| `session.new_split` | `rex.session.new_split{ ... }` |

参数和返回值与 `rex api describe` 显示的完全一致，只是以 Lua table 而非 JSON 书写。省略 `session_id` 时辅助函数会自动填充。而 `rex.call` 不会自动填充，因此在通过它调用 `session.` 方法时请自行传入 `rex.session_id`。

少数 `session.` 方法（如 `session.list` 和 `session.create`）因为不作用于现有会话，所以没有辅助函数。请使用 `rex.call` 调用它们。

调用失败时会返回 `nil` 以及服务端的错误信息：

```lua
local result, err = rex.session.set_block_label{ lable = "x" }
if err ~= nil then error(err, 0) end
```

[Lua API 参考](/reference/lua#calling-rex)完整介绍了这些函数。

## 区块方法 {#block-methods}

区块会提供自己的方法。`rex api list` 会在第二张表格中列出它们，并标注提供这些方法的区块类型：

```
Block methods:
CREATOR                    METHOD                             DESCRIPTION
com.superlogical.terminal  com.superlogical.terminal.format   Format the current terminal screen ...
com.superlogical.terminal  com.superlogical.terminal.pwd      Return the working directory ...
com.superlogical.terminal  com.superlogical.terminal.title    Return the current terminal title.
...
```

查看其文档的方式与任何其他方法相同：

```sh
rex api describe com.superlogical.terminal.format
```

调用时，请传入目标 `block_id`，并将该方法自身的参数放在 `args` 下：

```sh
rex api call -s work com.superlogical.terminal.format \
  '{"block_id": "block:01a1...", "args": {"trim": true}}'
```

在 Lua 中，`rex.block.call` 会帮你构建该包装结构并自动填充当前区块：

```lua
local terminal = "com.superlogical.terminal"
local screen = rex.block.call(terminal, "format", { trim = true })
print(screen.content)
```

## 机器可读文档 {#machine-readable-documentation}

两个发现命令都支持 `--json`，它会输出服务端自身的 API 描述：

```sh
rex api list --json       # 所有方法，含 schema 和示例
rex api describe session.view --json
```

每个方法都包含 `name`、`description`、`input_schema`、`output_schema`，以及（在服务端提供时）`request_example`、`response_example` 和 `validation_notes`。

这非常适用于生成绑定代码、在运行脚本前对照服务端进行校验，以及向编程代理提供其即将调用的 API 的精确结构。
