---
title: "Lua 脚本"
canonical_url: https://www.superlogical.com/rex/docs/automate/lua-scripts
---

# Lua 脚本

`rex do` 会针对 Rex 服务端运行 [Lua](https://www.lua.org) 脚本。

脚本非常强大。它可以完成完整客户端能做的任何事情：检查服务端、创建会话、创建窗口、启动终端、读取终端屏幕、响应事件等等。

以下脚本会打开一个运行 `htop` 的新窗口：

```lua
-- htop.lua
rex.session.new_window{
  layout = rex.layout.block{
    flavor  = "com.superlogical.terminal.shell",
    options = { command = { "htop" } },
  },
}
```

```sh
rex do htop.lua
```

脚本使用与[配置文件](/customize/config)相同的 `rex` API。与配置文件不同，脚本会从上到下运行一次然后退出（除非存在活动的事件处理函数或定时器仍在运行）。

## 运行脚本 {#running-a-script}

`rex do` 支持三种传入脚本的方式：

```sh
rex do ./layout.lua                           # 文件
rex do -e 'return rex.call("session.list")'   # 通过 -e 内联传入
rex do - < layout.lua                         # 标准输入（stdin）
```

当参数以 `.lua` 结尾或包含斜杠时，它会被视为文件；其余任何内容都会被视为要运行的[动作](/customize/actions)名称。

在 Rex 终端内运行的脚本会作用于该终端的会话和区块。使用 `-s` 和 `-b` 可[指定](/automate/cli#command-targets)不同的目标：

```sh
rex do -s build ./layout.lua
```

脚本可以使用 Lua 的完整标准库，包括 `io` 和 `os`，也可以通过 `require` 加载其他 Lua 文件。例外是 `io.popen` 和 `os.execute`，请改用 [`rex.exec`](#running-commands) 来运行命令。此外也包含来自更高版本 Lua 的少量函数，例如 `utf8`。请参阅 [Lua 5.1 扩展](/reference/lua#extensions-to-lua-51)。

脚本在你运行 `rex` CLI 的本地机器上执行，因此安全性和程序访问权限由你自己掌控。

## 参数 {#arguments}

参数以 `key=value` 键值对的形式跟在脚本后面传入，并从 `rex.args` 表中读取：

```lua
-- greet.lua
return "hello " .. (rex.args.name or "world")
```

```
$ rex do greet.lua name=rex
"hello rex"
```

值的类型取决于它的写法：`n=2` 是数字，`on=true` 是布尔值，`name=x` 是字符串。如果要传入看起来像其他类型的字符串，或者传入嵌套值，请使用 `--args` 以 JSON 格式传入所有参数：

```sh
rex do greet.lua --args '{"name": "true"}'
rex do greet.lua --args @args.json
```

## 返回值与错误 {#results-and-errors}

脚本返回的值会以 JSON 格式输出，表（table）会转换为对象或数组。加上 `--json` 可获得带缩进的输出。不返回任何值的脚本不会输出任何内容。

```
$ rex do -e 'return { name = "rex", tabs = { 1, 2 } }'
{"name":"rex","tabs":[1,2]}
```

抛出错误的脚本会打印错误消息并以状态码 1 退出：

```
$ rex do -e 'error("no tests found", 0)'
Error: no tests found
```

要以你指定的状态码退出，请传入该状态码调用 `rex.stop`。脚本会立即结束：

```lua
rex.stop(3)
```

`print` 会像往常一样输出到终端，`rex.log` 则会写入一条日志。

## 调用 Rex {#calling-rex}

脚本启动时带有几个描述其运行位置的值：

| 值 | 说明 |
| --- | --- |
| `rex.session_id` | 脚本所针对运行的会话。 |
| `rex.block_id` | 脚本所针对运行的区块（如果存在）。 |
| `rex.args` | 脚本的参数。 |

Rex 的 API 归组在 `rex.session` 下。每次调用接受一个参数表，并返回一个结果表：

```lua
rex.session.set_block_label{
  block_id = rex.block_id,
  label    = "tests",
}
```

这些调用会自动填入脚本所在的会话，因此大多数调用不需要传入 `session_id`。不过，作用于单个区块的调用（例如 `set_block_label`）仍然需要传入 `block_id`。

调用失败不会终止脚本，而是返回 `nil` 和一条错误消息，因此在结果很重要时请检查第二个返回值：

```lua
local w, err = rex.session.new_window{ layout = layout }
if err ~= nil then error(err, 0) end
```

还有另外三种调用 Rex 的方式：

- `rex.call(method, args)` 按名称调用任意服务端方法，包括 `rex.session` 之外的方法，例如 `rex.call("session.list")`。
- `rex.block.call(creator, method, args)` 调用区块上的方法，例如读取终端屏幕。
- `rex.invoke(name, args)` 运行一个动作，可以是脚本定义的动作，也可以是你配置文件中的动作。`rex.client.queue(name, args)` 则请求应用程序执行它自己的动作。

完整列表请参阅 [Lua API 参考](/reference/lua)。

### 布局 {#layouts}

创建区块的调用需要一个 `layout` 参数。请使用 `rex.layout` 构建布局：

```lua
local shell = "com.superlogical.terminal.shell"

rex.session.new_window{
  layout = rex.layout.horizontal(0.5,
    rex.layout.block{ flavor = shell },
    rex.layout.block{
      flavor  = shell,
      options = { command = { "htop" } },
    }),
}
```

`rex.layout.block` 表示单个区块。`rex.layout.horizontal` 和 `rex.layout.vertical` 会在两个布局之间拆分空间，第一个参数表示第一部分所占的比例。它们可以嵌套使用。

## 调用区块 {#calling-blocks}

`rex.block` 是一个用于调用区块方法的便捷辅助函数。它是直接调用 `rex.block.call` 的简化封装，但可读性高得多，强烈推荐使用。

`rex.block` 返回单个区块的句柄（handle）。你可以像对象一样使用冒号直接在句柄上调用区块的方法：

```lua
local tests = rex.block("tests")   -- 标签为 "tests" 的区块

tests:write{ data = "make test\r" }
local status = tests:program_status{}
tests:close{}
```

不带参数的 `rex.block()` 表示上下文中的当前区块。

传入 `rex.block` 的参数是区块目标。它的查找逻辑与 CLI 中的 `-b` 相同：可以是人工编辑的标签、短 ID 或完整 ID。如果找不到匹配的区块，或者匹配到多个区块，`rex.block` 会返回 `nil` 和一条错误消息。

获取区块句柄后，即使更改了标签，该句柄仍然有效。

在 Lua 中，任何接受区块 ID 的地方都可以直接使用句柄。例如：`rex.session.focus_block{ block_id = tests }`。

## 休眠与等待 {#sleeping-and-waiting}

脚本通常需要先启动某项任务，然后根据其结束方式执行后续操作。

`rex.sleep(seconds)` 会暂停脚本：

```lua
rex.sleep(0.5)
```

`rex.wait(event, filter, timeout)` 会暂停脚本直到某个事件到达：

```lua
local ev = rex.wait(
  "terminal.child_exited", { block_id = id }, 600)
```

- `event` 是要等待的事件名称。
- `filter` 是可选的。传入表时，会匹配字段值与该表相等的事件，表中的[区块句柄](#calling-blocks)会匹配其区块 ID；传入函数时，会用事件调用该函数，并在其返回 `true` 时视为匹配。
- `timeout` 是可选的超时时间，单位为秒。省略时，`rex.wait` 会一直等待下去。

`rex.wait` 会返回两个表：事件本身及其 `ctx`，与[处理函数](/automate/lua-events)收到的两个参数相同。如果先达到超时时间，则返回 `nil` 和 `"timeout"`。

[事件参考](/reference/events)列出了所有事件及其字段。

## 定时器 {#timers}

`rex.every` 会按固定间隔调用函数，`rex.after` 会在延迟一段时间后调用函数一次：

```lua
rex.every(5, function(ctx)
  -- 每五秒执行一次
end)

rex.after(0.5, function(ctx)
  -- 0.5 秒后执行一次
end)
```

与 `rex.sleep` 不同，定时器不会暂停脚本。脚本会继续往下执行，函数会在稍后被调用。

这两个函数都会返回一个定时器对象。调用 `t:cancel()` 可停止它。即使脚本丢弃了该对象的引用，定时器仍会继续运行，因此如果可能需要停止它，请保留该引用。

定时器可以在任何位置创建，包括事件处理函数或另一个定时器内部。即使是在处理函数中创建的定时器，其函数的 `ctx` 和 API 调用也始终默认指向脚本自身的会话和区块。

定时器绝不会与脚本中的其他 Lua 代码同时运行。如果某个定时器在处理函数运行期间到期，它会等待处理函数返回。如果在 `rex.every` 的下一个周期到来时脚本仍然繁忙，该函数会在空闲时运行一次，而不会为错过的每个周期分别补跑一次。

定时器中的错误会被打印出来，但定时器会继续运行，这与[处理函数中的错误](/automate/lua-events#handler-failures)相同。

一个脚本同时最多只能有 1,024 个定时器。已取消的定时器或已经运行过的 `rex.after` 定时器不计入在内。超出此限制会以状态码 1 终止脚本（即使在 `pcall` 内也是如此），因为这几乎总是意味着处理函数在每次收到事件时都创建了定时器却从未取消。

## 运行命令 {#running-commands}

`rex.exec` 会运行一条命令，并返回其输出内容和退出方式：

```lua
local r, err = rex.exec{ "git", "rev-parse", "--abbrev-ref", "HEAD" }
if r == nil then error(err, 0) end

if r.ok then
  rex.session.set_block_label{
    block_id = rex.block_id,
    label    = r.stdout:gsub("\n$", ""),
  }
end
```

命令以列表形式传入：首先是程序，然后是它的每个参数。不会经过 shell 解析，因此包含空格的路径或来自 `rex.args` 的值无需加引号转义。如果要使用 shell，请显式指定：`{ "sh", "-c", line }`。

命令在你运行 `rex do` 的机器上执行。在 Mac 上，`rex -S studio do build.lua` 作用于 `studio` 上的会话，但其中的命令是在 Mac 上运行的。如果想改为在会话所在主机上运行命令，请参阅[在会话所在主机上运行](#running-on-the-sessions-host)。

即使命令以非零状态码退出，仍会返回一个结果对象。请检查 `r.ok`（或通过 `r.code` 获取确切状态码），并通过 `r.stderr` 查看标准错误输出。只有在命令根本无法运行（例如未安装该程序）时，`rex.exec` 才会返回 `nil` 和错误消息。

选项放在第二个表中：

```lua
local r = rex.exec({ "make", "test" }, {
  cwd     = "/src/app",
  env     = { CI = "1" },
  timeout = 300,
})
```

[Lua API 参考](/reference/lua#rexexecargv-opts)列出了所有选项和字段。

### 流式输出 {#streaming-output}

`rex.exec.start` 会启动命令而不等待其完成，并返回一个句柄。将函数作为 `stdout` 或 `stderr` 传入，即可在输出到达时实时接收：

```lua
local h = assert(rex.exec.start({ "make", "build" }, {
  stdout = function(data) io.write(data) end,
}))

local r = h:wait()
```

命令的生命周期与其启动所在的脚本部分相同。当处理函数或定时器返回时，Rex 会停止它启动的命令。在脚本顶层启动的命令会一直运行到整个脚本结束。如果希望命令在之后继续运行，请传入 `detach = true`。

停止命令时，也会一并停止它启动的子程序，例如 `git fetch` 所运行的 `ssh`。

如果想直接观看命令运行过程，请改为在终端区块中启动它，参见[下方示例](#example-run-tests-in-a-split)。

### 在会话所在主机上运行 {#running-on-the-sessions-host}

`rex.exec.session` 会在脚本所作用会话的所在主机上运行命令，并返回其输出内容和退出方式：

```lua
local r, err = rex.exec.session(
  { "git", "branch", "--show-current" }, { block = rex.block_id })
if r == nil then error(err, 0) end
if not r.ok then error(r.output, 0) end
```

Rex 会在会话中创建一个终端来运行该命令，并在命令退出后关闭该终端。该命令在默认隐藏的终端区块中运行，不过在它运行期间，客户端仍有可能对其进行操作。

`block` 选项会让命令在该终端中程序当前的工作目录下启动。

由于程序看到的是终端，其输出会作为单个字符串 `r.output` 返回，与终端显示的内容一致。在终端中按列输出内容的程序（例如 `ls`）仍会按列输出，因此如需每行一个名称，请使用 `ls -1`。

[Lua API 参考](/reference/lua#rexexecsessionargv-opts)列出了所有选项和字段。

## 二进制数据 {#binary-data}

`string.unpack` 可从二进制数据中读取数字和字符串。以下脚本返回 PNG 图片的尺寸：

```lua
-- png.lua
local f = assert(io.open(rex.args.path, "rb"))
local header = f:read(24)
f:close()

local width, height = string.unpack(">I4 I4", header, 17)
return { width = width, height = height }
```

```
$ rex do png.lua path=icon.png
{"height":64,"width":64}
```

第一个参数是描述各值存储方式的格式字符串。这里，`>` 表示大端序，每个 `I4` 表示一个 4 字节的无符号整数。最后一个参数是起始位置。`string.pack` 的作用相反，会将值打包为二进制数据字符串。

Lua 中的字符串是不可变的：每次修改都会创建一份副本。要高效地原地修改字节，请使用缓冲区（buffer）：

```lua
-- red.lua: 将一个红色正方形写入图片，每像素 3 字节
local size  = 64
local image = buffer.create(size * size * 3)   -- 全部初始化为 0
for i = 0, #image - 1, 3 do
  buffer.writeu8(image, i, 255)
end

local f = assert(io.open("red.ppm", "wb"))
f:write(string.format("P6 %d %d 255\n", size, size))
f:write(buffer.tostring(image))
f:close()
```

缓冲区中的偏移量从 0 开始计数。字符串和表中的位置则从 1 开始计数，包括 `string.unpack` 接受的位置参数。

[Lua API 参考](/reference/lua#extensions-to-lua-51)列出了所有格式以及全部 buffer 函数。

## 性能分析 {#profiling}

`rex.profile` 库可用于找出 Lua 脚本中运行缓慢的代码。启动分析、执行慢操作，然后打印结果：

```lua
-- slow.lua
local function strip(text)
  local out = ""
  for c in text:gmatch("%S") do
    out = out .. c
  end
  return out
end

rex.profile.start()
for i = 1, 20 do
  strip(string.rep("make test ", 5000))
end
print(rex.profile.stop())
```

```
$ rex do slow.lua
3061 samples in 3.08 s, each for 1 ms
 92.6%   2836.0 ms  /Users/you/slow.lua:5
  7.4%    225.0 ms  /Users/you/slow.lua:4
```

最慢的行排在最前面。这里第 5 行最慢，因为 `..` 每次都会为每个字符创建一个新字符串。改为将每个字符加入表中，最后用 `table.concat` 拼接会快得多。

调用 Lua 或 Rex 函数的开销会算在发起调用的那一行上。等待所花费的时间不计入在内，例如 `rex.sleep`、`rex.exec` 或调用服务端的时间，因此大部分时间都在等待的脚本几乎不会显示什么数据。

这些数字来自大约每毫秒一次的行号采样，因此较小的数值并不可靠。在比较耗时接近的行之前，请先分析至少一秒钟的工作量。相邻的行也可能会被一起统计，因此也要一并查看慢行周围的代码。

在带有处理函数或定时器的脚本中，请从定时器中停止性能分析。以下代码会分析脚本在最初十秒内的所有活动：

```lua
rex.profile.start()
rex.after(10, function()
  print(rex.profile.stop())
end)
```

配置文件中也可以使用 `rex.profile`，例如用于分析缓慢的动作。[Lua API 参考](/reference/lua#rexprofilestop)展示了如何在那里记录结果，并列出了所有字段。

## 示例：在分屏中运行测试 {#example-run-tests-in-a-split}

该脚本会在当前终端旁边的新分屏中运行命令。如果命令失败，它会放大该分屏，让失败信息居中醒目显示。

```lua
-- tests.lua
local cmd = rex.args.cmd or "make test"

local split, err = rex.session.new_split{
  direction = "horizontal",
  side      = "after",
  focus     = false,
  layout    = rex.layout.block{
    flavor  = "com.superlogical.terminal.shell",
    options = {
      command = { "sh", "-c", cmd },
      exit    = { on_completion = false },  -- 保留输出内容
    },
  },
}
if err ~= nil then error(err, 0) end
local block_id = split.block_ids[1]

-- 最多等待十分钟直到命令退出
local ev = rex.wait(
  "terminal.child_exited", { block_id = block_id }, 600)
if ev == nil then error("timed out waiting for: " .. cmd, 0) end

if ev.exit_code ~= 0 then
  rex.session.zoom_block{ block_id = block_id, zoom = true }
end

return { block_id = block_id, exit_code = ev.exit_code }
```

```
$ rex do tests.lua cmd="go test ./..."
{"block_id":"block:01a10deb-c752-789f-9add-5dfd3a5b3214","exit_code":1}
```

## 示例：导出会话 {#example-export-the-session}

该脚本会每五秒将会话布局的副本写入一个 JSON 文件，供其他程序读取。

```lua
-- export.lua
local path = rex.args.path or "session.json"

local function export()
  local view, err = rex.session.view{}
  if err ~= nil then error(err, 0) end

  local f = assert(io.open(path, "w"))
  f:write(rex.json.encode(view, { indent = true }))
  f:close()
end

export()
rex.every(5, export)
```

```
$ rex do export.lua path=/tmp/work.json
running: 1 timer; Ctrl-C to stop
```

`rex.json.encode` 转换表的方式与 API 调用相同，因此文件内容与服务端返回的结构一致。`rex.json.decode` 则负责将其读回。

如果服务端暂时不可达，`export` 会抛出错误并被打印出来，定时器会在五秒后重试。
