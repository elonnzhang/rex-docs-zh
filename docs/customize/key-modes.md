---
title: "按键模式"
canonical_url: https://www.superlogical.com/rex/docs/customize/key-modes
---

# 按键模式

按键模式是一组具名的[键盘快捷键](/customize/keyboard-shortcuts)，仅在该模式处于激活状态时生效。按键模式可以让普通按键暂时执行其他操作，例如让方向键用于调整窗格大小。在其他软件中，它有时也被称为“按键表”（key tables）。

```lua
rex.bind("cmd+r", "client.mode.enter", { name = "resize" })

rex.bind("resize/left", "pane.resize", { direction = "left" })
rex.bind("resize/right", "pane.resize", { direction = "right" })
rex.bind("resize/up", "pane.resize", { direction = "up" })
rex.bind("resize/down", "pane.resize", { direction = "down" })
```

按下 <kbd>Cmd</kbd>+<kbd>R</kbd> 进入该模式，此时方向键会调整当前聚焦窗格的大小。按下 <kbd>Escape</kbd> 退出该模式，方向键就会恢复原来的行为。

## 在模式中绑定按键 {#binding-a-key-in-a-mode}

要在某个模式中绑定按键，请在按键前加上模式名称和斜杠 `/`：

```lua
rex.bind("resize/shift+left", "pane.resize", {
  direction = "left",
  amount = 15,
})
```

只要有任意按键绑定到某个模式，该模式即自动存在。模式名称只能包含小写字母、数字、下划线和连字符。

斜杠后面的按键可以是模式外快捷键支持的任意写法，包括[按键序列](/customize/key-sequences)，例如 `resize/g>g`。

模式内的绑定与模式外的绑定相互独立。绑定 `resize/left` 不会改变 <kbd>Left</kbd> 在模式外的行为。

模式中的绑定必须指定一个动作名称。若要在模式中运行 Lua 代码，请定义一个[自定义动作](/customize/actions)并将其绑定到模式中。

## 进入和退出模式 {#entering-and-leaving-a-mode}

客户端提供了三个用于切换模式的动作，可以像其他动作一样进行绑定：

| 动作 | 说明 |
| --- | --- |
| `client.mode.enter` | 进入由 `name` 指定的模式。 |
| `client.mode.exit` | 退出当前模式。 |
| `client.mode.exit_all` | 退出所有模式。 |

<kbd>Escape</kbd> 也会退出当前模式，除非该模式将 <kbd>Escape</kbd> 绑定到了其他动作。

模式会一直保持激活，直到你主动退出。如果希望在执行一次快捷键后自动退出，可以在进入时传入 `once`：

```lua
rex.bind("cmd+r", "client.mode.enter", {
  name = "resize",
  once = true,
})
```

可以在一个模式内部再进入另一个模式。最近进入的模式会最先匹配，`client.mode.exit` 仅会退出当前最顶层的模式。

## 模式中未绑定的按键 {#unbound-keys-in-a-mode}

默认情况下，模式中没有绑定的按键会保持其在模式外的原有行为。在上述调整窗格大小的示例中，处于该模式时你仍然可以继续在终端里输入文字。

将模式声明为 `exclusive`（独占）可以改为忽略这些未绑定的按键：

```lua
rex.mode("resize", { exclusive = true })
```

当独占模式处于激活状态时，只有该模式自身的绑定才会生效。这可以防止你在以为自己正在调整窗格大小时不小心向终端输入内容。

只有在需要设置选项时才需要调用 `rex.mode`。目前 `exclusive` 是唯一的选项。

## 移除绑定 {#removing-bindings}

使用 `rex.unbind` 指定模式和按键，会移除该按键在此模式中的绑定，并在该模式中**屏蔽**（block）该按键。被屏蔽的按键在该模式激活期间不会执行任何操作，即使它在模式外已绑定了其他动作：

```lua
rex.unbind("resize/left")
```

传入动作名称则仅移除该条绑定，而不屏蔽该按键：

```lua
rex.unbind("resize/left", "pane.resize")
```

要移除整个模式（包括其所有绑定、被屏蔽的按键以及选项），请传入一张表：

```lua
rex.unbind{ mode = "resize" }
```

`rex.unbind("left")` 不会影响任何模式，`rex.unbind("resize/left")` 也不会影响模式外的 <kbd>Left</kbd>。

## 示例：调整窗格大小模式 {#example-resize-mode}

下面是一个完整的调整窗格大小模式示例，通过 <kbd>Cmd</kbd>+<kbd>R</kbd> 进入：

```lua
rex.mode("resize", { exclusive = true })
rex.bind("cmd+r", "client.mode.enter", { name = "resize" })

rex.bind("resize/left", "pane.resize", { direction = "left" })
rex.bind("resize/right", "pane.resize", { direction = "right" })
rex.bind("resize/up", "pane.resize", { direction = "up" })
rex.bind("resize/down", "pane.resize", { direction = "down" })

-- 按住 Shift 以增大调整步长
rex.bind("resize/shift+left", "pane.resize", {
  direction = "left",
  amount = 15,
})
rex.bind("resize/shift+right", "pane.resize", {
  direction = "right",
  amount = 15,
})

rex.bind("resize/=", "pane.balance")
rex.bind("resize/enter", "client.mode.exit")
```

## 调试 {#debugging}

`rex keymap` 会在绑定列表之后列出服务端加载的每个模式，以及它是否为独占模式和屏蔽了哪些按键：

```
$ rex keymap
KEY           ACTION       ARGS                  SOURCE
resize/left   pane.resize  {"direction":"left"}  init.lua:4
...

MODE    EXCLUSIVE  BLOCKED
resize  yes        -
```
