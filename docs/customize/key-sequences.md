---
title: "按键序列"
canonical_url: https://www.superlogical.com/rex/docs/customize/key-sequences
---

# 按键序列

按键序列是指先后按下的两个或多个按键，例如先按 <kbd>Ctrl</kbd>+<kbd>B</kbd>，再按 <kbd>C</kbd>。按键序列与其他[键盘快捷键](/customize/keyboard-shortcuts)一样使用 `rex.bind` 绑定，各按键之间用 `>` 连接：

```lua
rex.bind("ctrl+b>c", "client.tab.new")
rex.bind("ctrl+b>z", "pane.zoom")
```

序列中的每个按键写法都与单个按键相同（包括修饰键）。按键序列的长度可以超过两个按键：

```lua
rex.bind("ctrl+b>shift+5", "pane.split", { direction = "right" })
rex.bind("ctrl+x>ctrl+k>s", "session.switch")
```

在输入按键序列中途按下 <kbd>Escape</kbd> 可以取消该序列。

## 示例：Tmux 绑定 {#example-tmux-bindings}

```lua
rex.bind("ctrl+b>c", "client.tab.new")
rex.bind("ctrl+b>n", "client.tab.next")
rex.bind("ctrl+b>p", "client.tab.previous")
-- 美式布局下的 % 和 "
rex.bind("ctrl+b>shift+5", "pane.split", { direction = "right" })
rex.bind("ctrl+b>shift+'", "pane.split", { direction = "down" })
rex.bind("ctrl+b>z", "pane.zoom")
rex.bind("ctrl+b>x", "pane.close")

-- 连续按两次 Ctrl+B 以向终端发送一个 Ctrl+B
rex.bind("ctrl+b>ctrl+b", "pane.send_key", { key = "ctrl+b" })
```

请注意最后一条绑定。一旦 <kbd>Ctrl</kbd>+<kbd>B</kbd> 用于启动按键序列，它本身就不再直接发送到终端，因此需要接收它的程序必须有其他发送方式。

## 单键绑定与按键序列的冲突 {#binding-vs-sequence-conflict}

一个按键要么立即执行动作，要么启动一个按键序列。它无法同时兼顾两者，因为 Rex 不可能停下来猜测你的意图。

当同一个按键同时以这两种方式绑定时，较新的绑定会生效，较旧的绑定永远不会执行：

```lua
rex.bind("cmd+k", "pane.zoom")         -- 永远不会执行
rex.bind("cmd+k>s", "session.switch")  -- cmd+k 用于启动按键序列
```

如果将这两行对调，按下 <kbd>Cmd</kbd>+<kbd>K</kbd> 会立即缩放窗格，按键序列则永远无法启动。

同样的规则也适用于[快捷键的三个来源](/customize/keyboard-shortcuts#how-shortcuts-are-resolved)之间。配置文件中的按键序列会屏蔽客户端为其首键提供的默认快捷键，而在应用中设置的快捷键则会屏蔽配置文件中以同一按键开头的按键序列。

Rex 不会为了避免冲突而重新排序。相反，客户端会收到一条警告，其中会列出冲突的双方绑定以及各自的定义位置。

## 移除按键序列 {#removing-a-sequence}

`rex.unbind` 每次只移除一条精确匹配的绑定：

```lua
rex.unbind("ctrl+b>c")   -- 仅移除这一条按键序列
rex.unbind("ctrl+b")     -- 仅移除单独的 ctrl+b，不影响任何按键序列
```

解除单个按键的绑定不会移除以它开头的按键序列。每条序列都必须使用其完整名称来解除绑定。未来版本的 Rex 将支持按前缀移除所有按键序列。

## 绑定 Lua 函数 {#binding-a-lua-function}

按键序列也可以运行一个 Lua 函数。该函数在按下序列的最后一个按键时被调用：

```lua
rex.bind("ctrl+x>ctrl+s", function(ctx, ev)
  -- ev.prefix 为 { "ctrl+x" }，ev.keybinding 为 "ctrl+s"
  return true
end)
```

`ev.keybinding` 是最后一个按键，`ev.prefix` 是它之前按键的列表。将同一个函数绑定到多条按键序列时，可以通过这两个字段判断实际按下的是哪一条。绑定到单个按键的函数没有 `ev.prefix`。

如果函数返回 `false` 或不返回值，只有最后一个按键会被发送给当前聚焦的终端。前面的按键已经被客户端消耗掉了。
