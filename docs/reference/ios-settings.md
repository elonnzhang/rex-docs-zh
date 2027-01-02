---
title: "iOS 设置参考"
canonical_url: https://www.superlogical.com/rex/docs/reference/ios-settings
---

# iOS 设置参考

本页列出了 Rex for iOS 1.0.4 中的每一项设置及其所在位置。

<div class="reference-page settings" hidden></div>

## 通用 {#general}

选择此设备在 Rex 服务端中的显示方式、是否允许远程控制，以及选择应用图标。位于「设置 > 通用（Settings > General）」。 <span hidden>app, client info, device, preferences, basics, 应用, 客户端信息, 设备, 偏好设置, 基础</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-general-label" data-entry="Label"></span>标签 | 客户端信息 · 选择此设备在 Rex 服务端和命令行中的显示名称。 <span hidden>In Settings &gt; General.</span> <span hidden>client label, client name, device name, rename device, `rex client ls`, identify, nickname, 客户端标签, 客户端名称, 设备名称, 重命名设备, 标识, 昵称</span> |
| <span id="setting-general-remote-control" data-entry="Remote Control"></span>远程控制 | 客户端信息 · 允许 Rex 和其他客户端在此应用中执行操作。 <span hidden>In Settings &gt; General.</span> <span hidden>remote, control, actions, cli, `rex do`, automation, allow, 远程, 控制, 动作, 自动化, 允许</span> |
| <span id="setting-general-app-icon" data-entry="App Icon"></span>应用图标 | 应用图标 · 选择 Rexie、Bright、Twilight、Vibe、Shell 或 Spookie 作为主屏幕图标。 <span hidden>In Settings &gt; General.</span> <span hidden>app icon, home screen icon, alternate icon, custom icon, change icon, rexie, default icon, bright, twilight, vibe, shell icon, spook, spookie, ghost, terminal prompt, dark icon, light icon, 应用图标, 主屏幕图标, 备选图标, 自定义图标, 更换图标, 默认图标, 深色图标, 浅色图标</span> |

## 界面 {#interface}

选择配色方案、主题着色、窗格以及窗格的动画效果。位于「设置 > 界面（Settings > Interface）」。 <span hidden>display, automatic, system, light, dark, animation, motion, 显示, 自动, 系统, 浅色, 深色, 动画, 动态效果</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-interface-color-scheme" data-entry="Color Scheme"></span>配色方案 | 外观 · 使用自动、浅色或深色外观。 <span hidden>In Settings &gt; Interface.</span> <span hidden>appearance, display, system, device, mode, automatic, light mode, dark mode, 外观, 显示, 系统, 设备, 模式, 自动, 浅色模式, 深色模式</span> |
| <span id="setting-interface-tint-with-theme" data-entry="Tint with Theme"></span>随主题着色 | 外观 · 匹配终端颜色或使用标准 iOS 颜色。 <span hidden>In Settings &gt; Interface.</span> <span hidden>theme tint, use theme tint, tinting, matching, neutral, system colors, on, off, 主题着色, 着色, 配色匹配, 中性, 系统颜色, 开, 关</span> |
| <span id="setting-interface-closing-last-tab" data-entry="Closing Last Tab"></span>关闭最后一个标签页 | 标签页 · 在关闭会话的最后一个标签页时，关闭会话或将其保持打开但无标签页的状态。 <span hidden>In Settings &gt; Interface.</span> <span hidden>when the last tab closes, close last tab, last tab, final tab, empty session, keep session open, keep session, close session, destroy session, end session, session closes, no tabs, 关闭最后一个标签页, 最后一个标签页, 空会话, 保留会话, 关闭会话, 销毁会话, 结束会话, 无标签页</span> |
| <span id="setting-interface-match-program-backgrounds" data-entry="Match Program Backgrounds"></span>匹配程序背景 | 窗格 · 使用全屏程序的背景色为屏幕着色。 <span hidden>In Settings &gt; Interface.</span> <span hidden>tint, screen color, header color, terminal background, program background, editor, full screen, tui, neovim, vim, extend, blend, match terminal, 着色, 屏幕颜色, 标题栏颜色, 终端背景, 程序背景, 编辑器, 全屏, 延伸, 融合, 匹配终端</span> |

## 主题 {#themes}

为每种外观选择终端配色。位于「设置 > 主题（Settings > Themes）」。 <span hidden>palette, color scheme, light, dark, 调色板, 配色方案, 浅色, 深色</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-themes-light-theme" data-entry="Light Theme"></span>浅色主题 | 浅色模式 · 选择浅色外观下使用的终端调色板。 <span hidden>In Settings &gt; Themes.</span> <span hidden>colors, day, scheme, light mode, 颜色, 日间, 方案, 浅色模式</span> |
| <span id="setting-themes-dark-theme" data-entry="Dark Theme"></span>深色主题 | 深色模式 · 选择深色外观下使用的终端调色板。 <span hidden>In Settings &gt; Themes.</span> <span hidden>colors, night, scheme, dark mode, 颜色, 夜间, 方案, 深色模式</span> |
| <span id="setting-themes-custom-themes" data-entry="Custom Themes"></span>自定义主题 | 新增浅色或深色主题、复制现有主题，或从 Ghostty、iTerm 导入主题，并在其菜单中编辑或删除自定义主题。 <span hidden>In Settings &gt; Themes.</span> <span hidden>add theme, new theme, create theme, new light theme, new dark theme, custom theme, edit theme, duplicate theme, fork, copy theme, delete theme, import theme, ghostty theme, paste theme, theme file, iterm, itermcolors, theme editor, colors, ansi, palette, 添加主题, 新建主题, 创建主题, 自定义主题, 编辑主题, 复制主题, 删除主题, 导入主题, 粘贴主题, 主题文件, 主题编辑器, 颜色, 调色板</span> |

## 终端 {#terminal}

配置字体、文本颜色、光标、滚动、大小调整和标题。位于「设置 > 终端（Settings > Terminal）」。 <span hidden>shell, console, text, display, 终端, 控制台, 文本, 显示</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-terminal-terminal-font" data-entry="Terminal Font"></span>终端字体 | 排版 · 选择终端使用的字体系列。 <span hidden>In Settings &gt; Terminal.</span> <span hidden>font, typeface, monospace, family, menlo, sf mono, system font, jetbrains mono, geist mono, iosevka, ioskeley mono, roboto mono, condensed, narrow, 字体, 等宽字体, 字体系列, 系统字体, 窄体</span> |
| <span id="setting-terminal-font-size" data-entry="Font Size"></span>字号 | 排版 · 设置此设备上终端文本的大小。 <span hidden>In Settings &gt; Terminal.</span> <span hidden>text size, bigger, larger, smaller, zoom, points, pt, 文字大小, 字体大小, 放大, 缩小, 缩放, 磅值</span> |
| <span id="setting-terminal-line-height" data-entry="Line Height"></span>行高 | 排版 · 增加或减少终端行之间的间距。 <span hidden>In Settings &gt; Terminal.</span> <span hidden>line spacing, cell height, leading, adjust-cell-height, taller, compact, spacing, percent, 行距, 单元格高度, 紧凑, 间距, 百分比</span> |
| <span id="setting-terminal-improve-text-contrast" data-entry="Improve Text Contrast"></span>提升文本对比度 | 颜色 · 根据背景调整低对比度文本；在强制使用主题调色板时也会生效。 <span hidden>In Settings &gt; Terminal.</span> <span hidden>minimum contrast, automatic, legibility, readability, accessibility, unreadable, faint, pale, colors, on, off, 最小对比度, 自动, 清晰度, 可读性, 无障碍, 过浅, 颜色, 开, 关</span> |
| <span id="setting-terminal-force-theme-palette-for-text" data-entry="Force Theme Palette for Text"></span>文本强制使用主题调色板 | 颜色 · 将 RGB 和扩展文本颜色映射到最接近的主题颜色，然后再校正对比度。 <span hidden>In Settings &gt; Terminal.</span> <span hidden>force theme colors, 256 colors, truecolor, rgb, ansi, extended colors, nearest, palette, 强制主题颜色, 256 色, 真彩色, 扩展颜色, 调色板</span> |
| <span id="setting-terminal-bold-text-uses-bright-colors" data-entry="Bold Text Uses Bright Colors"></span>粗体文本使用亮色 | 颜色 · 始终使用主题的 ANSI 亮色绘制粗体文本，或仅在浅色或深色主题下启用。 <span hidden>In Settings &gt; Terminal.</span> <span hidden>bold, bright, bold is bright, bold-is-bright, bold color, bold colour, bright colors, ansi, emphasis, light themes, dark themes, always, off, 粗体, 亮色, 粗体亮色, 强调, 浅色主题, 深色主题, 始终, 关闭</span> |
| <span id="setting-terminal-cursor-style" data-entry="Cursor Style"></span>光标样式 | 光标 · 选择块状（Block）、竖线（Bar）或下划线（Underline）光标。 <span hidden>In Settings &gt; Terminal.</span> <span hidden>cursor, caret, shape, block, bar, beam, underline, 光标, 形状, 块状, 竖线, 下划线</span> |
| <span id="setting-terminal-blink-speed" data-entry="Blink Speed"></span>闪烁速度 | 光标 · 让光标缓慢、正常、快速闪烁，或关闭闪烁。 <span hidden>In Settings &gt; Terminal.</span> <span hidden>cursor, blink, blinking, flash, solid, steady, off, slow, fast, 光标, 闪烁, 常亮, 关闭, 慢, 快</span> |
| <span id="setting-terminal-adjust-thickness" data-entry="Adjust Thickness"></span>调整粗细 | 光标 · 设置光标的线条粗细（0.5 到 3 像素）：控制竖线和下划线的宽度，以及块状光标的边框。 <span hidden>In Settings &gt; Terminal.</span> <span hidden>cursor, cursor thickness, width, weight, stroke, thick, thin, pixels, px, slider, adjust-cursor-thickness, outline, border, hollow, inactive, unfocused, 光标, 光标粗细, 宽度, 描边, 粗, 细, 像素, 滑块, 轮廓, 边框, 空心, 非活动, 未聚焦</span> |
| <span id="setting-terminal-rounded-corners" data-entry="Rounded Corners"></span>圆角 | 光标 · 将光标的边角变为圆角，类似 macOS 文本光标。 <span hidden>In Settings &gt; Terminal.</span> <span hidden>cursor, round, rounded cursor, corner radius, capsule, pill, soft, square, 光标, 圆角, 圆角光标, 圆角半径, 胶囊, 柔和, 方角</span> |
| <span id="setting-terminal-smooth-movement" data-entry="Smooth Movement"></span>平滑移动 | 光标 · 让光标在单元格之间平滑滑动，而不是直接跳转。 <span hidden>In Settings &gt; Terminal.</span> <span hidden>cursor, animate, animation, glide, slide, smooth, motion, ease, jump, 光标, 动画, 滑动, 平滑, 动态效果, 缓动, 跳转</span> |
| <span id="setting-terminal-force-style" data-entry="Force Style"></span>强制样式 | 光标 · 当程序请求切换光标样式时，仍保留你设置的光标样式。 <span hidden>In Settings &gt; Terminal.</span> <span hidden>cursor, override, ignore, lock, shape, decscusr, 光标, 覆盖, 忽略, 锁定, 形状</span> |
| <span id="setting-terminal-cursor-shader" data-entry="Cursor Shader"></span>光标着色器 | 光标 · 在光标移动时于其后绘制拖尾着色器（如 Warp、Comet 或 Blaze），或关闭着色器。 <span hidden>In Settings &gt; Terminal.</span> <span hidden>cursor, cursor shaders, cursor trail, cursor effect, cursor animation, smear, glow, warp, sweep, comet, blaze, tapered, rainbow, gradient, frozen, ghostty shader, custom-shader, shadertoy, shader, off, 光标, 光标着色器, 光标拖尾, 光标特效, 光标动画, 残影, 辉光, 彩虹, 渐变, 关闭</span> |
| <span id="setting-terminal-smooth-scrolling" data-entry="Smooth Scrolling"></span>平滑滚动 | 滚动 · 平滑地浏览历史记录，而不是逐行跳跃。 <span hidden>In Settings &gt; Terminal.</span> <span hidden>scroll, scrollback, history, pixel, fling, momentum, drag, 滚动, 回滚, 历史记录, 像素, 惯性, 拖动</span> |
| <span id="setting-terminal-smooth-terminal-resizing" data-entry="Smooth Terminal Resizing"></span>平滑终端大小调整 | 大小调整 · 在终端尺寸变化时立即重排文本。 <span hidden>In Settings &gt; Terminal.</span> <span hidden>smooth resize, resizing, reflow, re-wrap, rewrap, rotation, rotate, orientation, jitter, jump, flicker, stage manager, split view, preview, on, off, 平滑缩放, 大小调整, 重排, 重新换行, 旋转, 方向, 抖动, 跳动, 闪烁, 台前调度, 分屏视图, 预览, 开, 关</span> |
| <span id="setting-terminal-prefer-generated-titles" data-entry="Prefer Generated Titles"></span>优先使用自动生成标题 | 标题 · 显示正在运行的程序及其目录，而不是 Shell 设置的标题。 <span hidden>In Settings &gt; Terminal.</span> <span hidden>titles, tab title, window title, program name, directory, shell title, osc, rename, 标题, 标签页标题, 窗口标题, 程序名称, 目录, 重命名</span> |

## 键盘 {#keyboard}

配置屏幕键盘、硬件键盘的按键重复以及按键栏。位于「设置 > 键盘（Settings > Keyboard）」。 <span hidden>input, typing, accessory, shortcuts, on-screen keyboard, software keyboard, 输入, 打字, 附件栏, 快捷键, 屏幕键盘, 软键盘</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-keyboard-autocorrect" data-entry="Autocorrect"></span>自动更正 | 屏幕键盘 · 允许键盘自动更正和预测单词。 <span hidden>In Settings &gt; Keyboard.</span> <span hidden>typing, auto correction, autocorrection, predictive text, spelling, 打字, 自动纠错, 预测文本, 拼写</span> |
| <span id="setting-keyboard-keep-keyboard-open" data-entry="Keep Keyboard Open"></span>保持键盘打开 | 屏幕键盘 · 切回终端时自动重新打开键盘。 <span hidden>In Settings &gt; Keyboard.</span> <span hidden>keyboard, background, reopen, restore, focus, 键盘, 后台, 重新打开, 恢复, 焦点</span> |
| <span id="setting-keyboard-open-keyboard-manually" data-entry="Open Keyboard Manually"></span>手动打开键盘 | 屏幕键盘 · 轻点终端时保持键盘收起；通过键盘按钮手动打开。 <span hidden>In Settings &gt; Keyboard.</span> <span hidden>tap, tap to type, keyboard button, closed, hidden, show keyboard, key bar, keybar, manual, 轻点, 键盘按钮, 收起, 隐藏, 显示键盘, 按键栏, 手动</span> |
| <span id="setting-keyboard-key-repeat" data-entry="Key Repeat"></span>按键重复 | 硬件键盘 · 在硬件键盘上按住按键时连续重复输入。 <span hidden>In Settings &gt; Keyboard.</span> <span hidden>hardware keyboard, magic keyboard, external keyboard, hold, held, repeating, backspace, delete, arrows, accessibility, 硬件键盘, 妙控键盘, 外接键盘, 长按, 重复, 退格, 删除, 方向键, 无障碍</span> |
| <span id="setting-keyboard-delay-until-repeat" data-entry="Delay Until Repeat"></span>重复前延迟 | 硬件键盘 · 按住按键多久后开始重复。 <span hidden>In Settings &gt; Keyboard.</span> <span hidden>hardware keyboard, key repeat, delay, wait, hold, seconds, speed, 硬件键盘, 按键重复, 延迟, 等待, 长按, 秒, 速度</span> |
| <span id="setting-keyboard-key-repeat-interval" data-entry="Key Repeat Interval"></span>按键重复间隔 | 硬件键盘 · 按住按键时重复输入的速度。 <span hidden>In Settings &gt; Keyboard.</span> <span hidden>hardware keyboard, key repeat, rate, speed, fast, slow, seconds, interval, 硬件键盘, 按键重复, 速率, 速度, 快, 慢, 秒, 间隔</span> |
| <span id="setting-keyboard-repeat-held-letters" data-entry="Repeat Held Letters"></span>重复长按的字母 | 硬件键盘 · 长按字母键时重复输入该字母，而不是显示重音符号菜单。 <span hidden>In Settings &gt; Keyboard.</span> <span hidden>hardware keyboard, accents, accented, accent menu, alternate characters, diacritics, long press, press and hold, letters, symbols, 硬件键盘, 重音符号, 重音菜单, 备选字符, 长按, 字母, 符号</span> |
| <span id="setting-keyboard-key-bar-layout" data-entry="Key Bar Layout"></span>按键栏布局 | 按键栏 · 排列、隐藏并重新排序按键栏中的内置按键。 <span hidden>In Settings &gt; Keyboard.</span> <span hidden>arrows, escape, tab, control, option, shift, paste, home, end, page up, page down, delete, return, rearrange, reorder, hide keys, 方向键, 粘贴, 删除, 回车, 重新排列, 排序, 隐藏按键</span> |
| <span id="setting-keyboard-shortcut-groups" data-entry="Shortcut Groups"></span>快捷键分组 | 按键栏 · 添加 Control 快捷键、功能键以及你自定义的按键。 <span hidden>In Settings &gt; Keyboard.</span> <span hidden>function keys, f1, ctrl, control, custom keys, slash commands, hotkeys, accessory, 功能键, 自定义按键, 斜杠命令, 热键, 附件栏</span> |
| <span id="setting-keyboard-characters" data-entry="Characters"></span>字符 | 选择标点符号按键。 <span hidden>In Settings &gt; Keyboard.</span> <span hidden>punctuation, shell characters, symbols, tilde, pipe, slash, 标点, shell 字符, 符号, 波浪号, 管道符, 斜杠</span> |
| <span id="setting-keyboard-use-symbols" data-entry="Use Symbols"></span>使用符号 | 按键栏 · 显示符号而不是按键名称缩写。 <span hidden>In Settings &gt; Keyboard.</span> <span hidden>keyboard, key bar, icons, control, option, shift, 键盘, 按键栏, 图标, 符号</span> |
| <span id="setting-keyboard-repeat-delay" data-entry="Repeat Delay"></span>重复延迟 | 摇杆 · 按住摇杆多久后开始重复。 <span hidden>In Settings &gt; Keyboard.</span> <span hidden>joystick, arrow knob, hold, held, wait, seconds, overshoot, skips, 摇杆, 方向旋钮, 长按, 等待, 秒, 过冲, 跳过</span> |
| <span id="setting-keyboard-up-and-down-interval" data-entry="Up and Down Interval"></span>上下方向重复间隔 | 摇杆 · 按住上或下方向键时的重复速度。 <span hidden>In Settings &gt; Keyboard.</span> <span hidden>joystick, up arrow, down arrow, vertical, history, list, menu, options, selector, speed, slow, fast, overshoot, 摇杆, 上箭头, 下箭头, 垂直, 历史记录, 列表, 菜单, 选项, 选择器, 速度, 慢, 快</span> |
| <span id="setting-keyboard-left-and-right-interval" data-entry="Left and Right Interval"></span>左右方向重复间隔 | 摇杆 · 按住左或右方向键时的重复速度。 <span hidden>In Settings &gt; Keyboard.</span> <span hidden>joystick, left arrow, right arrow, horizontal, cursor movement, pages, speed, slow, fast, overshoot, 摇杆, 左箭头, 右箭头, 水平, 光标移动, 翻页, 速度, 慢, 快</span> |
| <span id="setting-keyboard-haptic-feedback" data-entry="Haptic Feedback"></span>触感反馈 | 按键栏 · 按下按键栏按钮时提供轻微震动反馈。 <span hidden>In Settings &gt; Keyboard.</span> <span hidden>keyboard, vibration, vibrate, touch, 键盘, 震动, 触感, 反馈</span> |
| <span id="setting-keyboard-command-palette" data-entry="Command Palette"></span>命令面板 | 按键栏 · 了解如何打开命令面板以及使用修饰键。 <span hidden>In Settings &gt; Keyboard.</span> <span hidden>keyboard, shortcuts, command shift p, control, option, shift, paste, 键盘, 快捷键, 命令面板, 粘贴</span> |

## 远程主机 {#remote-hosts}

管理已保存的主机、它们的连接、端口转发以及每台主机启动的 Shell。位于「设置 > 远程主机（Settings > Remote Hosts）」。 <span hidden>server, add, pair, connect, reconnect, edit, delete, remove, startup command, shell, default shell, login shell, nushell, zsh, fish, port forwarding, forward, forwards, tunnel, localhost, ssh `-L`, 服务端, 添加, 配对, 连接, 重连, 编辑, 删除, 移除, 启动命令, 默认 shell, 登录 shell, 端口转发, 隧道</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-remote-hosts-ssh-key" data-entry="SSH Key"></span>SSH 密钥 | 创建或导入 Rex 用于登录 `ssh://` 主机的密钥，并管理受信任的主机密钥。 <span hidden>In Settings &gt; Remote Hosts.</span> <span hidden>ssh, key, private key, public key, authorized_keys, secure enclave, import, passphrase, ed25519, ecdsa, host key, fingerprint, known hosts, trust, 密钥, 私钥, 公钥, 安全隔区, 导入, 口令, 主机密钥, 指纹, 已知主机, 信任</span> |

## Tailscale {#tailscale}

登录 Rex 内置的 Tailscale，无需安装 Tailscale 应用即可访问 tailnet 主机，查看账户信息或退出登录。位于「设置 > Tailscale（Settings > Tailscale）」。 <span hidden>tailnet, vpn, wireguard, magicdns, ts.net, sign in, sign out, log out, account, 登录, 退出登录, 账户</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-tailscale-connection" data-entry="Connection"></span>连接状态 | 连接后，查看此设备的地址、中继节点以及 Rex 连接各设备的方式。 <span hidden>In Settings &gt; Tailscale.</span> <span hidden>address, relay, derp, peers, connections, devices, udp, direct, 地址, 中继, 对等节点, 连接, 设备, 直连</span> |
| <span id="setting-tailscale-use-built-in-tailscale" data-entry="Use Built-in Tailscale"></span>使用内置 Tailscale | 高级 · 登录后，关闭或重新开启 Rex 内置的 Tailscale。 <span hidden>In Settings &gt; Tailscale.</span> <span hidden>turn off, turn on, disable, enable, stop tailscale, 关闭, 开启, 禁用, 启用, 停止</span> |
| <span id="setting-tailscale-use-this-device-s-vpn" data-entry="Use This Device’s VPN"></span>使用此设备的 VPN | 高级 · 当其他 VPN 或代理应用处于开启状态时，让内置 Tailscale 通过它进行连接，而不是绕过它。 <span hidden>In Settings &gt; Tailscale.</span> <span hidden>proxy, other vpn, route through, system routing, corporate vpn, bypass, 代理, 其他 VPN, 路由, 系统路由, 企业 VPN, 绕过</span> |
| <span id="setting-tailscale-send-logs-to-tailscale" data-entry="Send Logs to Tailscale"></span>向 Tailscale 发送日志 | 高级 · 允许内置 Tailscale 将日志发送至 Tailscale；启用了网络流日志的 tailnet 需要此选项。 <span hidden>In Settings &gt; Tailscale.</span> <span hidden>logging, flow logs, network flow logs, audit logs, logging required, diagnostics, 日志, 流日志, 网络流日志, 审计日志, 诊断</span> |
| <span id="setting-tailscale-control-server" data-entry="Control Server"></span>控制服务器 | 高级 · 查看内置 Tailscale 登录时使用的控制服务器（例如 Headscale）。退出后重新登录即可更改。 <span hidden>In Settings &gt; Tailscale.</span> <span hidden>headscale, self-hosted, login server, coordination server, control url, 自托管, 登录服务器, 协调服务器, 控制 URL</span> |
| <span id="setting-tailscale-preferred-hostname" data-entry="Preferred Hostname"></span>首选主机名 | 选择此设备在 tailnet 中的名称。 <span hidden>In Settings &gt; Tailscale.</span> <span hidden>machine name, tailnet name, magicdns name, rex-iphone, rex-ipad, 机器名, 主机名</span> |

## 开发者模式 {#developer-mode}

开发者 · 启用对高级设置的访问。位于「设置 > 开发者模式（Settings > Developer Mode）」。 <span hidden>developer, debug, diagnostics, 开发者, 调试, 诊断</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-developer-mode-network-diagnostics" data-entry="Network Diagnostics"></span>网络诊断 | 开启开发者模式后，在屏幕上浮动显示网络路径和主机连接状态，并记录内置 Tailscale 的运行日志。 <span hidden>In Settings &gt; Developer Mode. Needs Developer Mode.</span> <span hidden>debug, network, path, wi-fi, cellular, reconnect, overlay, tailscale log, sign in failed, 调试, 网络, 路径, 蜂窝网络, 重连, 浮层, 日志, 登录失败</span> |
| <span id="setting-developer-mode-microphone" data-entry="Microphone"></span>麦克风 | 麦克风与扬声器 · 当程序请求时，自动将手机用作主机的麦克风。 <span hidden>In Settings &gt; Developer Mode. Needs Developer Mode.</span> <span hidden>microphone, mic, voice, dictation, claude, push to talk, audio, automatic, 麦克风, 语音, 听写, 按键说话, 音频, 自动</span> |
| <span id="setting-developer-mode-speaker" data-entry="Speaker"></span>扬声器 | 麦克风与扬声器 · 为同时需要音频输出的语音程序启用扬声器。 <span hidden>In Settings &gt; Developer Mode. Needs Developer Mode.</span> <span hidden>speaker, sound, audio, playback, voice, output, rex speaker, 扬声器, 声音, 音频, 播放, 语音, 输出</span> |
| <span id="setting-developer-mode-suggest-recent-screenshots" data-entry="Suggest Recent Screenshots"></span>推荐最近的截图 | 实验性 · 开启开发者模式并打开输入栏时，提示你附加刚刚拍摄的截图。 <span hidden>In Settings &gt; Developer Mode. Needs Developer Mode.</span> <span hidden>screenshot, screen shot, capture, photos, photo library, attach, attachment, composer, image, suggestion, experimental, 截图, 截屏, 照片, 图库, 附加, 附件, 输入栏, 图片, 建议, 实验性</span> |

## 关于 {#about}

关于 · 查看应用版本和设备信息，并复制它们以用于提交错误报告。位于「设置 > 关于（Settings > About）」。 <span hidden>version, build, commit, device, model, ios, system, bug report, feedback, copy version info, copy debug info, diagnostics, support, license, open source, acknowledgements, fonts, 版本, 构建号, 提交, 设备, 型号, 系统, 错误报告, 反馈, 复制版本信息, 复制调试信息, 诊断, 支持, 许可证, 开源, 致谢, 字体</span>

## 调试 {#debug}

调试 · 选择活动行布局、检查 Hub 状态并导出日志。位于「设置 > 调试（Settings > Debug）」。 <span hidden>debug build, internal, testing, tools, 调试构建, 内部, 测试, 工具</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-debug-activity-row-layout" data-entry="Activity Row Layout"></span>活动行布局 | 活动行 · 选择会话列表在显示活动状态时如何排布标签页行。 <span hidden>In Settings &gt; Debug.</span> <span hidden>activity, row, layout, session name, sessions list, style, 活动, 行, 布局, 会话名称, 会话列表, 样式</span> |
| <span id="setting-debug-waiting-cover" data-entry="Waiting Cover"></span>等待遮罩 | 等待遮罩 · 强制在每个终端上显示正在连接、正在重连或失败状态。 <span hidden>In Settings &gt; Debug.</span> <span hidden>loading, reconnecting, offline, preview, disconnected, cover, pill, 加载中, 重连中, 离线, 预览, 已断开, 遮罩, 胶囊</span> |
| <span id="setting-debug-hub" data-entry="Hub"></span>Hub | Hub · 查看每台服务端的连接状态，并统计 Hub 的会话与需求数量。 <span hidden>In Settings &gt; Debug.</span> <span hidden>sync, connection, servers, sessions, demands, structure, content, 同步, 连接, 服务端, 会话, 需求, 结构, 内容</span> |
| <span id="setting-debug-export-log" data-entry="Export Log"></span>导出日志 | 日志 · 导出日志、添加标记并复制调试信息。 <span hidden>In Settings &gt; Debug.</span> <span hidden>log, export, share, mark, note, debug info, 日志, 导出, 分享, 标记, 备注, 调试信息</span> |
