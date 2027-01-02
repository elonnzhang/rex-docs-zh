---
title: "Windows 设置参考"
canonical_url: https://www.superlogical.com/rex/docs/reference/windows-settings
---

# Windows 设置参考

本页列出了 Rex for Windows 中的每一项设置及其所在位置。

<div class="reference-page settings" hidden></div>

## 服务端 {#server}

### Rex 服务端 {#rex-server}

位于「设置 > 服务端 > Rex 服务端（Settings > Server > Rex Server）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-rex-server-install-rex-server-as-a-system-service" data-entry="Install Rex Server as a System Service"></span>将 Rex 服务端安装为系统服务 | 此操作需要管理员权限。 <span hidden>In Settings &gt; Server &gt; Rex Server.</span> |

### Tailscale {#tailscale}

位于「设置 > 服务端 > Tailscale（Settings > Server > Tailscale）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-tailscale-serve-over-tailscale" data-entry="Serve over Tailscale"></span>通过 Tailscale 提供服务 | 通过 Tailnet 连接到本地 Rex 服务端。 <span hidden>In Settings &gt; Server &gt; Tailscale.</span> |
| <span id="setting-tailscale-limit-access-to-your-tailscale-account" data-entry="Limit access to your Tailscale account"></span>仅限你的 Tailscale 账户访问 | Rex 会验证调用方是否已登录你的 Tailscale 账户。 <span hidden>In Settings &gt; Server &gt; Tailscale.</span> |
| <span id="setting-tailscale-preferred-hostname" data-entry="Preferred Hostname"></span>首选主机名 | 用于生成 Tailscale 地址。 <span hidden>In Settings &gt; Server &gt; Tailscale.</span> |
| <span id="setting-tailscale-tailscale-tags" data-entry="Tailscale Tags"></span>Tailscale 标签 | 可选。以带标签设备的方式运行，由你的 tailnet 策略决定谁可以连接。 <span hidden>In Settings &gt; Server &gt; Tailscale.</span> <span hidden>tag, acl, policy, tagged, device, 标签, 访问控制, 策略, 带标签, 设备</span> |
| <span id="setting-tailscale-tailscale-control-server" data-entry="Tailscale Control Server"></span>Tailscale 控制服务器 | 可选。自托管控制服务器的 URL。留空则使用 Tailscale 官方服务。 <span hidden>In Settings &gt; Server &gt; Tailscale.</span> <span hidden>headscale, login, server, url, self-hosted, coordination, 登录, 服务器, 网址, 自托管, 协调服务器</span> |

### 服务端版本 {#server-version}

位于「设置 > 服务端 > 服务端版本（Settings > Server > Server Version）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-server-version-server-channel" data-entry="Server Channel"></span>服务端通道 | 内置（Bundled）：随 Rex 附带的服务端。Snapshot：前沿版本，每次更改都会生成新构建，因此可能存在不稳定情况。Preview：供测试人员使用的标记构建版本。Stable：面向所有用户的正式发布版本（暂不可用）。需要启用开发者模式。 <span hidden>In Settings &gt; Server &gt; Server Version.</span> |
| <span id="setting-server-version-executable-path" data-entry="Executable Path"></span>可执行文件路径 | Rex 为本地服务端和 SSH 主机运行的 rex 可执行文件，例如 `C:\Users\you\Applications\Rex\rex.exe`。留空则使用随 Rex 附带的服务端。当策略仅允许程序从特定文件夹运行时使用此项。 <span hidden>In Settings &gt; Server &gt; Server Version.</span> <span hidden>rex.exe, executable, binary, path, server, ssh, policy, applocker, gpo, 可执行文件, 二进制文件, 路径, 服务端, 策略</span> |

## 通用 {#general}

### 安装 {#installation}

位于「设置 > 通用 > 安装（Settings > General > Installation）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-installation-start-rex-at-login" data-entry="Start Rex at Login"></span>登录时启动 Rex |  <span hidden>In Settings &gt; General &gt; Installation.</span> |

### 更新 {#updates}

位于「设置 > 通用 > 更新（Settings > General > Updates）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-updates-update-channel" data-entry="Update Channel"></span>更新通道 | Stable：面向所有用户的正式发布版本（暂不可用）。Preview：供测试人员使用的标记构建版本。Snapshot：前沿版本，包含每一个通过 CI 的提交，因此可能存在不稳定情况。需要启用开发者模式。 <span hidden>In Settings &gt; General &gt; Updates.</span> |
| <span id="setting-updates-check-for-updates" data-entry="Check for updates"></span>检查更新 | Rex 在后台检查更新的频率。「自动（Automatic）」每天检查一次，或在 Snapshot 通道下每小时检查一次。设为「手动（Manually）」时，Rex 仅在你主动触发时检查。 <span hidden>In Settings &gt; General &gt; Updates.</span> <span hidden>how often, frequency, interval, schedule, hourly, daily, weekly, hour, day, week, automatically, manually, never, off, disable, stop, 检查频率, 频率, 间隔, 计划, 每小时, 每天, 每周, 自动, 手动, 从不, 关闭, 禁用, 停止</span> |
| <span id="setting-updates-download-new-updates-when-available" data-entry="Download New Updates When Available"></span>有新更新时自动下载 | 在后台下载更新并提示安装。 <span hidden>In Settings &gt; General &gt; Updates.</span> |
| <span id="setting-updates-automatically-install-updates" data-entry="Automatically Install Updates"></span>自动安装更新 | 发现更新后立即安装。更新将在 Rex 重启后生效。 <span hidden>In Settings &gt; General &gt; Updates.</span> |

### 应用 {#app}

位于「设置 > 通用 > 应用（Settings > General > App）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-app-app-icon" data-entry="App Icon"></span>应用图标 | Rex 在任务栏、Alt+Tab、开始菜单及桌面快捷方式上显示的图标。 <span hidden>In Settings &gt; General &gt; App.</span> <span hidden>icon, taskbar, alt+tab, titlebar, rexie, vibe, shell, spookie, alternate, 图标, 任务栏, 标题栏, 备选图标</span> |
| <span id="setting-app-show-tray-icon" data-entry="Show Tray Icon"></span>显示托盘图标 | 服务端运行时在通知区域显示 Rex 图标。 <span hidden>In Settings &gt; General &gt; App.</span> <span hidden>notification area, system tray, taskbar, menu bar, 通知区域, 系统托盘, 任务栏, 菜单栏</span> |
| <span id="setting-app-restore-window-position" data-entry="Restore Window Position"></span>恢复窗口位置 | 重新打开窗口时，恢复到上次关闭 Rex 时的位置和大小。 <span hidden>In Settings &gt; General &gt; App.</span> <span hidden>remember, size, placement, position, location, startup, launch, 记住, 大小, 位置, 启动</span> |
| <span id="setting-app-minimize-to-tray-on-quit" data-entry="Minimize to Tray on Quit"></span>退出时最小化到托盘 | 关闭最后一个窗口后将 Rex 保留在系统托盘中。 <span hidden>In Settings &gt; General &gt; App.</span> <span hidden>notification area, system tray, close, last window, 通知区域, 系统托盘, 关闭, 最后一个窗口</span> |

### 客户端信息 {#client-info}

位于「设置 > 通用 > 客户端信息（Settings > General > Client Info）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-client-info-label" data-entry="Label"></span>标签 | 为此计算机命名，便于在客户端列表中显示以及在 rex 命令中指定目标设备。 <span hidden>In Settings &gt; General &gt; Client Info.</span> |
| <span id="setting-client-info-remote-control" data-entry="Remote Control"></span>远程控制 | 允许 Rex 和其他客户端在此应用中执行操作。 <span hidden>In Settings &gt; General &gt; Client Info.</span> |

## 远程主机 {#remote-hosts}

### SSH {#ssh}

位于「设置 > 远程主机 > SSH（Settings > Remote Hosts > SSH）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-ssh-ssh-agent" data-entry="SSH agent"></span>SSH 代理 | ssh 查找 ssh:// 主机密钥的来源：Windows 代理或自定义代理的套接字。 <span hidden>In Settings &gt; Remote Hosts &gt; SSH.</span> <span hidden>ssh-agent, keys, identity, socket, pipe, 1password, bitwarden, pageant, keepassxc, 密钥, 身份, 套接字, 管道</span> |
| <span id="setting-ssh-ssh-agent-socket" data-entry="SSH agent socket"></span>SSH 代理套接字 | 自定义代理的套接字或命名管道路径，例如 `\\.\pipe\openssh-ssh-agent`。当「SSH 代理」设为「自定义（Custom）」时使用。 <span hidden>In Settings &gt; Remote Hosts &gt; SSH.</span> <span hidden>ssh-agent, SSH_AUTH_SOCK, pipe, socket, 管道, 套接字</span> |

## 界面 {#interface}

### 快捷终端 {#quick-terminal}

位于「设置 > 界面 > 快捷终端（Settings > Interface > Quick Terminal）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-quick-terminal-shortcut" data-entry="Shortcut"></span>快捷键 | 可从任意应用呼出或隐藏快捷终端的快捷键。 <span hidden>In Settings &gt; Interface &gt; Quick Terminal.</span> |
| <span id="setting-quick-terminal-host" data-entry="Host"></span>主机 | 在本机或某台远程主机上打开快捷终端的会话。 <span hidden>In Settings &gt; Interface &gt; Quick Terminal.</span> <span hidden>quick terminal, host, server, remote, this computer, session, where, 快捷终端, 主机, 服务端, 远程, 本机, 会话</span> |
| <span id="setting-quick-terminal-open-on" data-entry="Open on"></span>打开位置 | 选择在鼠标所在显示器、活动窗口所在显示器或主显示器上打开快捷终端。 <span hidden>In Settings &gt; Interface &gt; Quick Terminal.</span> <span hidden>quick terminal, display, screen, monitor, mouse, pointer, cursor, active window, front window, multiple displays, primary display, main display, 快捷终端, 显示器, 屏幕, 鼠标, 指针, 光标, 活动窗口, 多显示器, 主显示器</span> |
| <span id="setting-quick-terminal-pin-to" data-entry="Pin to"></span>停靠位置 | 将快捷终端贴边打开在顶部、左侧、右侧或底部边缘。 <span hidden>In Settings &gt; Interface &gt; Quick Terminal.</span> <span hidden>quick terminal, pin, position, edge, side, top, bottom, left, right, quake, anchor, place, 快捷终端, 停靠, 位置, 边缘, 顶部, 底部, 左侧, 右侧, 锚点</span> |
| <span id="setting-quick-terminal-width" data-entry="Width"></span>宽度 | 设置停靠式快捷终端占显示器宽度的百分比。设为 0 则使用该停靠位置的默认值。 <span hidden>In Settings &gt; Interface &gt; Quick Terminal.</span> <span hidden>quick terminal, width, size, wide, percent, 快捷终端, 宽度, 尺寸, 宽, 百分比</span> |
| <span id="setting-quick-terminal-height" data-entry="Height"></span>高度 | 设置停靠式快捷终端占显示器高度的百分比。设为 0 则使用该停靠位置的默认值。 <span hidden>In Settings &gt; Interface &gt; Quick Terminal.</span> <span hidden>quick terminal, height, size, tall, percent, 快捷终端, 高度, 尺寸, 高, 百分比</span> |
| <span id="setting-quick-terminal-toolbar" data-entry="Toolbar"></span>工具栏 | 始终显示快捷终端的工具栏、悬停时显示或将其隐藏。 <span hidden>In Settings &gt; Interface &gt; Quick Terminal.</span> <span hidden>quick terminal, toolbar, tab bar, window controls, always show, on hover, hidden, chrome, 快捷终端, 工具栏, 标签栏, 窗口控制按钮, 始终显示, 悬停显示, 隐藏</span> |
| <span id="setting-quick-terminal-close-when-focus-is-lost" data-entry="Close when focus is lost"></span>失去焦点时关闭 | 点击其他窗口时自动隐藏快捷终端，或将其保持置顶。 <span hidden>In Settings &gt; Interface &gt; Quick Terminal.</span> <span hidden>quick terminal, focus, lose focus, click away, autohide, auto hide, hide, close, always on top, pin, stay on top, float, 快捷终端, 焦点, 失焦, 自动隐藏, 隐藏, 关闭, 置顶, 固定, 浮动</span> |
| <span id="setting-quick-terminal-hide-during-screen-sharing" data-entry="Hide during screen sharing"></span>屏幕共享时隐藏 | 在屏幕共享、录屏和截图中隐藏快捷终端。 <span hidden>In Settings &gt; Interface &gt; Quick Terminal.</span> <span hidden>quick terminal, screen sharing, share, recording, screenshot, capture, privacy, hide, 快捷终端, 屏幕共享, 共享, 录屏, 截图, 隐私, 隐藏</span> |

### 窗口 {#window}

位于「设置 > 界面 > 窗口（Settings > Interface > Window）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-window-titlebar-mode" data-entry="Titlebar Mode"></span>标题栏模式 | 「默认（Default）」将标签页放在标题栏中。「展开（Expanded）」让标题栏在标签页上方单独占一行。「紧凑（Compact）」使用更矮的标签栏。 <span hidden>In Settings &gt; Interface &gt; Window.</span> |
| <span id="setting-window-show-window-controls" data-entry="Show Window Controls"></span>显示窗口控制按钮 | 在标题栏中显示最小化、最大化和关闭按钮。隐藏后，可使用 Alt+F4 或任务栏来关闭或最小化窗口。 <span hidden>In Settings &gt; Interface &gt; Window.</span> <span hidden>minimize, maximize, restore, close, buttons, caption, titlebar, hide, 最小化, 最大化, 还原, 关闭, 按钮, 标题栏, 隐藏</span> |
| <span id="setting-window-ui-scale-factor" data-entry="UI Scale Factor"></span>界面缩放比例 | 缩放整个界面，包括界面文字和终端文字。 <span hidden>In Settings &gt; Interface &gt; Window.</span> |
| <span id="setting-window-ui-font-family" data-entry="UI Font Family"></span>界面字体 | 用于标签页、菜单和对话框的字体。 <span hidden>In Settings &gt; Interface &gt; Window.</span> |
| <span id="setting-window-ui-font-weight" data-entry="UI Font Weight"></span>界面字重 | 界面字体的字重。400 为常规。 <span hidden>In Settings &gt; Interface &gt; Window.</span> |
| <span id="setting-window-sidebar-text-size" data-entry="Sidebar Text Size"></span>侧边栏文字大小 | 设置侧边栏中主机、会话和标签页标题的文字大小。 <span hidden>In Settings &gt; Interface &gt; Window.</span> <span hidden>sidebar, text, font, size, tab, session, host, title, larger, bigger, 侧边栏, 文字, 字体, 大小, 标签页, 会话, 主机, 标题, 更大</span> |
| <span id="setting-window-boomer-mode" data-entry="Boomer Mode"></span>经典滚动条模式（Boomer Mode） | 更宽的滚动条，两端带有箭头按钮。 <span hidden>In Settings &gt; Interface &gt; Window.</span> <span hidden>scrollbar, scroll bar, arrows, buttons, bigger, wider, classic, accessibility, 滚动条, 箭头, 按钮, 更大, 更宽, 经典, 无障碍</span> |

### 标签页 {#tabs}

位于「设置 > 界面 > 标签页（Settings > Interface > Tabs）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-tabs-tab-placement" data-entry="Tab Placement"></span>标签页位置 | 在终端上方、左侧或右侧侧边栏，或终端下方显示标签页。 <span hidden>In Settings &gt; Interface &gt; Tabs.</span> |
| <span id="setting-tabs-toolbar-behavior" data-entry="Toolbar Behavior"></span>工具栏行为 | 选择「始终显示」工具栏、将其隐藏直至鼠标移至窗口对应边缘，或保持隐藏直至调用「显示工具栏」。仅在标签页位于终端上方或下方时生效。 <span hidden>In Settings &gt; Interface &gt; Tabs.</span> <span hidden>always show, on hover, hidden, never, reveal toolbar, auto-hide, autohide, hide tab bar, floating, titlebar, window controls, distraction free, minimal, full height, chrome, 始终显示, 悬停显示, 隐藏, 显示工具栏, 自动隐藏, 隐藏标签栏, 浮动, 标题栏, 窗口控制按钮, 沉浸模式, 极简</span> |
| <span id="setting-tabs-hide-tab-bar-when-there-s-only-one-tab" data-entry="Hide tab bar when there's only one tab"></span>仅有一个标签页时隐藏标签栏 | 当窗口中只有一个标签页时折叠标签栏。仅在标签页位于终端上方或下方时生效。 <span hidden>In Settings &gt; Interface &gt; Tabs.</span> <span hidden>single, lone, tab bar, titlebar, header, collapse, auto hide, 单个, 标签栏, 标题栏, 折叠, 自动隐藏</span> |
| <span id="setting-tabs-show-tab-close-on-hover" data-entry="Show Tab Close On Hover"></span>悬停时显示标签页关闭按钮 | 仅在鼠标悬停时于非活动标签页上显示关闭按钮。关闭后，侧边栏中的标签页仅在当前标签页上显示关闭按钮。 <span hidden>In Settings &gt; Interface &gt; Tabs.</span> |
| <span id="setting-tabs-closing-last-tab" data-entry="Closing last tab"></span>关闭最后一个标签页 | 关闭会话的最后一个标签页或其中程序退出时的行为。保留的会话会以无标签页状态保持打开，直至你新建标签页。 <span hidden>In Settings &gt; Interface &gt; Tabs.</span> <span hidden>when the last tab closes, close last tab, final tab, empty session, keep session open, keep session, close session, destroy session, end session, exit, ctrl-d, shell exits, program exits, no tabs, 关闭最后一个标签页, 最后一个标签页, 空会话, 保留会话, 关闭会话, 销毁会话, 结束会话, 退出, 程序退出, 无标签页</span> |
| <span id="setting-tabs-tabs-fill-available-space" data-entry="Tabs fill available space"></span>标签页填满可用空间 | 适用于水平标签页：等宽扩展标签页以填满标签栏。 <span hidden>In Settings &gt; Interface &gt; Tabs.</span> <span hidden>fill available space, tab width, stretch, expand, full width, equal width, maximum, capped, 填满可用空间, 标签页宽度, 拉伸, 扩展, 全宽, 等宽</span> |
| <span id="setting-tabs-show-tab-icons" data-entry="Show tab icons"></span>显示标签页图标 | 每个标签页显示的窗格图标数量。设为 0 可隐藏图标。 <span hidden>In Settings &gt; Interface &gt; Tabs.</span> <span hidden>icon, count, stack, panes, 图标, 数量, 堆叠, 窗格</span> |
| <span id="setting-tabs-use-color-for-tab-icons" data-entry="Use color for tab icons"></span>为标签页图标使用彩色 | 选择哪些标签页图标保留彩色。其余图标以单色绘制。 <span hidden>In Settings &gt; Interface &gt; Tabs.</span> <span hidden>icon, monochrome, grayscale, color, colour, 图标, 单色, 灰度, 彩色</span> |
| <span id="setting-tabs-shell-icon-theme" data-entry="Shell icon theme"></span>Shell 图标主题 | Shell 图标的颜色。「使用主题」会使用终端配色绘制，「使用主题强调色」则使用强调色绘制。 <span hidden>In Settings &gt; Interface &gt; Tabs.</span> <span hidden>icon, shell, terminal, color, colour, accent, 图标, 终端, 颜色, 强调色</span> |
| <span id="setting-tabs-keep-go-to-tab-in-the-current-session" data-entry="Keep Go to Tab in the current session"></span>将「前往标签页」限制在当前会话内 | 「前往标签页」「前往最后一个标签页」「下一个标签页」和「上一个标签页」仅统计当前会话的标签页。关闭后，侧边栏中的标签页会跨所有会话统一计数。 <span hidden>In Settings &gt; Interface &gt; Tabs.</span> <span hidden>number, numbers, shortcut, ctrl, shift, select tab, last tab, scope, session, sidebar, 数字, 快捷键, 选择标签页, 最后一个标签页, 范围, 会话, 侧边栏</span> |
| <span id="setting-tabs-show-tab-shortcuts-while-holding-modifiers" data-entry="Show tab shortcuts while holding modifiers"></span>按住修饰键时显示标签页快捷键 | 单独按住「前往标签页」的修饰键（默认为 Ctrl+Shift）即可显示每个标签页的快捷键。 <span hidden>In Settings &gt; Interface &gt; Tabs.</span> <span hidden>number, numbers, hint, keycap, shortcut, ctrl, shift, go to tab, select tab, 数字, 提示, 键帽, 快捷键, 前往标签页, 选择标签页</span> |
| <span id="setting-tabs-tab-shortcut-delay" data-entry="Tab shortcut delay"></span>标签页快捷键延迟 | 按住修饰键多少毫秒后显示标签页快捷键。 <span hidden>In Settings &gt; Interface &gt; Tabs.</span> <span hidden>number, numbers, hint, keycap, shortcut, delay, wait, hold, ms, milliseconds, 数字, 提示, 键帽, 快捷键, 延迟, 等待, 按住, 毫秒</span> |

### 窗格 {#panes}

位于「设置 > 界面 > 窗格（Settings > Interface > Panes）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-panes-inactive-pane-dim-amount" data-entry="Inactive Pane Dim Amount"></span>非活动窗格变暗程度 | 未聚焦窗格的变暗程度。 <span hidden>In Settings &gt; Interface &gt; Panes.</span> |
| <span id="setting-panes-pane-style" data-entry="Pane Style"></span>窗格样式 | 「舒适（Comfortable）」会在窗格周围添加圆角和间距。「紧凑（Compact）」则让窗格紧贴排列。 <span hidden>In Settings &gt; Interface &gt; Panes.</span> |
| <span id="setting-panes-pane-headers" data-entry="Pane Headers"></span>窗格标题栏 | 「始终显示」在每个窗格上方显示包含标题和按钮的标题栏。「悬停时显示」在鼠标移至对应区域时于终端上方悬浮显示标题和按钮。「隐藏」则不显示任何内容。 <span hidden>In Settings &gt; Interface &gt; Panes.</span> <span hidden>header, title, controls, buttons, split, float, maximize, close, show, hide, hover, never, 标题栏, 标题, 控制按钮, 按钮, 分屏, 浮动, 最大化, 关闭, 显示, 隐藏, 悬停</span> |
| <span id="setting-panes-padding-x" data-entry="Padding X"></span>水平内边距（Padding X） | 设置终端文本左右两侧的间距。 <span hidden>In Settings &gt; Interface &gt; Panes.</span> <span hidden>pane, padding, horizontal, x, left, right, side, inset, margin, gutter, terminal, 窗格, 内边距, 水平, 左右, 侧边, 边距, 终端</span> |
| <span id="setting-panes-padding-y" data-entry="Padding Y"></span>垂直内边距（Padding Y） | 设置终端文本下方的间距，以及在隐藏窗格标题栏时文本上方的间距。 <span hidden>In Settings &gt; Interface &gt; Panes.</span> <span hidden>pane, padding, vertical, y, top, bottom, inset, margin, terminal, 窗格, 内边距, 垂直, 上下, 顶部, 底部, 边距, 终端</span> |
| <span id="setting-panes-fill-with-program-colors" data-entry="Fill with program colors"></span>使用程序颜色填充 | 将背景色延伸到内边距区域。「自动（Automatic）」会跳过侧边边缘孤立的着色单元格，并且仅当边缘行两端共享同一颜色且该颜色覆盖了大部分区域时才填充上下内边距。 <span hidden>In Settings &gt; Interface &gt; Panes.</span> <span hidden>padding, color, colour, extend, background, editor, helix, vim, window-padding-color, 内边距, 颜色, 延伸, 背景, 编辑器</span> |
| <span id="setting-panes-include-pane-header" data-entry="Include pane header"></span>包含窗格标题栏 | 将背景色延伸到窗格标题栏中。 <span hidden>In Settings &gt; Interface &gt; Panes.</span> <span hidden>tint, header, program, background, color, colour, 着色, 标题栏, 程序, 背景, 颜色</span> |
| <span id="setting-panes-autobalance-splits" data-entry="Autobalance Splits"></span>自动平衡分屏 | 在打开或关闭窗格时均匀调整标签页中各窗格的大小，同时保留你手动拖动过的分隔线。 <span hidden>In Settings &gt; Interface &gt; Panes.</span> |
| <span id="setting-panes-focus-follows-mouse" data-entry="Focus Follows Mouse"></span>焦点跟随鼠标 | 无需点击，只需将鼠标指针移至窗格上方即可使其获得焦点。 <span hidden>In Settings &gt; Interface &gt; Panes.</span> |
| <span id="setting-panes-floating-taskbar-corner" data-entry="Floating Taskbar Corner"></span>浮动任务栏角落 | 选择最小化浮动窗口排列的角落，也可以直接拖动其中一个将其移至其他角落。 <span hidden>In Settings &gt; Interface &gt; Panes.</span> <span hidden>minimized, minimised, floating, windows, corner, anchor, dock, taskbar, capsules, 最小化, 浮动, 窗口, 角落, 锚点, 任务栏, 胶囊</span> |

### 活动窗格 {#active-pane}

位于「设置 > 界面 > 活动窗格（Settings > Interface > Active Pane）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-active-pane-highlight-active-pane-edges" data-entry="Highlight Active Pane Edges"></span>高亮活动窗格边缘 | 高亮显示当前聚焦窗格的边缘，高亮会随焦点在窗格间移动。 <span hidden>In Settings &gt; Interface &gt; Active Pane.</span> <span hidden>border, outline, 边框, 轮廓</span> |
| <span id="setting-active-pane-highlight-color" data-entry="Highlight Color"></span>高亮颜色 | 使用强调色、终端调色板颜色或终端文本颜色绘制高亮边框。 <span hidden>In Settings &gt; Interface &gt; Active Pane.</span> <span hidden>active, pane, border, outline, 活动, 窗格, 边框, 轮廓</span> |
| <span id="setting-active-pane-highlight-opacity" data-entry="Highlight Opacity"></span>高亮不透明度 | 高亮边框的绘制浓度。非活动窗口会进一步调暗。 <span hidden>In Settings &gt; Interface &gt; Active Pane.</span> <span hidden>active, pane, border, outline, transparency, strength, 活动, 窗格, 边框, 轮廓, 透明度, 强度</span> |
| <span id="setting-active-pane-animate-active-pane-highlight" data-entry="Animate Active Pane Highlight"></span>为活动窗格高亮播放动画 | 「淡入淡出（Fade）」让高亮交叉淡入新聚焦窗格。「移动（Move）」让其平滑滑向新窗格。「关闭（Off）」则立即切换。 <span hidden>In Settings &gt; Interface &gt; Active Pane.</span> <span hidden>border, outline, 边框, 轮廓</span> |

### 关闭 {#closing}

位于「设置 > 界面 > 关闭（Settings > Interface > Closing）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-closing-confirm-before-closing" data-entry="Confirm before closing"></span>关闭前确认 | 「从不」会在不询问的情况下直接关闭标签页、窗格和窗口。「自动」仅在其中运行着 vim 或 ssh 等程序时询问。「始终」则每次关闭前都会询问。 <span hidden>In Settings &gt; Interface &gt; Closing.</span> <span hidden>ask before closing, close confirmation, confirm close, confirmation, warn before closing, warning, prompt, are you sure, running program, busy, close tab, close pane, close window, never, automatic, always, 关闭前询问, 关闭确认, 确认, 警告, 提示, 运行中的程序, 忙碌, 关闭标签页, 关闭窗格, 关闭窗口, 从不, 自动, 始终</span> |
| <span id="setting-closing-undo-close-time-limit" data-entry="Undo Close time limit"></span>撤销关闭时间限制 | 在多久之后无法恢复已关闭的窗格或标签页。在倒计时结束前，已关闭的程序会继续运行，以便「撤销关闭」将其恢复。「关闭」则会立即结束这些程序。 <span hidden>In Settings &gt; Interface &gt; Closing.</span> <span hidden>undo, close, reopen, restore, closed, pane, tab, session, seconds, minutes, duration, off, 撤销, 关闭, 重新打开, 恢复, 已关闭, 窗格, 标签页, 会话, 秒, 分钟, 时长, 关闭</span> |

### 菜单与提示 {#menus-and-toasts}

位于「设置 > 界面 > 菜单与提示（Settings > Interface > Menus and Toasts）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-menus-and-toasts-use-native-context-menus" data-entry="Use Native Context Menus"></span>使用原生右键菜单 | 使用系统原生右键菜单，而非 Rex 自带菜单。 <span hidden>In Settings &gt; Interface &gt; Menus and Toasts.</span> |
| <span id="setting-menus-and-toasts-show-copy-paste-toasts" data-entry="Show Copy Paste Toasts"></span>显示复制粘贴提示 | 向终端复制或粘贴文本时显示提示。 <span hidden>In Settings &gt; Interface &gt; Menus and Toasts.</span> |
| <span id="setting-menus-and-toasts-show-key-sequence-hints" data-entry="Show key sequence hints"></span>显示按键序列提示 | 在按下序列的第一个按键（例如 Ctrl+B C）后，提示接下来可以按哪些键。关闭后按键序列仍可正常使用，且各模式仍会显示其按键提示。 <span hidden>In Settings &gt; Interface &gt; Menus and Toasts.</span> <span hidden>keyboard, chord, prefix, leader, which-key, shortcut, keybind, 键盘, 组合键, 前缀键, 引导键, 快捷键, 按键绑定</span> |
| <span id="setting-menus-and-toasts-open-menu-with-alt" data-entry="Open menu with Alt"></span>按 Alt 打开菜单 | 单独按下并松开 Alt 键即可打开主菜单。如果你在切换输入法或使用 Alt 输入时会误触发菜单，可关闭此项。 <span hidden>In Settings &gt; Interface &gt; Menus and Toasts.</span> <span hidden>alt, menu, menu bar, keyboard, ime, input method, japanese, focus, 菜单, 菜单栏, 键盘, 输入法, 焦点</span> |

### 键盘 {#keyboard}

位于「设置 > 界面 > 键盘（Settings > Interface > Keyboard）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-keyboard-vim-motions-in-list-search-fields" data-entry="Vim motions in list search fields"></span>在列表搜索框中使用 Vim 移动 | 在命令面板和各类选择器中使用 Ctrl+J 和 Ctrl+K 上下移动高亮项。关闭后，Ctrl+K 将恢复为删除至行尾。 <span hidden>In Settings &gt; Interface &gt; Keyboard.</span> <span hidden>vim, ctrl+j, ctrl+k, ctrl-j, ctrl-k, control j, control k, kill line, delete to end of line, emacs, list navigation, move highlight, command palette, session picker, font picker, search field, Vim 移动, 删除到行尾, 列表导航, 移动高亮, 命令面板, 会话选择器, 字体选择器, 搜索框</span> |

### 动画 {#animation}

位于「设置 > 界面 > 动画（Settings > Interface > Animation）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-animation-disable-animations" data-entry="Disable Animations"></span>禁用动画 | 关闭所有动画。 <span hidden>In Settings &gt; Interface &gt; Animation.</span> |
| <span id="setting-animation-animation-speed-multiplier" data-entry="Animation Speed Multiplier"></span>动画速度倍率 | 动画播放速度。 <span hidden>In Settings &gt; Interface &gt; Animation.</span> |
| <span id="setting-animation-show-cursor-trail-in-inputs" data-entry="Show cursor trail in inputs"></span>在输入框中显示光标拖尾 | 在文本输入框中移动光标时显示拖尾动画。 <span hidden>In Settings &gt; Interface &gt; Animation.</span> |

### 渲染 {#rendering}

位于「设置 > 界面 > 渲染（Settings > Interface > Rendering）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-rendering-preferred-gpu-driver" data-entry="Preferred GPU Driver"></span>首选 GPU 驱动 | Rex 在 Windows 上的渲染方式。 <span hidden>In Settings &gt; Interface &gt; Rendering.</span> |
| <span id="setting-rendering-enable-vsync" data-entry="Enable VSync"></span>启用垂直同步 | 将画面帧同步至显示器刷新率。 <span hidden>In Settings &gt; Interface &gt; Rendering.</span> |
| <span id="setting-rendering-max-fps" data-entry="Max FPS"></span>最大帧率（Max FPS） | Rex 每秒绘制的最大帧数（至少为 30）。设为 0 表示匹配显示器刷新率。 <span hidden>In Settings &gt; Interface &gt; Rendering.</span> <span hidden>fps, frame rate, refresh rate, hz, cpu, battery, power, 帧率, 刷新率, 电池, 功耗</span> |

### 声音 {#sounds}

位于「设置 > 界面 > 声音（Settings > Interface > Sounds）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-sounds-disable-all-sounds" data-entry="Disable All Sounds"></span>禁用所有声音 | 关闭所有声音。 <span hidden>In Settings &gt; Interface &gt; Sounds.</span> |
| <span id="setting-sounds-sound-volume" data-entry="Sound Volume"></span>声音音量 | 所有声音的音量。 <span hidden>In Settings &gt; Interface &gt; Sounds.</span> |

## 主题 {#themes}

### 外观 {#appearance}

位于「设置 > 主题 > 外观（Settings > Themes > Appearance）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-appearance-theme" data-entry="Theme"></span>主题 | 跟随系统的浅色或深色模式，或强制使用其中一种。 <span hidden>In Settings &gt; Themes &gt; Appearance.</span> |
| <span id="setting-appearance-interface-style" data-entry="Interface Style"></span>界面风格 | 「玻璃（Glass）」会添加柔和的渐变与高光，并模糊设置窗口、菜单和命令面板后方的内容。「经典（Classic）」则保持一切扁平且不透明。 <span hidden>In Settings &gt; Themes &gt; Appearance.</span> <span hidden>glass, classic, gradient, flat, material, shadow, highlight, rim, solid, blur, frosted, translucent, opaque, 玻璃, 经典, 渐变, 扁平, 材质, 阴影, 高光, 边缘光, 模糊, 毛玻璃, 半透明, 不透明</span> |
| <span id="setting-appearance-pane-material" data-entry="Pane Material"></span>窗格材质 | 在「玻璃」界面风格下，选择常规窗格或玻璃窗格（后者边缘会采样附近内容）。 <span hidden>In Settings &gt; Themes &gt; Appearance.</span> <span hidden>pane glass, glass panes, regular panes, standard panes, plain panes, pane rim, sampled rim, edge light, glint, specular highlight, border, 玻璃窗格, 常规窗格, 标准窗格, 窗格边缘, 边缘光, 镜面高光, 边框</span> |
| <span id="setting-appearance-tint-with-theme" data-entry="Tint With Theme"></span>随主题着色 | 将调色板应用于整个应用，而不仅仅是终端。 <span hidden>In Settings &gt; Themes &gt; Appearance.</span> |

### 外观效果 {#appearance-effects}

位于「设置 > 主题 > 外观效果（Settings > Themes > Appearance Effects）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-appearance-effects-specular-highlights" data-entry="Specular Highlights"></span>镜面高光 | 在「玻璃」界面风格下为标签页、窗格和按钮边缘呈现环境光效果。关闭此项可降低 GPU 占用。 <span hidden>In Settings &gt; Themes &gt; Appearance Effects.</span> <span hidden>specular, highlights, rim, rims, edge light, edge lighting, edge glow, glow, glass edges, ambient light, reflections, gpu, 镜面高光, 高光, 边缘光, 发光, 玻璃边缘, 环境光, 反射</span> |
| <span id="setting-appearance-effects-reflect-highlighted-edges" data-entry="Reflect Highlighted Edges"></span>反射高亮边缘 | 镜面高光会反射附近活动窗格高亮的光线。需要同时启用玻璃窗格和「高亮活动窗格边缘」。 <span hidden>In Settings &gt; Themes &gt; Appearance Effects.</span> <span hidden>reflect, reflection, highlighted edges, rim, edge lighting, glow, active pane border, focus border, tint, light, 反射, 高亮边缘, 边缘光, 发光, 活动窗格边框, 焦点边框, 着色</span> |

### 颜色 {#colors}

位于「设置 > 主题 > 颜色（Settings > Themes > Colors）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-colors-use-system-accent-color" data-entry="Use System Accent Color"></span>使用系统强调色 | 将 Windows 系统强调色用于界面强调色和终端选区。 <span hidden>In Settings &gt; Themes &gt; Colors.</span> |
| <span id="setting-colors-accent-color-dark-mode" data-entry="Accent Color (Dark Mode)"></span>强调色（深色模式） | 在深色模式下覆盖调色板的强调色。 <span hidden>In Settings &gt; Themes &gt; Colors.</span> |
| <span id="setting-colors-accent-color-light-mode" data-entry="Accent Color (Light Mode)"></span>强调色（浅色模式） | 在浅色模式下覆盖调色板的强调色。 <span hidden>In Settings &gt; Themes &gt; Colors.</span> |
| <span id="setting-colors-adaptive-color-palette" data-entry="Adaptive Color Palette"></span>自适应调色板 | 调整调色板颜色以提升可读性。 <span hidden>In Settings &gt; Themes &gt; Colors.</span> |

### 窗口背景 {#window-background}

位于「设置 > 主题 > 窗口背景（Settings > Themes > Window Background）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-window-background-use-transparent-background" data-entry="Use Transparent Background"></span>使用透明背景 | 使窗口背景变为透明。 <span hidden>In Settings &gt; Themes &gt; Window Background.</span> |
| <span id="setting-window-background-background-opacity" data-entry="Background Opacity"></span>背景不透明度 | 开启「随主题着色」时，主题颜色覆盖透明背景的程度。0 表示完全显示背景材质，1 表示完全遮盖。 <span hidden>In Settings &gt; Themes &gt; Window Background.</span> <span hidden>window, window background opacity, opacity, transparency, alpha, translucent, see-through, background-opacity, mica, acrylic, strength, 窗口, 窗口背景不透明度, 不透明度, 透明度, 半透明, 强度</span> |
| <span id="setting-window-background-window-backdrop" data-entry="Window Backdrop"></span>窗口背景材质 | 透过透明背景显示的内容。「云母（Mica）」会用桌面壁纸为其着色，「亚克力（Acrylic）」则会模糊其后方的窗口。 <span hidden>In Settings &gt; Themes &gt; Window Background.</span> <span hidden>mica, acrylic, blur, glass, frosted, translucent, transparency, material, 云母, 亚克力, 模糊, 玻璃, 毛玻璃, 半透明, 透明度, 材质</span> |

### 深色模式 {#dark-mode}

位于「设置 > 主题 > 深色模式（Settings > Themes > Dark Mode）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-dark-mode-dark-theme-color-palette" data-entry="Dark Theme Color Palette"></span>深色主题调色板 | 深色模式下终端使用的调色板。 <span hidden>In Settings &gt; Themes &gt; Dark Mode.</span> |
| <span id="setting-dark-mode-use-extended-dark-theme-palette" data-entry="Use Extended Dark Theme Palette"></span>使用扩展深色主题调色板 | 在深色模式下使用主题定义的 16–255 号颜色，而非 xterm 标准调色板。 <span hidden>In Settings &gt; Themes &gt; Dark Mode.</span> <span hidden>extended palette, extended colors, extended colours, 16, 255, 256 colors, xterm, standard palette, color cube, colour cube, grayscale ramp, greyscale ramp, generated palette, palette-generate, compatibility, dark mode, 扩展调色板, 扩展颜色, 256 色, 标准调色板, 灰度阶, 兼容性, 深色模式</span> |

### 浅色模式 {#light-mode}

位于「设置 > 主题 > 浅色模式（Settings > Themes > Light Mode）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-light-mode-light-theme-color-palette" data-entry="Light Theme Color Palette"></span>浅色主题调色板 | 浅色模式下终端使用的调色板。 <span hidden>In Settings &gt; Themes &gt; Light Mode.</span> |
| <span id="setting-light-mode-use-extended-light-theme-palette" data-entry="Use Extended Light Theme Palette"></span>使用扩展浅色主题调色板 | 在浅色模式下使用主题定义的 16–255 号颜色，而非 xterm 标准调色板。 <span hidden>In Settings &gt; Themes &gt; Light Mode.</span> <span hidden>extended palette, extended colors, extended colours, 16, 255, 256 colors, xterm, standard palette, color cube, colour cube, grayscale ramp, greyscale ramp, generated palette, palette-generate, compatibility, light mode, 扩展调色板, 扩展颜色, 256 色, 标准调色板, 灰度阶, 兼容性, 浅色模式</span> |

## 终端 {#terminal}

### 排版 {#typography}

位于「设置 > 终端 > 排版（Settings > Terminal > Typography）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-typography-terminal-font-family" data-entry="Terminal font family"></span>终端字体系列 | 终端使用的字体。未安装时回退到默认字体。 <span hidden>In Settings &gt; Terminal &gt; Typography.</span> |
| <span id="setting-typography-show-all-fonts" data-entry="Show all fonts"></span>显示所有字体 | 在终端字体系列列表中显示所有已安装的字体，而不仅限于等宽字体。 <span hidden>In Settings &gt; Terminal &gt; Typography.</span> |
| <span id="setting-typography-font-style" data-entry="Font style"></span>字体样式 | 选择终端字体已安装的字面变体，例如 Light 或 Book。 <span hidden>In Settings &gt; Terminal &gt; Typography.</span> <span hidden>face, variant, italic, oblique, regular, light, medium, semibold, book, condensed, width, 字面, 变体, 斜体, 倾斜, 常规, 细体, 中等, 中黑, 半粗体, 紧缩, 宽度</span> |
| <span id="setting-typography-font-size" data-entry="Font size"></span>字号 | 以磅（pt）为单位设置终端字体大小。 <span hidden>In Settings &gt; Terminal &gt; Typography.</span> |
| <span id="setting-typography-font-weight" data-entry="Font weight"></span>字重 | 终端字体的粗细。400 为常规字重。 <span hidden>In Settings &gt; Terminal &gt; Typography.</span> |
| <span id="setting-typography-line-height" data-entry="Line height"></span>行高 | 增加或减少终端行之间的间距。1 为字体的自然行高。 <span hidden>In Settings &gt; Terminal &gt; Typography.</span> <span hidden>cell height, line spacing, leading, adjust-cell-height, spacing, taller, compact, multiplier, 单元格高度, 行距, 间距, 更高, 紧凑, 倍率</span> |
| <span id="setting-typography-render-bold-and-italic" data-entry="Render bold and italic"></span>渲染粗体和斜体 | 绘制粗体和斜体文本、仅绘制其中一种，或两者都不绘制。 <span hidden>In Settings &gt; Terminal &gt; Typography.</span> <span hidden>font-style-bold, font-style-italic, disable bold, no bold, disable italic, no italic, upright, regular, bold, italic, 禁用粗体, 禁用斜体, 正体, 常规, 粗体, 斜体</span> |
| <span id="setting-typography-force-bold-and-italic-styles" data-entry="Force bold and italic styles"></span>强制合成粗体和斜体 | 对不含原生样式的字体使用伪粗体和伪斜体渲染。 <span hidden>In Settings &gt; Terminal &gt; Typography.</span> <span hidden>font-synthetic-style, synthetic, synthesize, pseudo bold, fake bold, faux bold, fake italic, faux italic, oblique, missing bold, missing italic, pixel font, 合成样式, 伪粗体, 伪斜体, 倾斜, 缺失粗体, 缺失斜体, 像素字体</span> |

### 颜色 {#colors-1}

位于「设置 > 终端 > 颜色（Settings > Terminal > Colors）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-colors-force-theme-palette-for-text" data-entry="Force theme palette for text"></span>文本强制使用主题调色板 | 将文本颜色映射到最接近的主题颜色。 <span hidden>In Settings &gt; Terminal &gt; Colors.</span> <span hidden>force theme colors, force theme colours, remap, match colors, palette, ansi, rgb, truecolor, true color, 256 colors, extended colors, replace, consistent, 强制主题颜色, 重映射, 匹配颜色, 调色板, 真彩色, 256 色, 扩展颜色, 替换, 一致</span> |
| <span id="setting-colors-bold-text-uses-bright-colors" data-entry="Bold text uses bright colors"></span>粗体文本使用亮色 | 始终使用主题的 ANSI 亮色绘制粗体文本，或仅在浅色或深色主题下启用。 <span hidden>In Settings &gt; Terminal &gt; Colors.</span> <span hidden>use bright colors for bold text, bold, bright, bold is bright, bold-is-bright, bold-color, colour, ansi, emphasis, highlight, ghostty, light, dark, appearance, 粗体亮色, 粗体, 亮色, 强调, 高亮, 浅色, 深色, 外观</span> |

### 光标 {#cursor}

位于「设置 > 终端 > 光标（Settings > Terminal > Cursor）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-cursor-cursor-style" data-entry="Cursor style"></span>光标样式 | 终端光标的形状。 <span hidden>In Settings &gt; Terminal &gt; Cursor.</span> <span hidden>shape, beam, caret, bar, block, underline, 形状, 竖线, 块状, 下划线</span> |
| <span id="setting-cursor-force-style" data-entry="Force style"></span>强制样式 | 忽略程序更改光标形状的请求。 <span hidden>In Settings &gt; Terminal &gt; Cursor.</span> <span hidden>override, application, ignore, shape, 覆盖, 应用, 忽略, 形状</span> |
| <span id="setting-cursor-blink-cursor" data-entry="Blink cursor"></span>光标闪烁 | 让终端光标闪烁。 <span hidden>In Settings &gt; Terminal &gt; Cursor.</span> |
| <span id="setting-cursor-blink-speed" data-entry="Blink speed"></span>闪烁速度 | 控制光标的闪烁快慢。「系统」跟随系统设置；「自定义」使用「闪烁间隔」。 <span hidden>In Settings &gt; Terminal &gt; Cursor.</span> <span hidden>flashing, steady, slow, fast, normal, system, custom, 闪烁, 常亮, 慢, 快, 正常, 系统, 自定义</span> |
| <span id="setting-cursor-blink-interval" data-entry="Blink interval"></span>闪烁间隔 | 当「闪烁速度」设为「自定义」时，以毫秒为单位设置光标闪烁间隔。 <span hidden>In Settings &gt; Terminal &gt; Cursor.</span> <span hidden>speed, duration, frequency, ms, milliseconds, custom, 速度, 持续时间, 频率, 毫秒, 自定义</span> |
| <span id="setting-cursor-adjust-thickness" data-entry="Adjust thickness"></span>调整粗细 | 设置光标的线条粗细（0.5 到 3 像素）：控制竖线和下划线的宽度，以及块状光标的边框。 <span hidden>In Settings &gt; Terminal &gt; Cursor.</span> <span hidden>cursor thickness, width, weight, stroke, thick, thin, bold, pixels, px, adjust-cursor-thickness, outline, border, hollow, inactive, unfocused, 光标粗细, 宽度, 描边, 粗, 细, 像素, 轮廓, 边框, 空心, 非活动, 未聚焦</span> |
| <span id="setting-cursor-rounded-corners" data-entry="Rounded corners"></span>圆角 | 将光标的边角变为圆角。 <span hidden>In Settings &gt; Terminal &gt; Cursor.</span> <span hidden>round, rounded cursor, corner radius, capsule, pill, soft, insertion point, square, 圆角, 圆角光标, 圆角半径, 胶囊, 柔和, 插入点, 方角</span> |
| <span id="setting-cursor-hide-mouse-while-typing" data-entry="Hide mouse while typing"></span>输入时隐藏鼠标 | 在终端中输入时隐藏鼠标指针，移动鼠标后重新显示。 <span hidden>In Settings &gt; Terminal &gt; Cursor.</span> |

### 光标着色器 {#cursor-shader}

位于「设置 > 终端 > 光标着色器（Settings > Terminal > Cursor Shader）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-cursor-shader-cursor-shader" data-entry="Cursor shader"></span>光标着色器 | 终端光标移动时显示的特效。 <span hidden>In Settings &gt; Terminal &gt; Cursor Shader.</span> |

### 滚动 {#scrolling}

位于「设置 > 终端 > 滚动（Settings > Terminal > Scrolling）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-scrolling-smooth-scrolling" data-entry="Smooth scrolling"></span>平滑滚动 | 在终端中启用滚动动画。 <span hidden>In Settings &gt; Terminal &gt; Scrolling.</span> |
| <span id="setting-scrolling-scroll-speed-multiplier" data-entry="Scroll speed multiplier"></span>滚动速度倍率 | 控制鼠标滚轮和触控板滚动终端的距离。1 跟随系统设置的每格滚动行数。 <span hidden>In Settings &gt; Terminal &gt; Scrolling.</span> <span hidden>wheel, mouse, trackpad, touchpad, sensitivity, fast, slow, mouse-scroll-multiplier, 滚轮, 鼠标, 触控板, 灵敏度, 快, 慢</span> |
| <span id="setting-scrolling-scroll-with-wheel-click" data-entry="Scroll with wheel click"></span>按住滚轮滚动 | 按住鼠标滚轮并移动鼠标以滚动。关闭后会将滚轮点击发送给终端中运行的程序。 <span hidden>In Settings &gt; Terminal &gt; Scrolling.</span> <span hidden>middle, click, button, autoscroll, auto-scroll, pan, drag, mouse, 中键, 点击, 按钮, 自动滚动, 平移, 拖动, 鼠标</span> |
| <span id="setting-scrolling-ctrl-scroll-changes-font-size" data-entry="Ctrl+scroll changes font size"></span>Ctrl+滚轮缩放字号 | 按住 Ctrl 并滚动鼠标滚轮以放大或缩小字体。 <span hidden>In Settings &gt; Terminal &gt; Scrolling.</span> <span hidden>zoom, wheel, mouse, font, size, bigger, smaller, 缩放, 滚轮, 鼠标, 字体, 字号, 放大, 缩小</span> |

### 选择 {#selection}

位于「设置 > 终端 > 选择（Settings > Terminal > Selection）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-selection-copy-on-selection" data-entry="Copy on selection"></span>选中即复制 | 选中文本时自动将其复制到剪贴板。 <span hidden>In Settings &gt; Terminal &gt; Selection.</span> |
| <span id="setting-selection-play-animation-on-copy" data-entry="Play animation on copy"></span>复制时播放动画 | 复制时闪烁显示选区。 <span hidden>In Settings &gt; Terminal &gt; Selection.</span> |
| <span id="setting-selection-paste-on-right-click" data-entry="Paste on right click"></span>右键粘贴 | 右键点击时从剪贴板粘贴。 <span hidden>In Settings &gt; Terminal &gt; Selection.</span> |
| <span id="setting-selection-paste-on-middle-click" data-entry="Paste on middle click"></span>中键粘贴 | 在终端中点击鼠标滚轮时从剪贴板粘贴。开启此项时，「按住滚轮滚动」在终端中不会生效。 <span hidden>In Settings &gt; Terminal &gt; Selection.</span> <span hidden>wheel, button, mouse, xterm, 滚轮, 按钮, 鼠标</span> |
| <span id="setting-selection-warn-before-pasting" data-entry="Warn before pasting"></span>粘贴前警告 | 在粘贴可能执行命令的文本（例如向未启用括号粘贴模式的程序粘贴多行内容）前进行询问。 <span hidden>In Settings &gt; Terminal &gt; Selection.</span> |
| <span id="setting-selection-use-compose-input-on-unsafe-paste" data-entry="Use Compose Input on unsafe paste"></span>不安全粘贴时使用撰写输入 | 在「撰写输入」中打开可能执行命令的文本，以便在发送前检查和编辑。仅在开启「粘贴前警告」时生效。 <span hidden>In Settings &gt; Terminal &gt; Selection.</span> <span hidden>compose, composer, paste, clipboard, multiline, multiple lines, review, edit, warning, 撰写, 编辑器, 粘贴, 剪贴板, 多行, 检查, 编辑, 警告</span> |
| <span id="setting-selection-trim-trailing-whitespace-when-pasting" data-entry="Trim trailing whitespace when pasting"></span>粘贴时去除行尾空白 | 粘贴单行内容时移除末尾的空格和换行符。不适用于多行内容或使用括号粘贴模式的程序。 <span hidden>In Settings &gt; Terminal &gt; Selection.</span> <span hidden>newline, new line, line break, space, strip, remove, clipboard, return, enter, 换行符, 空格, 去除, 移除, 剪贴板, 回车</span> |

### 链接 {#links}

位于「设置 > 终端 > 链接（Settings > Terminal > Links）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-links-links-that-open-apps" data-entry="Links that open apps"></span>打开应用的链接 | 网页、邮件和文件链接会直接打开。其他链接（如 ssh://）会启动其注册的应用，而终端中的任何程序都可以打印此类链接。 <span hidden>In Settings &gt; Terminal &gt; Links.</span> <span hidden>custom scheme, protocol, handler, url, vscode, ssh, ask, always open, never open, trusted, 自定义协议, 协议, 处理程序, 询问, 始终打开, 从不打开, 受信任</span> |

### 选区颜色 {#selection-colors}

位于「设置 > 终端 > 选区颜色（Settings > Terminal > Selection Colors）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-selection-colors-selection-foreground" data-entry="Selection Foreground"></span>选区前景色 | 选择选中文本的文字颜色。 <span hidden>In Settings &gt; Terminal &gt; Selection Colors.</span> <span hidden>foreground, text color, colour, contrast, invert, inverse, 前景色, 文字颜色, 对比度, 反转</span> |
| <span id="setting-selection-colors-selection-background" data-entry="Selection Background"></span>选区背景色 | 选择选中文本背后的填充颜色。 <span hidden>In Settings &gt; Terminal &gt; Selection Colors.</span> <span hidden>background, highlight color, colour, fill, invert, inverse, 背景色, 高亮颜色, 填充, 反转</span> |

### 上传 {#uploads}

位于「设置 > 终端 > 上传（Settings > Terminal > Uploads）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-uploads-files-to-upload-at-once" data-entry="Files to upload at once"></span>同时上传文件数 | 单次拖放时同时复制到另一台主机的文件数量。 <span hidden>In Settings &gt; Terminal &gt; Uploads.</span> <span hidden>upload, uploads, drop, drag, copy, files, parallel, concurrent, simultaneous, at once, transfer, 上传, 拖放, 拖动, 复制, 文件, 并行, 并发, 同时, 传输</span> |

### 撰写输入 {#compose-input}

位于「设置 > 终端 > 撰写输入（Settings > Terminal > Compose Input）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-compose-input-send-with" data-entry="Send with"></span>发送快捷键 | 设为 Ctrl+Enter 时，按 Enter 换行；设为 Enter 时，按 Shift+Enter 换行。 <span hidden>In Settings &gt; Terminal &gt; Compose Input.</span> <span hidden>compose, composer, message, enter, return, ctrl, newline, new line, submit, 撰写, 编辑器, 消息, 回车, 换行, 提交</span> |
| <span id="setting-compose-input-use-terminal-font" data-entry="Use terminal font"></span>使用终端字体 | 使用终端的字体和字号进行输入，而不是界面字体。 <span hidden>In Settings &gt; Terminal &gt; Compose Input.</span> <span hidden>compose, composer, message, font, monospace, mono, typeface, code, 撰写, 编辑器, 消息, 字体, 等宽, 代码</span> |

### 标题 {#titles}

位于「设置 > 终端 > 标题（Settings > Terminal > Titles）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-titles-prefer-generated-titles" data-entry="Prefer generated titles"></span>优先使用自动生成标题 | 显示正在运行的程序及其目录，而不是 Shell 设置的标题。程序自行设置的标题以及你为标签页自定义的名称仍会显示。 <span hidden>In Settings &gt; Terminal &gt; Titles.</span> <span hidden>tab title, shell title, window title, path, directory, folder, cwd, 标签页标题, shell 标题, 窗口标题, 路径, 目录, 文件夹, 工作目录</span> |

### 新建会话 {#new-sessions}

位于「设置 > 终端 > 新建会话（Settings > Terminal > New Sessions）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-new-sessions-default-folder" data-entry="Default folder"></span>默认文件夹 | 新建会话启动时所在的文件夹。新建标签页和分屏会在来源窗格所在的文件夹中启动。如果某台主机（如远程主机）上不存在该文件夹，则回退到该主机的主文件夹。 <span hidden>In Settings &gt; Terminal &gt; New Sessions.</span> <span hidden>new session, working directory, cwd, folder, directory, path, start in, startup folder, default directory, projects, code, home, 新建会话, 工作目录, 文件夹, 目录, 路径, 起始位置, 默认目录, 项目, 代码, 主目录</span> |

### 高级 {#advanced}

位于「设置 > 终端 > 高级（Settings > Terminal > Advanced）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-advanced-icon-fallback-font" data-entry="Icon fallback font"></span>图标回退字体 | 主字体缺失图标（如 Nerd Font 和 Powerline 符号）时优先尝试的字体。「默认」使用内置的 Symbols Nerd Font。 <span hidden>In Settings &gt; Terminal &gt; Advanced.</span> <span hidden>nerd font, symbols, powerline, glyphs, 符号, 字形</span> |
| <span id="setting-advanced-fallback-fonts" data-entry="Fallback fonts"></span>回退字体 | 按顺序尝试用于显示主字体和图标字体所缺失字符的字体。 <span hidden>In Settings &gt; Terminal &gt; Advanced.</span> |
| <span id="setting-advanced-character-spacing" data-entry="Character spacing"></span>字符间距 | 收紧或放宽终端字符间距。使用整数像素（如 -1）或百分比（如 -10%）。0 为字体的自然间距。 <span hidden>In Settings &gt; Terminal &gt; Advanced.</span> <span hidden>letter spacing, kerning, tracking, cell width, adjust-cell-width, tighter, wider, pixels, percent, font width, compress, 字距, 单元格宽度, 更紧, 更宽, 像素, 百分比, 字体宽度, 压缩</span> |
| <span id="setting-advanced-ligatures" data-entry="Ligatures"></span>连字 | 将 -&gt; 和 != 等字符组合连接为单个符号。 <span hidden>In Settings &gt; Terminal &gt; Advanced.</span> <span hidden>font features, font-feature, calt, liga, arrows, operators, fira code, jetbrains mono, cascadia code, 字体特性, 箭头, 运算符</span> |
| <span id="setting-advanced-font-features" data-entry="Font features"></span>字体特性 | 为终端字体设置 OpenType 特性，例如用 zero 显示带斜杠的零，或用 ss01。在特性前加 - 可将其关闭，或使用 ss01=2 指定取值。 <span hidden>In Settings &gt; Terminal &gt; Advanced.</span> <span hidden>font-feature, opentype, slashed zero, stylistic set, character variant, zero, ss01, cv01, 斜杠零, 样式集, 字符变体</span> |
| <span id="setting-advanced-use-cleartype" data-entry="Use ClearType"></span>使用 ClearType | 使用 ClearType 次像素抗锯齿渲染终端文本。 <span hidden>In Settings &gt; Terminal &gt; Advanced.</span> |
| <span id="setting-advanced-cleartype-gamma" data-entry="ClearType gamma"></span>ClearType 伽马值 | 调整终端和界面中文本的粗细观感。默认值为 1.8。 <span hidden>In Settings &gt; Terminal &gt; Advanced.</span> <span hidden>font, smoothing, antialiasing, text, weight, thin, bold, blurry, 字体, 平滑, 抗锯齿, 文本, 字重, 细, 粗, 模糊</span> |
| <span id="setting-advanced-cleartype-contrast" data-entry="ClearType contrast"></span>ClearType 对比度 | 增强终端和界面中深色文本的清晰度。默认值为 0.5。 <span hidden>In Settings &gt; Terminal &gt; Advanced.</span> <span hidden>font, smoothing, antialiasing, text, weight, thin, bold, blurry, 字体, 平滑, 抗锯齿, 文本, 字重, 细, 粗, 模糊</span> |
| <span id="setting-advanced-use-transparent-terminal-background" data-entry="Use Transparent Terminal Background"></span>使用透明终端背景 | 让终端背景也变为半透明。当「背景不透明度」低于 0.5 时，会为终端文本关闭 ClearType。 <span hidden>In Settings &gt; Terminal &gt; Advanced.</span> |

## Shell {#shells}

### 启动命令 {#startup-command}

位于「设置 > Shell > 启动命令（Settings > Shells > Startup Command）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-startup-command-startup-command" data-entry="Startup command"></span>启动命令 | 在此计算机上打开新标签页时启动的内容：列表中某个 Shell 的 ID，或可执行文件及其参数。使用引号对参数分组。留空则使用默认 Shell。 <span hidden>In Settings &gt; Shells &gt; Startup Command.</span> |

## 快捷键 {#shortcuts}

更改应用内的键盘快捷键。位于「设置 > 快捷键（Settings > Shortcuts）」。

## 集成 {#integrations}

### 编码智能体 {#coding-agents}

位于「设置 > 集成 > 编码智能体（Settings > Integrations > Coding Agents）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-coding-agents-integrate-with-available-agents" data-entry="Integrate with available agents"></span>集成可用智能体 | 为受支持的智能体安装 Rex 技能和会话钩子。 <span hidden>In Settings &gt; Integrations &gt; Coding Agents.</span> |

### 智能体行为 {#agent-behavior}

位于「设置 > 集成 > 智能体行为（Settings > Integrations > Agent Behavior）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-agent-behavior-let-agents-name-sessions" data-entry="Let agents name sessions"></span>允许智能体命名会话 | 允许智能体根据当前执行的任务为会话命名。 <span hidden>In Settings &gt; Integrations &gt; Agent Behavior.</span> |

## 通知 {#notifications}

### 通用 {#general-1}

位于「设置 > 通知 > 通用（Settings > Notifications > General）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-general-notification-position" data-entry="Notification Position"></span>通知位置 | 选择浮动通知在窗口中的显示位置。 <span hidden>In Settings &gt; Notifications &gt; General.</span> <span hidden>toast, in-app, placement, banner, location, anchor, top, bottom, left, center, right, 轻提示, 应用内, 位置, 横幅, 锚点, 顶部, 底部, 左侧, 居中, 右侧</span> |
| <span id="setting-general-terminal-bell" data-entry="Terminal Bell"></span>终端响铃 | 当程序触发终端响铃时播放提示音。 <span hidden>In Settings &gt; Notifications &gt; General.</span> |

### 程序状态 {#program-status}

位于「设置 > 通知 > 程序状态（Settings > Notifications > Program Status）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-program-status-enable-status-working" data-entry="Enable status: Working"></span>启用状态：工作中 | 当程序正在忙碌或报告进度时显示。关闭后会在标签页和「活动」中隐藏该状态，并停止其提示音。 <span hidden>In Settings &gt; Notifications &gt; Program Status.</span> <span hidden>program status, working, busy, progress, spinner, pulse, dot, hide, turn off, disable, 程序状态, 工作中, 忙碌, 进度, 加载动画, 脉冲, 圆点, 隐藏, 关闭, 禁用</span> |
| <span id="setting-program-status-enable-status-blocked" data-entry="Enable status: Blocked"></span>启用状态：阻塞 | 当程序需要你回应时显示。关闭后会在标签页和「活动」中隐藏该状态，并停止其提示音和通知。 <span hidden>In Settings &gt; Notifications &gt; Program Status.</span> <span hidden>program status, blocked, waiting, question, permission, needs attention, dot, hide, turn off, disable, 程序状态, 阻塞, 等待, 提问, 权限, 需要关注, 圆点, 隐藏, 关闭, 禁用</span> |
| <span id="setting-program-status-enable-status-error" data-entry="Enable status: Error"></span>启用状态：错误 | 当程序报告出错时显示。关闭后会在标签页和「活动」中隐藏该状态，并停止其提示音和通知。 <span hidden>In Settings &gt; Notifications &gt; Program Status.</span> <span hidden>program status, error, failed, failure, dot, hide, turn off, disable, 程序状态, 错误, 失败, 圆点, 隐藏, 关闭, 禁用</span> |
| <span id="setting-program-status-enable-status-done" data-entry="Enable status: Done"></span>启用状态：完成 | 当程序完成任务时显示。关闭后会在标签页和「活动」中隐藏该状态，并停止其提示音和通知。 <span hidden>In Settings &gt; Notifications &gt; Program Status.</span> <span hidden>program status, done, finished, complete, dot, hide, turn off, disable, 程序状态, 完成, 已完成, 圆点, 隐藏, 关闭, 禁用</span> |
| <span id="setting-program-status-show-system-notifications-blocked" data-entry="Show system notifications: Blocked"></span>显示系统通知：阻塞 | 当 Rex 处于后台且程序需要你回应时发送通知。 <span hidden>In Settings &gt; Notifications &gt; Program Status.</span> <span hidden>program status, blocked, toast, banner, alert, notification center, 程序状态, 阻塞, 轻提示, 横幅, 提醒, 通知中心</span> |
| <span id="setting-program-status-show-system-notifications-error" data-entry="Show system notifications: Error"></span>显示系统通知：错误 | 当 Rex 处于后台且程序失败时发送通知。 <span hidden>In Settings &gt; Notifications &gt; Program Status.</span> <span hidden>program status, error, toast, banner, alert, notification center, 程序状态, 错误, 轻提示, 横幅, 提醒, 通知中心</span> |
| <span id="setting-program-status-show-system-notifications-done" data-entry="Show system notifications: Done"></span>显示系统通知：完成 | 当 Rex 处于后台且程序完成时发送通知。 <span hidden>In Settings &gt; Notifications &gt; Program Status.</span> <span hidden>program status, done, toast, banner, alert, notification center, 程序状态, 完成, 轻提示, 横幅, 提醒, 通知中心</span> |
| <span id="setting-program-status-badge-taskbar-icon-blocked" data-entry="Badge taskbar icon: Blocked"></span>在任务栏图标上显示角标：阻塞 | 在 Rex 的任务栏按钮上统计包含阻塞程序的标签页数量。 <span hidden>In Settings &gt; Notifications &gt; Program Status.</span> <span hidden>program status, blocked, badge, count, taskbar, overlay, 程序状态, 阻塞, 角标, 计数, 任务栏, 叠加图标</span> |
| <span id="setting-program-status-badge-taskbar-icon-error" data-entry="Badge taskbar icon: Error"></span>在任务栏图标上显示角标：错误 | 在 Rex 的任务栏按钮上统计包含失败程序的标签页数量。 <span hidden>In Settings &gt; Notifications &gt; Program Status.</span> <span hidden>program status, error, badge, count, taskbar, overlay, 程序状态, 错误, 角标, 计数, 任务栏, 叠加图标</span> |
| <span id="setting-program-status-badge-taskbar-icon-done" data-entry="Badge taskbar icon: Done"></span>在任务栏图标上显示角标：完成 | 在 Rex 的任务栏按钮上统计包含已完成程序的标签页数量。 <span hidden>In Settings &gt; Notifications &gt; Program Status.</span> <span hidden>program status, done, badge, count, taskbar, overlay, 程序状态, 完成, 角标, 计数, 任务栏, 叠加图标</span> |
| <span id="setting-program-status-status-change-working" data-entry="Status Change: Working"></span>状态变更：工作中 | 后台标签页中的程序开始工作时播放的提示音。 <span hidden>In Settings &gt; Notifications &gt; Program Status.</span> |
| <span id="setting-program-status-status-change-blocked" data-entry="Status Change: Blocked"></span>状态变更：阻塞 | 后台标签页中的程序需要输入时播放的提示音。 <span hidden>In Settings &gt; Notifications &gt; Program Status.</span> |
| <span id="setting-program-status-status-change-error" data-entry="Status Change: Error"></span>状态变更：错误 | 后台标签页中的程序失败时播放的提示音。 <span hidden>In Settings &gt; Notifications &gt; Program Status.</span> |
| <span id="setting-program-status-status-change-done" data-entry="Status Change: Done"></span>状态变更：完成 | 后台标签页中的程序完成时播放的提示音。 <span hidden>In Settings &gt; Notifications &gt; Program Status.</span> |
| <span id="setting-program-status-show-activity-in-tabs" data-entry="Show activity in tabs"></span>在标签页中显示活动状态 | 当标签页中的程序正在工作、需要关注、失败或完成时，在标签页上显示圆点。关闭此项也会同时关闭「活动」。 <span hidden>In Settings &gt; Notifications &gt; Program Status.</span> <span hidden>program status, process status, osc 7501, agent, claude, blocked, waiting, question, permission, error, failed, status dot, status badges, notification dot, badge, working, tab status, indicator, needs attention, 程序状态, 进程状态, 智能体, 阻塞, 等待, 提问, 权限, 错误, 失败, 状态圆点, 状态角标, 通知圆点, 角标, 工作中, 标签页状态, 指示器, 需要关注</span> |
| <span id="setting-program-status-include-idle-processes-in-activity" data-entry="Include idle processes in activity"></span>在活动中包含空闲进程 | 将报告为空闲状态的程序所在标签页保留在「活动」中，即使你已经查看过它们。 <span hidden>In Settings &gt; Notifications &gt; Program Status.</span> <span hidden>idle, idle processes, idle agents, ready, activity filter, activity popup, keep idle, show idle, include idle, always show idle processes in activity, eye, 空闲, 空闲进程, 空闲智能体, 就绪, 活动筛选器, 活动弹窗, 保留空闲, 显示空闲</span> |
| <span id="setting-program-status-animate-blocked-tabs" data-entry="Animate blocked tabs"></span>为阻塞标签页播放动画 | 跳动图标并滚动显示消息。角标始终显示。 <span hidden>In Settings &gt; Notifications &gt; Program Status.</span> <span hidden>bounce, animation, scrolling text, marquee, blocked, failed, badge, 跳动, 动画, 滚动文本, 跑马灯, 阻塞, 失败, 角标</span> |

### 系统通知 {#system-notifications}

位于「设置 > 通知 > 系统通知（Settings > Notifications > System Notifications）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-system-notifications-show-system-notifications" data-entry="Show system notifications"></span>显示系统通知 | 当 Rex 处于后台且程序需要你处理、失败或完成时发送通知。点击通知可打开对应标签页。 <span hidden>In Settings &gt; Notifications &gt; System Notifications.</span> <span hidden>toast, banner, alert, windows, notification center, agent, blocked, waiting, done, failed, background, 轻提示, 横幅, 提醒, 通知中心, 智能体, 阻塞, 等待, 完成, 失败, 后台</span> |
| <span id="setting-system-notifications-badge-taskbar-icon" data-entry="Badge taskbar icon"></span>在任务栏图标上显示角标 | 在 Rex 的任务栏按钮上显示有多少个尚未查看的标签页包含阻塞、失败或已完成程序。 <span hidden>In Settings &gt; Notifications &gt; System Notifications.</span> <span hidden>badge, count, unread, taskbar, overlay, attention, blocked, failed, done, 角标, 计数, 未读, 任务栏, 叠加图标, 关注, 阻塞, 失败, 完成</span> |
| <span id="setting-system-notifications-terminal-notifications" data-entry="Terminal notifications"></span>终端通知 | 允许程序使用 OSC 9 或 OSC 777 发送通知。 <span hidden>In Settings &gt; Notifications &gt; System Notifications.</span> <span hidden>toast, banner, alert, osc 9, osc 777, notify, 轻提示, 横幅, 提醒, 通知</span> |

## 开发者 {#developer}

<div class="api-tags"><span class="api-tag developer">开发者模式</span></div>

用于开发 Rex 的开发者选项。位于「设置 > 开发者（Settings > Developer）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-developer-developer-mode" data-entry="Developer Mode"></span>开发者模式 | 在命令面板中显示开发者设置。 <span hidden>In Settings &gt; Developer.</span> |
| <span id="setting-developer-enable-profiler" data-entry="Enable Profiler"></span>启用性能分析器 | 记录 Rex 绘制时的耗时。log.txt 中的慢帧日志随后会列出耗时最长的操作。 <span hidden>In Settings &gt; Developer. Needs Developer Mode.</span> <span hidden>performance, slow, frame, timing, log, 性能, 慢, 帧, 计时, 日志</span> |
| <span id="setting-developer-editor-command" data-entry="Editor Command"></span>编辑器命令 | 用于从开发工具打开源代码的命令，例如 subl 或 code `-g`。`{file}` 和 `{line}` 会被替换为文件路径和行号，否则会在末尾追加 file:line。留空则使用默认应用打开文件。 <span hidden>In Settings &gt; Developer. Needs Developer Mode.</span> |

### 渲染 {#rendering-1}

位于「设置 > 开发者 > 渲染（Settings > Developer > Rendering）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-rendering-cleartype-coverage-shader" data-entry="ClearType coverage shader"></span>ClearType 覆盖率着色器 | 在着色器中混合 ClearType 文本，而不是在颜色变化时重新渲染字形。 <span hidden>In Settings &gt; Developer &gt; Rendering. Needs Developer Mode.</span> |
| <span id="setting-rendering-use-tiled-rendering" data-entry="Use Tiled Rendering"></span>使用分块渲染 | 仅重绘窗口中发生变化的区域。重启 Rex 后生效。 <span hidden>In Settings &gt; Developer &gt; Rendering. Needs Developer Mode.</span> |
| <span id="setting-rendering-show-tiled-redraw-regions" data-entry="Show Tiled Redraw Regions"></span>显示分块重绘区域 | 启用分块渲染时，用红框标出每帧中发生变化的窗口区域。 <span hidden>In Settings &gt; Developer &gt; Rendering. Needs Developer Mode.</span> |
| <span id="setting-rendering-verify-tiled-rendering" data-entry="Verify Tiled Rendering"></span>验证分块渲染 | 启用分块渲染时，将每个局部渲染帧与完整重绘进行比对并记录差异。速度较慢。 <span hidden>In Settings &gt; Developer &gt; Rendering. Needs Developer Mode.</span> |
| <span id="setting-rendering-enable-d3d11-debug-layer" data-entry="Enable D3D11 Debug Layer"></span>启用 D3D11 调试层 | 创建带调试层的 Direct3D 11 设备，将 API 误用报告输出到调试器。需要安装「Windows 图形工具」功能。重启 Rex 后生效。 <span hidden>In Settings &gt; Developer &gt; Rendering. Needs Developer Mode.</span> |
| <span id="setting-rendering-reduce-effects-without-a-gpu" data-entry="Reduce Effects Without a GPU"></span>无 GPU 时减弱特效 | 当 Rex 在无 GPU 环境下渲染时，关闭背景模糊、渐变等高开销特效，并将帧率限制在最高 60 帧/秒。 <span hidden>In Settings &gt; Developer &gt; Rendering. Needs Developer Mode.</span> <span hidden>warp, software, blur, gradient, shadow, gpu, fps, frame rate, 软件渲染, 模糊, 渐变, 阴影, 帧率</span> |

### 实验性功能 {#experimental}

位于「设置 > 开发者 > 实验性功能（Settings > Developer > Experimental）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-experimental-show-cursor-shader-bounds" data-entry="Show cursor shader bounds"></span>显示光标着色器边界 | 用框线标出光标着色器的绘制范围。 <span hidden>In Settings &gt; Developer &gt; Experimental. Needs Developer Mode.</span> |
| <span id="setting-experimental-show-menu-safe-triangles" data-entry="Show menu safe triangles"></span>显示菜单安全三角形 | 绘制右键菜单在鼠标移向子菜单时用于保持子菜单打开的三角形区域。 <span hidden>In Settings &gt; Developer &gt; Experimental. Needs Developer Mode.</span> |
| <span id="setting-experimental-connect-through-this-server-s-tailscale" data-entry="Connect through this server’s Tailscale"></span>通过此服务端的 Tailscale 连接 | 无需安装 Tailscale 应用，让此计算机上的 Rex 直接通过此服务端访问你已保存的 tailnet 主机。 <span hidden>In Settings &gt; Developer &gt; Experimental. Needs Developer Mode.</span> <span hidden>tailscale, tailnet, outbound, hosts, remote, 出站, 主机, 远程</span> |

### 调优 {#tuning}

位于「设置 > 开发者 > 调优（Settings > Developer > Tuning）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-tuning-titlebar-height-override" data-entry="Titlebar Height Override"></span>标题栏高度覆盖 | 以像素为单位覆盖默认标题栏高度。0 表示使用默认值。 <span hidden>In Settings &gt; Developer &gt; Tuning. Needs Developer Mode.</span> |
| <span id="setting-tuning-scrollbar-gutter-size" data-entry="Scrollbar Gutter Size"></span>滚动条轨道宽度 | 以像素为单位设置滚动条轨道宽度。 <span hidden>In Settings &gt; Developer &gt; Tuning. Needs Developer Mode.</span> |
| <span id="setting-tuning-scrollbar-bar-padding" data-entry="Scrollbar Bar Padding"></span>滚动条滑块内边距 | 以像素为单位设置滚动条滑块与轨道边缘之间的间距。 <span hidden>In Settings &gt; Developer &gt; Tuning. Needs Developer Mode.</span> |
| <span id="setting-tuning-scrollbar-bar-radius" data-entry="Scrollbar Bar Radius"></span>滚动条滑块圆角 | 以像素为单位设置滚动条滑块的圆角半径。 <span hidden>In Settings &gt; Developer &gt; Tuning. Needs Developer Mode.</span> |
| <span id="setting-tuning-pane-spacing" data-entry="Pane Spacing"></span>窗格间距 | 当窗格样式设为「舒适（Comfortable）」时，设置窗格周围及窗格之间的间距。 <span hidden>In Settings &gt; Developer &gt; Tuning. Needs Developer Mode.</span> |
| <span id="setting-tuning-pane-radius" data-entry="Pane Radius"></span>窗格圆角 | 当窗格样式设为「舒适（Comfortable）」时，设置窗格边角的圆润程度。 <span hidden>In Settings &gt; Developer &gt; Tuning. Needs Developer Mode.</span> |

### 服务端 {#server-1}

位于「设置 > 开发者 > 服务端（Settings > Developer > Server）」。

| 设置 | 说明 |
| --- | --- |
| <span id="setting-server-dangerously-allow-anonymous-connections" data-entry="Dangerously Allow Anonymous Connections"></span>危险地允许匿名连接 | 同时在此计算机所连接的每个网络上监听 7297 端口，且无需登录。任何能够访问此计算机的人（例如同一 Wi-Fi 下的其他人）都将获得以你的身份运行程序的完全访问权限。重启 Rex 服务端后生效。 <span hidden>In Settings &gt; Developer &gt; Server. Needs Developer Mode.</span> |

