---
title: "键盘快捷键"
canonical_url: https://www.superlogical.com/rex/docs/customize/keyboard-shortcuts
---

# 键盘快捷键

键盘快捷键在[配置文件](/customize/config)中使用 `rex.bind` 定义，使用 `rex.unbind` 移除。一条快捷键将按键绑定到一个**动作**（action），例如拆分窗格或切换会话。

```lua
rex.bind("cmd+e", "pane.zoom")
rex.bind("shift+cmd+d", "pane.split", { direction = "down" })
```

修改配置文件后，运行 `rex config reload` 使快捷键生效。

## 绑定按键 {#binding-a-key}

`rex.bind` 接收一个按键、一个动作名称，以及一张可选的动作参数表：

```lua
rex.bind(key, action, args)
```

部分动作需要必填参数，部分动作提供可选参数。例如，`pane.resize` 需要 `direction` 参数，并接受可选的 `amount` 参数：

```lua
rex.bind("ctrl+alt+left", "pane.resize", { direction = "left" })
rex.bind("ctrl+alt+shift+left", "pane.resize", {
  direction = "left",
  amount = 15,
})
```

绑定一个已有绑定的按键会覆盖原有绑定。同一按键总是以最新的绑定为准。

## 查找动作 {#finding-actions}

动作由客户端提供，因此可用列表取决于你使用的客户端。可以通过 CLI 列出已连接客户端的动作：

```
$ rex client ls
LABEL     CLIENT                KIND  PRINCIPAL          AGE     ID
my-mac    Rex Beta 0.1.0 (996)  app   uid 501 over unix  1h ago  db494d

$ rex -C my-mac actions
NAME                   TITLE             ARGS
client.tab.new         New Tab
client.tab.goto        Go to Tab         index
pane.split             Split Pane        direction
pane.zoom              Zoom Pane
pane.resize            Resize Pane       direction, amount?
pane.send_key          Send Key          key
session.switch         Change Session…
...
```

`ARGS` 列列出了每个动作接受的参数。后面带有 `?` 的参数是可选参数。

你也可以用 Lua 定义自己的动作并将其绑定到按键。请参阅[自定义动作](/customize/actions)。

## 按键写法 {#writing-keys}

按键由零个或多个修饰键后跟一个主键组成，用 `+` 连接。大小写和修饰键顺序无关紧要，因此 `shift+cmd+d` 和 `Cmd+Shift+D` 表示同一个按键。

| 修饰键 | 别名 |
| --- | --- |
| `cmd` | `command`, `super`, `meta`, `win` |
| `ctrl` | `control` |
| `alt` | `opt`, `option` |
| `shift` | |

主键可以是字符（如 `d`、`1` 或 `,`），也可以是按键名称，如 `enter`、`escape`、`tab`、`space`、`backspace`、`delete`、`left`、`right`、`up`、`down`、`home`、`end`、`pageup`、`pagedown` 或 `f1` 到 `f12`。

按键跟随你的键盘布局：`ctrl+a` 匹配在当前布局下输入 “a” 的那个键。若要无视布局直接绑定物理按键，请将对应的美式键盘布局名称写在方括号中，例如 `ctrl+[KeyA]`。这些名称遵循 [W3C `KeyboardEvent.code` 取值](https://www.w3.org/TR/uievents-code/#code-value-tables)，如 `[Digit1]`、`[Slash]` 和 `[ArrowLeft]`。

编写主键时不要应用 Shift 效果。在美式布局上，加号应写作 `cmd+shift+=`，而不是 `cmd++`。绑定始终按未按下 Shift 时的主键进行匹配。

快捷键也可以是按顺序连续按下的多个按键，例如 `ctrl+b>c`。请参阅[按键序列](/customize/key-sequences)。

快捷键还可以分组到仅在进入时生效的模式中，例如用于调整窗格大小的模式。请参阅[按键模式](/customize/key-modes)。

## 移除快捷键 {#removing-a-shortcut}

`rex.unbind` 会移除某个按键的所有绑定。它既可以用于移除你自己设置的绑定，也可以用于解除客户端默认绑定的按键：

```lua
rex.unbind("cmd+d")
```

传入动作名称时，仅在该按键绑定到该动作时才移除它：

```lua
rex.unbind("cmd+t", "client.tab.new")
```

未绑定的按键不会被 Rex 处理，而是直接发送给当前聚焦的终端。

如果你想更改默认快捷键的行为，直接重新绑定即可，无需先解除绑定：

```lua
-- Cmd+K 改为清屏
rex.bind("cmd+k", "pane.send_key", { key = "ctrl+l" })
```

## 快捷键的解析优先级 {#how-shortcuts-are-resolved}

按键的含义可能来自三个地方，按优先级从低到高排列：

1. 客户端自带的默认快捷键。
2. 你的配置文件。
3. 你在客户端中直接设置的快捷键，例如通过应用的 **Change Shortcut...** 命令设置的快捷键。

因此，在应用中设置的快捷键优先级高于配置文件。如果配置文件中的某条绑定似乎没有生效，请检查应用中是否为同一个按键设置了自定义快捷键。

## 绑定 Lua 函数 {#binding-a-lua-function}

按键也可以绑定到一个 Lua 函数而非动作。返回 `true` 表示该按键已被处理：

```lua
rex.bind("ctrl+shift+n", function(ctx, ev)
  rex.session.new_window{
    layout = rex.layout.block{
      flavor = "com.superlogical.terminal.shell",
    },
  }
  return true
end)
```

该函数可以调用任何 Rex API，如上例中的 `rex.session.new_window`。完整列表请参阅 [Lua API 参考](/reference/lua)。

`ctx` 与[自定义动作](/customize/actions#the-run-function)收到的表相同。`ctx.origin` 为 `key`，`ctx.client_id` 为按下该按键的客户端。通过 `rex.client` 发出的调用（例如 `rex.client.perform`）会作用于该客户端。

如果函数返回 `false` 或不返回值，Rex 会继续尝试绑定在同一按键上的次新函数；如果所有函数都未处理该按键，则将其发送给当前聚焦的终端。

函数绑定没有名称，因此不会出现在命令面板中，也无法通过 CLI 运行。对于希望通过多种方式调用的操作，请定义一个[自定义动作](/customize/actions)并将按键绑定到该动作。

## 检查绑定 {#inspecting-bindings}

如果配置通过 `require` 加载了其他文件，它可以检查这些文件已经注册了哪些绑定，并移除不需要的部分。`rex.bindings()` 按注册顺序返回目前为止创建的所有绑定。

```lua
require("keys")

-- 移除 keys.lua 在 ctrl+b 下绑定的所有按键序列
for _, b in ipairs(rex.bindings()) do
  if b.key:find("ctrl+b>", 1, true) == 1 then
    rex.unbind(b)
  end
end
```

每条绑定都是一张包含 `key`、`mode`、`action`、`args` 和 `source`（创建它的文件名和行号）的表。将其中某一项传给 `rex.unbind` 可以精确移除该条绑定。

`rex.bindings` 还支持按 `key`、`mode` 或 `action` 过滤，例如 `rex.bindings{ action = "pane.split" }`。`rex.modes()` 对[按键模式](/customize/key-modes)也提供类似功能。

这些函数只能看到你的配置文件及其加载的文件，无法看到客户端的默认快捷键或在应用中设置的快捷键。

## 调试 {#debugging}

`rex config check` 会报告文件本身的错误，例如无法解析的按键：

```
$ rex config check
...
error init.lua:1: unknown key "foo"
Error: the configuration has errors
```

`rex keymap` 会向运行中的服务端查询已加载的内容，并列出每条绑定及其所在代码行：

```
$ rex keymap
KEY          ACTION          ARGS                  SOURCE
shift+cmd+d  pane.split      {"direction":"down"}  init.lua:2
cmd+e        pane.zoom       -                     init.lua:1
...
```

拼写错误的动作名称在 `rex config check` 中不会被视为错误，因为仅凭配置文件本身无法知道客户端拥有哪些动作。客户端会在加载 keymap 时将其报告为警告。
