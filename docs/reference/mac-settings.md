---
title: "Mac 设置参考"
canonical_url: https://www.superlogical.com/rex/docs/reference/mac-settings
---

# Mac 设置参考

本页列出了 Rex for Mac 中的每一项设置及其所在位置。任何标记为 [Bleeding Edge](/reference/mac-settings#setting-app-version-update-channel) 的内容均处于该更新通道中，尚未进入 Preview。

<div class="reference-page settings" hidden></div>

## 集成 {#integrations}

### 编码智能体 {#coding-agents}

教导 Claude Code、Codex、OpenCode 和 Pi 如何使用 Rex。位于「设置 > 集成 > 编码智能体（Settings > Integrations > Coding Agents）」。 <span hidden>agents, ai, claude, claude code, codex, opencode, pi, skill, hooks, `rex skill setup`, llm, assistant, integrations, 智能体, 技能, 钩子, 大模型, 助手, 集成</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-coding-agents-integrate-with-available-agents" data-entry="Integrate with available agents"></span>集成可用智能体 | 为受支持的智能体安装 Rex 技能和会话钩子。 <span hidden>In Settings &gt; Integrations &gt; Coding Agents.</span> <span hidden>install skill, remove skill, set up agents, uninstall, enable agents, disable agents, update skill, 安装技能, 移除技能, 配置智能体, 卸载, 启用智能体, 禁用智能体, 更新技能</span> |

### 智能体行为 {#agent-behavior}

选择 Rex 向运行在其终端中的编码智能体传达哪些指令。位于「设置 > 集成 > 智能体行为（Settings > Integrations > Agent Behavior）」。 <span hidden>agent instructions, agent rules, session hook, 智能体指令, 智能体规则, 会话钩子</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-agent-behavior-let-agents-name-sessions" data-entry="Let agents name sessions"></span>允许智能体命名会话 | 允许智能体根据当前执行的任务为会话添加标签名称。仅在开启「集成可用智能体」时显示。 <span hidden>In Settings &gt; Integrations &gt; Agent Behavior.</span> <span hidden>rename session, session label, session name, auto name, title, label sessions, 重命名会话, 会话标签, 会话名称, 自动命名, 标题, 标记会话</span> |

## 通知 {#notifications}

### 应用内通知 {#in-app-notifications}

选择浮动通知在窗口中的显示位置。位于「设置 > 通知 > 应用内通知（Settings > Notifications > In-App Notifications）」。 <span hidden>notifications, notification settings, alerts, banners, notification center, in app notifications, customize notifications, 通知, 通知设置, 提醒, 横幅, 通知中心, 应用内通知, 自定义通知</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-in-app-notifications-notification-position" data-entry="Notification position"></span>通知位置 | 点击窗口示意图中的位置，将通知放置在顶部或底部，并选择左对齐、居中或右对齐。 <span hidden>In Settings &gt; Notifications &gt; In-App Notifications.</span> <span hidden>notification position, notification placement, banner location, anchor, top left, top center, top right, bottom left, bottom center, bottom right, 通知位置, 横幅位置, 锚点, 左上, 居中顶部, 右上, 左下, 居中底部, 右下</span> |

### 程序活动 {#program-activity}

分别为程序活动配置标签页指示器、系统通知、程序坞角标和提示音。位于「设置 > 通知 > 程序活动（Settings > Notifications > Program Activity）」。 <span hidden>program activity, tab activity, activity indicators, 程序活动, 标签页活动, 活动指示器</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-program-activity-show-activity-in-tabs" data-entry="Show activity in tabs"></span>在标签页中显示活动状态 | 当标签页中的程序报告状态时，在标签页上显示工作圆点、进度饼图以及需要关注的圆点和消息。 <span hidden>In Settings &gt; Notifications &gt; Program Activity.</span> <span hidden>program status, process status, osc 7501, agent, claude, progress, progress pie, blocked, waiting, question, permission, error, failed, status dot, status badges, notification dot, badge, working, tab status, indicator, needs attention, 程序状态, 进程状态, 智能体, 进度, 进度饼图, 阻塞, 等待, 提问, 权限, 错误, 失败, 状态圆点, 状态角标, 工作中, 标签页状态, 指示器, 需要关注</span> |
| <span id="setting-program-activity-include-idle-processes-in-activity" data-entry="Include idle processes in activity"></span>在活动中包含空闲进程 | 将报告为空闲状态的程序所在标签页保留在活动筛选器和弹窗中，即使你已经查看过它们。 <span hidden>In Settings &gt; Notifications &gt; Program Activity.</span> <span hidden>idle, idle processes, idle agents, ready, activity filter, activity popup, keep idle, show idle, include idle, always show idle processes in activity, eye, 空闲, 空闲进程, 空闲智能体, 就绪, 活动筛选器, 活动弹窗, 保留空闲, 显示空闲</span> |
| <span id="setting-program-activity-animate-blocked-tabs" data-entry="Animate blocked tabs"></span>为阻塞标签页播放动画 | 当标签页中的程序处于阻塞或失败状态时，跳动图标并滚动显示消息。关闭后仅保留角标。 <span hidden>In Settings &gt; Notifications &gt; Program Activity.</span> <span hidden>bounce, bouncing, animation, animations, disable animations, scrolling text, marquee, blocked, failed, attention, distracting, badge, motion, tab icon, sidebar, activity, 跳动, 动画, 禁用动画, 滚动文本, 跑马灯, 阻塞, 失败, 关注, 角标, 动态效果, 标签页图标, 侧边栏, 活动</span> |
| <span id="setting-program-activity-show-system-notifications" data-entry="Show system notifications"></span>显示系统通知 | 当 Rex 处于后台且程序报告状态时发送 macOS 通知，独立于标签页指示器。点击通知可打开对应程序的标签页。 <span hidden>In Settings &gt; Notifications &gt; Program Activity.</span> <span hidden>program notifications, agent notifications, background notifications, claude notification, notify when done, notify when blocked, notifications without tab indicators, 程序通知, 智能体通知, 后台通知, 完成通知, 阻塞通知</span> |
| <span id="setting-program-activity-badge-dock-icon" data-entry="Badge Dock icon"></span>在程序坞图标上显示角标 | 在 Rex 的程序坞图标上显示有多少个包含阻塞、失败或已完成程序的未读标签页。 <span hidden>In Settings &gt; Notifications &gt; Program Activity.</span> <span hidden>dock badge, badge count, app icon badge, unread count, red badge, badge application icon, dock icon, 程序坞角标, 角标数量, 应用图标角标, 未读数, 红点</span> |
| <span id="setting-program-activity-play-sounds" data-entry="Play sounds"></span>播放提示音 | 当标签页中的程序阻塞、报告错误或完成时播放提示音。 <span hidden>In Settings &gt; Notifications &gt; Program Activity.</span> <span hidden>sound, audio, chime, alert sound, beep, bell, audible, monoh, sound effects, program finished, done sound, mute, silence, 声音, 音频, 提示音, 提醒音, 响铃, 音效, 完成提示音, 静音</span> |
| <span id="setting-program-activity-sound-volume" data-entry="Sound volume"></span>提示音音量 | 调整阻塞、错误和完成提示音的音量，可低于或高于默认音量。 <span hidden>In Settings &gt; Notifications &gt; Program Activity.</span> <span hidden>volume, loudness, louder, quieter, too quiet, too loud, sound level, alert volume, notification volume, boost, gain, 音量, 响度, 更大声, 更轻, 提醒音量, 通知音量, 增益</span> |
| <span id="setting-program-activity-working" data-entry="Working"></span>工作中 | 启用或禁用工作中程序的所有活动提醒，或分别配置它们的标签页指示器、通知、程序坞角标和提示音。 <span hidden>In Settings &gt; Notifications &gt; Program Activity.</span> <span hidden>working status, busy, progress, spinner, running, disable all working, enable working status, 工作中状态, 忙碌, 进度, 加载动画, 运行中</span> |
| <span id="setting-program-activity-blocked" data-entry="Blocked"></span>阻塞 | 启用或禁用等待你处理的程序的所有活动提醒，或分别配置它们的标签页指示器、通知、程序坞角标和提示音。 <span hidden>In Settings &gt; Notifications &gt; Program Activity.</span> <span hidden>blocked status, waiting, question, permission, approval, sign in, attention sound, blocked notifications, disable all blocked, enable blocked status, 阻塞状态, 等待, 提问, 权限, 批准, 登录, 提醒音, 阻塞通知</span> |
| <span id="setting-program-activity-error" data-entry="Error"></span>错误 | 启用或禁用报告错误的程序的所有活动提醒，或分别配置它们的标签页指示器、通知、程序坞角标和提示音。 <span hidden>In Settings &gt; Notifications &gt; Program Activity.</span> <span hidden>error status, failed, failure, error sound, disable all errors, enable error status, 错误状态, 失败, 错误提示音</span> |
| <span id="setting-program-activity-done" data-entry="Done"></span>完成 | 启用或禁用已完成程序的所有活动提醒，或分别配置它们的标签页指示器、通知、程序坞角标和提示音。 <span hidden>In Settings &gt; Notifications &gt; Program Activity.</span> <span hidden>done status, finished, complete, completed, success sound, finish sound, disable all done, enable done status, 完成状态, 已完成, 成功提示音, 结束提示音</span> |

### 系统通知 {#system-notifications}

选择是否允许终端程序发送原生 macOS 通知，并查看 Rex 为 Tailscale 发送的通知。位于「设置 > 通知 > 系统通知（Settings > Notifications > System Notifications）」。 <span hidden>native notifications, macOS notifications, mac notifications, tailscale alerts, terminal notifications, 原生通知, macOS 通知, tailscale 提醒, 终端通知</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-system-notifications-terminal-notifications" data-entry="Terminal notifications"></span>终端通知 | 允许程序使用 OSC 9 或 OSC 777 发送原生通知。 <span hidden>In Settings &gt; Notifications &gt; System Notifications.</span> <span hidden>osc 9, osc 777, osc9, osc777, desktop notification, notify-send, escape sequence, program notifications, printf notify, 桌面通知, 转义序列, 程序通知</span> |
| <span id="setting-system-notifications-tailscale-sign-in" data-entry="Tailscale sign-in"></span>Tailscale 登录 | 当 Rex 需要你登录 Tailscale 时发送原生通知。 <span hidden>In Settings &gt; Notifications &gt; System Notifications.</span> <span hidden>tailscale login notification, sign in, authentication, account, 登录通知, 身份验证, 账户</span> |
| <span id="setting-system-notifications-tailscale-device-approval" data-entry="Tailscale device approval"></span>Tailscale 设备审批 | 当 tailnet 管理员需要批准此 Mac 时发送原生通知。 <span hidden>In Settings &gt; Notifications &gt; System Notifications.</span> <span hidden>device approval notification, approve mac, tailnet administrator, authorization, 设备审批通知, 批准 mac, tailnet 管理员, 授权</span> |
| <span id="setting-system-notifications-tailscale-failures" data-entry="Tailscale failures"></span>Tailscale 故障 | 当 Tailscale 停止运行或报告错误时发送原生通知。 <span hidden>In Settings &gt; Notifications &gt; System Notifications.</span> <span hidden>tailscale failure notification, tailscale stopped, connection error, offline, 故障通知, 已停止, 连接错误, 离线</span> |

## 服务端 {#server}

### Rex 服务端 {#rex-server}

管理本地服务端、兼容性及诊断信息。位于「设置 > 服务端 > Rex 服务端（Settings > Server > Rex Server）」。 <span hidden>start, stop, restart, status, version, api, diagnostics, 启动, 停止, 重启, 状态, 版本, 诊断</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-rex-server-server-status" data-entry="Server status"></span>服务端状态 | 查看本地服务端是否正在运行及运行时长，并在其信息弹窗中查看版本与 API 详情。 <span hidden>In Settings &gt; Server &gt; Rex Server.</span> <span hidden>health, running, stopped, preparing server, failed, error, source checkout, server details, server version, api revision, uptime, running time, how long, started, duration, 健康状态, 运行中, 已停止, 准备服务端, 失败, 错误, 源码检出, 服务端详情, 服务端版本, api 修订版, 运行时长</span> |
| <span id="setting-rex-server-compatibility" data-entry="Compatibility"></span>兼容性 | 当检测到更新、兼容性问题或待生效的设置更改时，查看差异并在需要时更新或重启服务端。 <span hidden>In Settings &gt; Server &gt; Rex Server.</span> <span hidden>incompatible server, restart recommended, update `rex app`, restart server, upgrade server, newer server, available version, restart required, new features, apply settings, use bundled server, older app, backward compatible, a newer server is available, updating is optional, optional update, new API features are available, newer API features, unavailable features, server settings have changed, cannot connect to this server, this server requires a newer `rex app`, server and app are incompatible, reconnect, server compatibility, pending changes, update server, restart using included server, restart from source, 不兼容服务端, 建议重启, 重启服务端, 升级服务端, 新版服务端, 可用版本, 需要重启, 新功能, 应用设置, 使用内置服务端, 向后兼容, 重新连接, 服务端兼容性, 待生效更改, 更新服务端</span> |

### 从其他设备配对 {#pair-from-another-device}

查看服务进度、复制地址或配对另一台设备。位于「设置 > 服务端 > 从其他设备配对（Settings > Server > Pair from Another Device）」。 <span hidden>tailnet, https, endpoint, connectivity, remote address, 端点, 连通性, 远程地址</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-pair-from-another-device-remote-address" data-entry="Remote Address"></span>远程地址 | 查看服务进度和证书就绪状态、重试、复制地址，或使用二维码配对设备。 <span hidden>In Settings &gt; Server &gt; Pair from Another Device.</span> <span hidden>copy remote address, tailscale connection progress, https, dns, hostname, endpoint, copy, qr, scan, pair, device, iphone, ipad, certificate, waiting for certificate, tls, ssl, secure, starting, stopping, connection progress, retry, connected, disconnected, approval, error, dns recovery, set up tailscale, sign in, no address, 复制远程地址, 连接进度, 主机名, 端点, 复制, 二维码, 扫描, 配对, 设备, 证书, 等待证书, 重试, 已连接, 已断开, 审批, 错误, 登录</span> |

### 已配对设备 {#paired-devices}

查看与此 Mac 配对的设备。位于「设置 > 服务端 > 已配对设备（Settings > Server > Paired Devices）」。 <span hidden>pairing, paired, devices, unpair, access, 配对, 已配对, 设备, 取消配对, 访问权限</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-paired-devices-paired-devices" data-entry="Paired Devices"></span>已配对设备 | 查看哪些已配对设备正在使用中。 <span hidden>In Settings &gt; Server &gt; Paired Devices.</span> <span hidden>paired device, remove device, unpair, revoke, pair without tailscale, pairing code, 已配对设备, 移除设备, 取消配对, 撤销, 配对码</span> |

### 服务端版本 {#server-version}

查看服务端版本及其是否兼容当前应用，并可安装其他版本。位于「设置 > 服务端 > 服务端版本（Settings > Server > Server Version）」。 <span hidden>version, release, what's new, download, 版本, 发布, 更新日志, 下载</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-server-version-installed" data-entry="Installed"></span>已安装 | 查看正在运行的 Rex 服务端版本以及当前应用是否能使用其全部功能。通过信息按钮可选择服务端通道。 <span hidden>In Settings &gt; Server &gt; Server Version.</span> <span hidden>server version, running version, bundled, downloaded, works with this app, works with limits, unavailable features, release notes, changelog, server channel, bundled server, install server, download server, server release, update server, snapshot server, preview server, stable server, source checkout, source directory, checkout, repository, repo, build from source, local build, development server, installation, 服务端版本, 运行版本, 内置, 已下载, 发行说明, 更新日志, 服务端通道, 安装服务端, 下载服务端, 更新服务端, 源码构建, 本地构建, 开发服务端</span> |

### Tailscale {#tailscale}

将 Rex 连接到你的 tailnet 并控制谁可以访问它。位于「设置 > 服务端 > Tailscale（Settings > Server > Tailscale）」。 <span hidden>network, vpn, remote, secure, sharing, 网络, 远程, 安全, 共享</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-tailscale-serve-over-tailscale" data-entry="Serve over Tailscale"></span>通过 Tailscale 提供服务 | 启用或禁用通过 tailnet 访问 Rex。 <span hidden>In Settings &gt; Server &gt; Tailscale.</span> <span hidden>connect, network, vpn, share, enable, disable, 连接, 网络, 共享, 启用, 禁用</span> |
| <span id="setting-tailscale-preferred-hostname" data-entry="Preferred Hostname"></span>首选主机名 | 选择此 Mac 在提供服务时使用的 Tailscale 主机名。实际分配的地址可能有所不同。 <span hidden>In Settings &gt; Server &gt; Tailscale.</span> <span hidden>hostname, device name, dns, rename, machine, address, assigned address, host id, durable host id, identity, 主机名, 设备名, 重命名, 机器, 地址, 身份</span> |
| <span id="setting-tailscale-limit-access-to-your-tailscale-account" data-entry="Limit access to your Tailscale account"></span>仅限你的 Tailscale 账户访问 | 将调用方限制为仅限你自己的账户，或允许 tailnet 中的其他成员访问。 <span hidden>In Settings &gt; Server &gt; Tailscale.</span> <span hidden>security, authentication, identity, permissions, owner, members, acl, 安全, 身份验证, 权限, 所有者, 成员, 访问控制</span> |
| <span id="setting-tailscale-tags" data-entry="Tags"></span>标签 | 查看此设备的 Tailscale 标签。退出后重新登录即可更改。 <span hidden>In Settings &gt; Server &gt; Tailscale.</span> <span hidden>tag, tagged, acl tags, advertise tags, tailnet policy, machine identity, owner, access, 标签, 策略, 机器身份, 所有者, 访问</span> |
| <span id="setting-tailscale-control-server" data-entry="Control Server"></span>控制服务器 | 查看此设备登录时使用的控制服务器。退出后重新登录即可更改。 <span hidden>In Settings &gt; Server &gt; Tailscale.</span> <span hidden>control url, control plane, coordination server, login server, self-hosted, custom server, 控制平面, 协调服务器, 登录服务器, 自托管, 自定义服务器</span> |
| <span id="setting-tailscale-sign-in-to-tailscale" data-entry="Sign in to Tailscale"></span>登录 Tailscale | 查看账户和退出登录进度、配置主机名并登录、重新打开或取消注册流程、在未登录时关闭服务或退出登录。 <span hidden>In Settings &gt; Server &gt; Tailscale.</span> <span hidden>login, tailscale login, sign in, sign in to tailscale, log in, sign out, turn off, turn off tailscale, disable tailscale, needs login, stop asking to sign in, account, status, signed in to tailscale, enrolled account, signing in to tailscale, browser sign in, open browser, reopen browser, preparing to sign in, this may take a moment, ready to connect, awaiting connection, finish the process in your browser, taking longer than usual, slow sign in, cancel sign in, cancel login, signing out of tailscale, remove saved login, sign out progress, 登录, 退出登录, 关闭, 禁用, 账户, 状态, 浏览器登录, 取消登录</span> |

## 界面 {#interface}

### 外观 {#appearance}

选择配色方案、界面材质和主题着色。位于「设置 > 界面 > 外观（Settings > Interface > Appearance）」。 <span hidden>look, visual, display, theme, 视觉, 显示, 主题</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-appearance-color-scheme" data-entry="Color scheme"></span>配色方案 | 实时预览并选择「自动」「浅色」或「深色」材质。自动模式跟随系统外观。 <span hidden>In Settings &gt; Interface &gt; Appearance.</span> <span hidden>colour, light, dark, auto, automatic, system, night mode, cards, 浅色, 深色, 自动, 系统, 夜间模式, 卡片</span> |
| <span id="setting-appearance-interface-style" data-entry="Interface style"></span>界面风格 | 使用当前主题着色预览「玻璃（Glass）」或「经典（Classic）」材质，并选择表面样式。 <span hidden>In Settings &gt; Interface &gt; Appearance.</span> <span hidden>glass, classic, liquid glass, material, native, system, modern, opaque, translucent, cards, 玻璃, 经典, 液态玻璃, 材质, 原生, 系统, 现代, 不透明, 半透明, 卡片</span> |
| <span id="setting-appearance-tint-with-theme" data-entry="Tint with theme"></span>随主题着色 | 将所选主题的颜色应用到界面表面。 <span hidden>In Settings &gt; Interface &gt; Appearance.</span> <span hidden>tint, theme colors, theme colours, palette, themed, blended, blend theme, use theme, 着色, 主题色, 调色板, 融合主题</span> |

### 高级自定义 {#advanced-customization}

开启窗口透明度、模糊以及非活动外观选项，或使用内置样式。从「外观」下的「高级自定义」打开。位于「设置 > 界面 > 高级自定义（Settings > Interface > Advanced Customization）」。 <span hidden>advanced customization, customize appearance, advanced, custom, 高级自定义, 自定义外观, 高级, 自定义</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-advanced-customization-enable-advanced-customization" data-entry="Enable advanced customization"></span>启用高级自定义 | 应用窗口背景和非活动窗口选项，或关闭以使用内置样式。 <span hidden>In Settings &gt; Interface &gt; Advanced Customization.</span> <span hidden>advanced, customization, customize, custom appearance, built-in styles, enable advanced customization, default styles, reset appearance, on, off, 高级, 自定义, 内置样式, 默认样式, 重置外观, 开, 关</span> |

### 覆盖窗口外观 {#override-window-appearance}

选择透过窗口显示多少桌面内容、模糊强度、饱和度和亮度，以及窗口在非活动状态时是否改变外观。从「外观」下的「高级自定义」打开。位于「设置 > 界面 > 覆盖窗口外观（Settings > Interface > Override Window Appearance）」。 <span hidden>window background, advanced customization, customize appearance, ghostty, desktop, inactive windows, windows, override, window appearance, gpu, 窗口背景, 高级自定义, 自定义外观, 桌面, 非活动窗口, 窗口, 覆盖, 窗口外观</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-override-window-appearance-window-transparency" data-entry="Window transparency"></span>窗口透明度 | 让桌面内容透过窗口和窗格背景显现，同时保留其边缘。 <span hidden>In Settings &gt; Interface &gt; Override Window Appearance.</span> <span hidden>transparency, transparent, opacity, background opacity, see through, see-through, translucent, translucency, alpha, clear, fade background, window opacity, terminal opacity, background-opacity, 透明度, 透明, 不透明度, 背景透明度, 半透明, 窗口不透明度, 终端不透明度</span> |
| <span id="setting-override-window-appearance-background-blur" data-entry="Background blur"></span>背景模糊 | 设置窗口后方桌面的模糊程度，范围从清晰到两倍系统模糊强度。 <span hidden>In Settings &gt; Interface &gt; Override Window Appearance.</span> <span hidden>blur, blur radius, background blur, frosted, frost, sharp, vibrancy, behind window, background-blur, 模糊, 模糊半径, 背景模糊, 毛玻璃, 清晰</span> |
| <span id="setting-override-window-appearance-background-saturation" data-entry="Background saturation"></span>背景饱和度 | 设置窗口后方桌面的色彩鲜艳程度，范围从灰度到两倍系统饱和度，在任意模糊强度下均生效。 <span hidden>In Settings &gt; Interface &gt; Override Window Appearance.</span> <span hidden>saturation, background saturation, vivid, vibrant, colorful, gray, grayscale, desaturate, muted, behind window, 饱和度, 背景饱和度, 鲜艳, 灰度, 去色, 柔和</span> |
| <span id="setting-override-window-appearance-background-brightness" data-entry="Background brightness"></span>背景亮度 | 调亮或调暗窗口后方的桌面，在任意模糊强度下均生效。 <span hidden>In Settings &gt; Interface &gt; Override Window Appearance.</span> <span hidden>brightness, background brightness, lighten, darken, lighter, darker, dim, behind window, 亮度, 背景亮度, 调亮, 调暗</span> |
| <span id="setting-override-window-appearance-use-system-appearance-when-inactive" data-entry="Use system appearance when inactive"></span>非活动时使用系统外观 | 当其他窗口或应用处于活动状态时重新调整窗口样式，或保持其活动状态外观。 <span hidden>In Settings &gt; Interface &gt; Override Window Appearance.</span> <span hidden>inactive, inactive window, inactive window styles, unfocused, not key, lose focus, focus loss, dim, flat, same look, active look, background window, system appearance, system inactive, 非活动, 非活动窗口, 未聚焦, 失焦, 变暗, 后台窗口, 系统外观</span> |

### 外观效果 {#appearance-effects}

开启或关闭窗口、标签页和窗格边缘的高光反射效果。从「外观」下的「高级自定义」打开。位于「设置 > 界面 > 外观效果（Settings > Interface > Appearance Effects）」。 <span hidden>appearance effects, effects, advanced customization, customize appearance, edges, edge lighting, 外观效果, 特效, 高级自定义, 边缘, 边缘高光</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-appearance-effects-specular-highlights" data-entry="Specular highlights"></span>镜面高光 | 在标签页、窗格和窗口边缘呈现环境光反射效果，或将其关闭。 <span hidden>In Settings &gt; Interface &gt; Appearance Effects.</span> <span hidden>specular, highlights, specular highlights, rim, rims, edge rim, edge light, edge lighting, edge glow, glow, glass edges, ambient light, reflections, liquid glass, turn off rims, on, off, 镜面高光, 高光, 边缘光, 发光, 玻璃边缘, 环境光, 反射, 液态玻璃, 开, 关</span> |

### 工具栏 {#toolbar}

选择工具栏布局，以及工具栏是始终显示还是悬停时显示。位于「设置 > 界面 > 工具栏（Settings > Interface > Toolbar）」。 <span hidden>workspace, chrome, layout, navigation, tab bar, title bar, 工作区, 界面框体, 布局, 导航, 标签栏, 标题栏</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-toolbar-toolbar-layout" data-entry="Toolbar layout"></span>工具栏布局 | 将工具栏及其标签页放在窗格的上方或下方，或窗口的左侧或右侧。 <span hidden>In Settings &gt; Interface &gt; Toolbar.</span> <span hidden>toolbar layout, tab style, tab placement, tab layout, horizontal tabs, vertical tabs, vertical, horizontal, sidebar, navigation, orientation, sidebar position, above, left side, right side, bottom, below, bottom tabs, tab bar at bottom, left sidebar, right sidebar, edge, location, 工具栏布局, 标签页样式, 标签页位置, 水平标签页, 垂直标签页, 侧边栏, 导航, 方向, 侧边栏位置, 顶部, 底部, 左侧, 右侧</span> |
| <span id="setting-toolbar-toolbar-behavior" data-entry="Toolbar behavior"></span>工具栏行为 | 选择「始终显示」、「悬停时显示」（隐藏标签栏或侧边栏标题行，直至指针移至窗口顶部），或保持「隐藏」直至调用「显示工具栏」。 <span hidden>In Settings &gt; Interface &gt; Toolbar.</span> <span hidden>always show, on hover, show toolbar on hover, hidden, never, never show toolbar, reveal toolbar, toolbar visibility, auto-hide toolbar, autohide, hide toolbar, hide tab bar, floating toolbar, reveal, tab bar, title bar, title row, traffic lights, distraction free, minimal, full height, chrome, hot corner, hot corners, 始终显示, 悬停显示, 隐藏, 显示工具栏, 自动隐藏工具栏, 隐藏标签栏, 浮动工具栏, 标签栏, 标题栏, 红绿灯按钮, 沉浸模式, 极简, 热角</span> |

### 标签页图标 {#tab-icons}

选择标签页显示多少个窗格图标，以及标签页和 Shell 图标的着色方式。从「工具栏」下的「自定义标签页」打开。位于「设置 > 界面 > 标签页图标（Settings > Interface > Tab icons）」。 <span hidden>workspace, icons, symbols, pane cards, icon stack, tab icons, tabs, customize tabs, 工作区, 图标, 符号, 窗格卡片, 图标堆叠, 标签页图标, 标签页, 自定义标签页</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-tab-icons-use-color-for-tab-icons" data-entry="Use color for tab icons"></span>为标签页图标使用彩色 | 选择「始终」、「仅活动窗格」、「仅活动标签页」或「从不」显示彩色图标。 <span hidden>In Settings &gt; Interface &gt; Tab icons.</span> <span hidden>colour, monochrome, grayscale, greyscale, saturation, always, never, active panes, active tabs, focused pane, selected tab, 彩色, 单色, 灰度, 饱和度, 始终, 从不, 活动窗格, 活动标签页, 聚焦窗格, 选中标签页</span> |
| <span id="setting-tab-icons-shell-icon-theme" data-entry="Shell icon theme"></span>Shell 图标主题 | 选择「默认插画」、「使用主题背景色与前景色」或「使用主题强调色」。 <span hidden>In Settings &gt; Interface &gt; Tab icons.</span> <span hidden>shell colors, shell colours, terminal icon, shell palette, default, use theme, use theme accent, accent, background, foreground, glyph, Shell 颜色, 终端图标, 调色板, 默认, 使用主题, 强调色, 背景, 前景, 字形</span> |
| <span id="setting-tab-icons-show-tab-icons" data-entry="Show tab icons"></span>显示标签页图标 | 在垂直标签页中显示 0 到 3 个窗格图标，或在水平标签页中显示最多 5 个。 <span hidden>In Settings &gt; Interface &gt; Tab icons.</span> <span hidden>icon count, icons per tab, number of icons, stack size, stack limit, icon count slider, slider, maximum, none, hide icons, no icons, zero icons, one icon, two icons, three icons, four icons, five icons, 0, 1, 2, 3, 4, 5, pane icons, 图标数量, 隐藏图标, 滑块, 最大值, 窗格图标</span> |

### 关闭标签页 {#closing-tabs}

选择关闭会话的最后一个标签页时是关闭会话还是保持其无标签页状态打开。从「工具栏」下的「自定义标签页」打开。位于「设置 > 界面 > 关闭标签页（Settings > Interface > Closing tabs）」。 <span hidden>tabs, close tab, customize tabs, session, 标签页, 关闭标签页, 自定义标签页, 会话</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-closing-tabs-closing-last-tab" data-entry="Closing last tab"></span>关闭最后一个标签页 | 选择「关闭会话」，或「保留会话」以将其保持在无标签页的打开状态。适用于手动关闭最后一个标签页以及其程序退出两种情况。 <span hidden>In Settings &gt; Interface &gt; Closing tabs.</span> <span hidden>when the last tab closes, close last tab, last tab, final tab, empty session, keep session open, keep session, close session, destroy session, end session, session closes, exit, ctrl-d, control-d, shell exits, program exits, no tabs, 关闭最后一个标签页, 最后一个标签页, 空会话, 保留会话, 关闭会话, 销毁会话, 结束会话, 退出, 程序退出, 无标签页</span> |

### 标签页行为 {#tab-behavior}

选择水平标签页是否填满标签栏。从「工具栏」下的「自定义标签页」打开。位于「设置 > 界面 > 标签页行为（Settings > Interface > Tab behavior）」。 <span hidden>tabs, tab bar, tab sizing, customize tabs, 标签页, 标签栏, 标签页大小, 自定义标签页</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-tab-behavior-tabs-fill-available-space" data-entry="Tabs fill available space"></span>标签页填满可用空间 | 适用于水平标签页：等宽扩展标签页以填满标签栏，仅在有两个或更多标签页时显示背景。 <span hidden>In Settings &gt; Interface &gt; Tab behavior.</span> <span hidden>fill available space, tab width, stretch, expand, full width, equal width, maximum, capped, 填满可用空间, 标签页宽度, 拉伸, 扩展, 全宽, 等宽</span> |

### 窗格 {#panes}

调整窗格间距和标题栏。位于「设置 > 界面 > 窗格（Settings > Interface > Panes）」。 <span hidden>workspace, chrome, layout, density, spacing, split, 工作区, 布局, 密度, 间距, 分屏</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-panes-pane-style" data-entry="Pane style"></span>窗格样式 | 选择「舒适（Comfortable）」或「紧凑（Compact）」的窗格表面与间距。 <span hidden>In Settings &gt; Interface &gt; Panes.</span> <span hidden>compact, comfortable, pane density, padding, gaps, spacing, 紧凑, 舒适, 窗格密度, 内边距, 间隙, 间距</span> |
| <span id="setting-panes-pane-header-behavior" data-entry="Pane header behavior"></span>窗格标题栏行为 | 控制每个窗格上方的标题和控制按钮：「始终显示」、「悬停时显示」或「隐藏」。 <span hidden>In Settings &gt; Interface &gt; Panes.</span> <span hidden>pane headers, show pane headers, titles, toolbar, chrome, hide headers, always, always show, on hover, show on hover, hidden, never, hover, floating header, auto-hide header, pane header visibility, 窗格标题栏, 显示窗格标题栏, 标题, 工具栏, 隐藏标题栏, 始终显示, 悬停显示, 隐藏, 浮动标题栏, 自动隐藏标题栏</span> |

### 窗口 {#window}

使用侧边栏工具栏布局时可用：选择侧边栏是否调整窗口大小、使用哪种滑动手势显示或隐藏侧边栏，以及侧边栏文字大小。位于「设置 > 界面 > 窗口（Settings > Interface > Window）」。 <span hidden>window sizing, window width, sidebar, layout, swipe, trackpad, text size, 窗口大小, 窗口宽度, 侧边栏, 布局, 滑动, 触控板, 文字大小</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-window-sidebar-text-size" data-entry="Sidebar text size"></span>侧边栏文字大小 | 使用垂直标签页时可用：设置侧边栏中会话和标签页标题的大小，或跟随「系统设置」中的侧边栏图标大小。 <span hidden>In Settings &gt; Interface &gt; Window.</span> <span hidden>sidebar text, text size, tab title size, session title size, larger text, bigger text, sidebar icon size, sidebar row size, row height, follow system size, 侧边栏文字, 文字大小, 标签页标题大小, 会话标题大小, 更大文字, 侧边栏图标大小, 行高, 跟随系统大小</span> |
| <span id="setting-window-preserve-width-when-resizing-sidebar" data-entry="Preserve width when resizing sidebar"></span>调整侧边栏时保持窗口宽度 | 使用垂直标签页时可用：在显示或隐藏侧边栏时调整窗格大小，保持窗口总宽度不变。 <span hidden>In Settings &gt; Interface &gt; Window.</span> <span hidden>keep window width, preserve window width, fixed window width, resizing sidebar, window size, resize window, shrink window, grow window, keep window size, show sidebar, hide sidebar, toggle sidebar, collapse sidebar, fold sidebar, pane width, maximized, full screen, 保持窗口宽度, 固定窗口宽度, 调整侧边栏, 窗口大小, 缩小窗口, 放大窗口, 显示侧边栏, 隐藏侧边栏, 切换侧边栏, 折叠侧边栏, 窗格宽度, 最大化, 全屏</span> |
| <span id="setting-window-use-a-gesture-to-toggle-the-sidebar" data-entry="Use a gesture to toggle the sidebar"></span>使用手势切换侧边栏 | 使用垂直标签页时可用：选择是使用滑动还是 Option + 滑动来显示或隐藏侧边栏，或关闭该手势。按住 `⌥` 键可改为横向滚动内容。 <span hidden>In Settings &gt; Interface &gt; Window.</span> <span hidden>show or hide sidebar, option-swipe, option swipe, ⌥, off, disable swipe, turn off swipe, no gesture, disable gesture, magic mouse, mouse, one finger, option scroll, alt scroll, option key, alt key, hold option, modifier, swipe, two finger swipe, two fingers, trackpad, gesture, trackpad gesture, sidebar swipe, swipe sidebar, fold sidebar, horizontal scroll, scroll sideways, sideways, side scroll, scroll left, scroll right, tui, diff, long lines, 显示或隐藏侧边栏, 关闭滑动, 禁用手势, 妙控鼠标, 鼠标, 修饰键, 双指滑动, 触控板手势, 折叠侧边栏, 横向滚动, 左右滚动, 长行</span> |

### 关闭 {#closing}

选择关闭标签页、窗格或会话前是否先询问确认，以及在多久之后无法撤销恢复。位于「设置 > 界面 > 关闭（Settings > Interface > Closing）」。 <span hidden>undo, undo close, closing, close, 撤销, 撤销关闭, 关闭</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-closing-confirm-before-closing" data-entry="Confirm before closing"></span>关闭前确认 | 选择「从不」、「自动」（当程序正在工作、等待或刚完成时询问），或「始终」。适用于标签页、窗格和会话。 <span hidden>In Settings &gt; Interface &gt; Closing.</span> <span hidden>ask before closing, close confirmation, confirm close, confirmation, warn before closing, warning, prompt, are you sure, running program, busy, close pane, close session, never, automatic, always, 关闭前询问, 关闭确认, 警告, 提示, 运行中的程序, 忙碌, 关闭窗格, 关闭会话, 从不, 自动, 始终</span> |
| <span id="setting-closing-time-limit" data-entry="Time limit"></span>时间限制 | 选择在多久之后无法恢复已关闭的窗格或标签页，或关闭「撤销关闭」功能。 <span hidden>In Settings &gt; Interface &gt; Closing.</span> <span hidden>undo close, reopen, restore, closed tab, closed pane, closed session, bring back, timeout, seconds, minutes, how long, close delay, keep running, accidental close, time limit, 撤销关闭, 重新打开, 恢复, 已关闭标签页, 已关闭窗格, 超时, 秒, 分钟, 关闭延迟, 误关, 时间限制</span> |

### 内边距 {#padding}

设置窗格边缘与终端文本之间的间距，以及程序颜色是否填充该区域。从「界面 › 窗格」下的「自定义窗格」打开。位于「设置 > 界面 > 内边距（Settings > Interface > Padding）」。 <span hidden>pane padding, terminal padding, inset, margin, margins, gutter, spacing around text, edges, window padding, pane background, background, 窗格内边距, 终端内边距, 边距, 间距, 边缘, 窗口内边距, 窗格背景, 背景</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-padding-padding-x" data-entry="Padding X"></span>水平内边距（Padding X） | 设置终端文本左右两侧的间距。 <span hidden>In Settings &gt; Interface &gt; Padding.</span> <span hidden>horizontal padding, x padding, left padding, right padding, side padding, horizontal inset, horizontal margin, 水平内边距, 左右内边距, 侧边间距</span> |
| <span id="setting-padding-padding-y" data-entry="Padding Y"></span>垂直内边距（Padding Y） | 设置终端文本下方的间距，以及在隐藏窗格标题栏时文本上方的间距。 <span hidden>In Settings &gt; Interface &gt; Padding.</span> <span hidden>vertical padding, y padding, bottom padding, top padding, vertical inset, vertical margin, 垂直内边距, 上下内边距, 底部间距, 顶部间距</span> |
| <span id="setting-padding-fill-with-program-colors" data-entry="Fill with program colors"></span>使用程序颜色填充 | 设置是否允许全屏程序为内边距着色：「关闭」、「自动」或「始终」。 <span hidden>In Settings &gt; Interface &gt; Padding.</span> <span hidden>padding color, colour, off, automatic, always, extend, extend always, background, edge cells, window-padding-color, program background, editor, full screen, tui, 内边距颜色, 关闭, 自动, 始终, 延伸, 背景, 程序背景, 编辑器, 全屏</span> |
| <span id="setting-padding-include-pane-header" data-entry="Include pane header"></span>包含窗格标题栏 | 在填充内边距的同时，也将窗格标题栏着色以匹配程序背景。 <span hidden>In Settings &gt; Interface &gt; Padding.</span> <span hidden>match program backgrounds, tint, pane color, header color, pane background, terminal background, program background, editor, full screen, tui, neovim, vim, blend, match terminal, 匹配程序背景, 着色, 窗格颜色, 标题栏颜色, 窗格背景, 终端背景, 编辑器, 融合</span> |

### 活动窗格 {#active-pane}

高亮显示当前活动窗格的边缘。从「界面 › 窗格」下的「自定义窗格」打开。位于「设置 > 界面 > 活动窗格（Settings > Interface > Active Pane）」。 <span hidden>customize panes, customize pane behavior, pane behavior, active pane, active panes, focused pane, pane focus, focus appearance, 自定义窗格, 窗格行为, 活动窗格, 聚焦窗格, 窗格焦点, 焦点外观</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-active-pane-highlight-active-pane-edges" data-entry="Highlight active pane edges"></span>高亮活动窗格边缘 | 随焦点切换高亮显示当前聚焦窗格的边缘。 <span hidden>In Settings &gt; Interface &gt; Active Pane.</span> <span hidden>border, outline, focus ring, active border, focused pane, highlight, highlight active pane, edge highlight, indicator, focus indicator, show border on active pane, 边框, 轮廓, 焦点环, 活动边框, 聚焦窗格, 高亮, 边缘高亮, 焦点指示器</span> |
| <span id="setting-active-pane-highlight-color" data-entry="Highlight color"></span>高亮颜色 | 使用强调色、终端调色板颜色或终端文本颜色绘制高亮边框。 <span hidden>In Settings &gt; Interface &gt; Active Pane.</span> <span hidden>accent, accent color, theme color, terminal text, terminal foreground, foreground color, text color, highlight color, border color, focus ring color, active pane border color, swatch, color swatches, palette, red, blue, green, yellow, cyan, magenta, 强调色, 主题色, 终端文本, 前景色, 高亮颜色, 边框颜色, 色板, 调色板</span> |
| <span id="setting-active-pane-highlight-opacity" data-entry="Highlight opacity"></span>高亮不透明度 | 设置高亮边框的绘制浓度。 <span hidden>In Settings &gt; Interface &gt; Active Pane.</span> <span hidden>opacity, transparency, alpha, translucent, faint, subtle, strength, border opacity, border strength, focus ring opacity, highlight strength, active pane border opacity, 不透明度, 透明度, 强度, 边框透明度</span> |
| <span id="setting-active-pane-animate-active-pane-highlight" data-entry="Animate active pane highlight"></span>为活动窗格高亮播放动画 | 选择在焦点切换时让高亮淡入新窗格、平滑移动过去，或立即切换。 <span hidden>In Settings &gt; Interface &gt; Active Pane.</span> <span hidden>fade, move, crossfade, glide, slide, animate, animation, transition, border motion, focus animation, highlight animation, border fade, border move, off, instant, no animation, active pane border animation, 淡入淡出, 移动, 滑动, 动画, 过渡, 边框动态, 焦点动画, 关闭, 无动画</span> |

### 非活动窗格 {#inactive-panes}

设置未聚焦窗格的不透明度。从「界面 › 窗格」下的「自定义窗格」打开。位于「设置 > 界面 > 非活动窗格（Settings > Interface > Inactive Panes）」。 <span hidden>inactive panes, unfocused panes, fade inactive panes, dim inactive, background panes, pane focus, focus appearance, 非活动窗格, 未聚焦窗格, 淡化非活动窗格, 调暗, 后台窗格, 焦点外观</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-inactive-panes-content-opacity" data-entry="Content opacity"></span>内容不透明度 | 设置未聚焦窗格内容的不透明度。 <span hidden>In Settings &gt; Interface &gt; Inactive Panes.</span> <span hidden>fade, fade inactive panes, fade content, dim, opacity, transparency, unfocused, focus, inactive, background pane, text, terminal, inactive pane content, fade inactive pane content, dim unfocused panes, 淡化, 调暗, 不透明度, 透明度, 未聚焦, 非活动, 内容不透明度</span> |
| <span id="setting-inactive-panes-surface-opacity" data-entry="Surface opacity"></span>表面不透明度 | 设置未聚焦窗格表面（背景与边框等）的绘制强度。 <span hidden>In Settings &gt; Interface &gt; Inactive Panes.</span> <span hidden>fade, fade surface, dim, opacity, transparency, unfocused, focus, inactive, surface, decorations, styling, background, borders, strokes, shadows, fill, inactive pane surface, fade inactive pane surface, hide inactive pane surface, invisible, clear, 表面不透明度, 淡化表面, 调暗, 装饰, 背景, 边框, 阴影, 填充</span> |

### 分屏与焦点 {#splits-focus}

自动平衡标签页的分屏比例，以及让焦点跟随鼠标指针。从「界面 › 窗格」下的「自定义窗格」打开。位于「设置 > 界面 > 分屏与焦点（Settings > Interface > Splits &amp; Focus）」。 <span hidden>splits, split panes, split balancing, pointer focus, pane layout, 分屏, 拆分窗格, 分屏平衡, 指针焦点, 窗格布局</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-splits-focus-autobalance-splits" data-entry="Autobalance splits"></span>自动平衡分屏 | 在打开或关闭窗格时均匀调整标签页中各窗格的大小，同时保留你手动拖动过的分隔线。 <span hidden>In Settings &gt; Interface &gt; Splits &amp;amp; Focus.</span> <span hidden>balance panes, equalize, even, equal size, new pane, close pane, split, resize, divider, keep divider, dragged divider, manual split size, 平衡窗格, 均分, 等宽, 新建窗格, 关闭窗格, 分屏, 调整大小, 分隔线</span> |
| <span id="setting-splits-focus-focus-follows-mouse" data-entry="Focus follows mouse"></span>焦点跟随鼠标 | 无需点击，只需将鼠标指针移至窗格上方即可使其获得焦点。 <span hidden>In Settings &gt; Interface &gt; Splits &amp;amp; Focus.</span> <span hidden>hover, pointer, cursor, sloppy focus, mouse focus, active pane, select pane, without clicking, 悬停, 指针, 光标, 鼠标焦点, 活动窗格, 选择窗格</span> |

### 浮动窗口 {#floating-windows}

选择标签页在哪个角落存放最小化的浮动窗口。从「界面 › 窗格」下的「自定义窗格」打开。位于「设置 > 界面 > 浮动窗口（Settings > Interface > Floating Windows）」。 <span hidden>floating windows, floating panes, minimized, minimised, hidden windows, taskbar, dock, 浮动窗口, 浮动窗格, 最小化, 隐藏窗口, 任务栏</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-floating-windows-minimized-floating-windows" data-entry="Minimized floating windows"></span>最小化的浮动窗口 | 选择最小化浮动窗口在标签页中排列的角落，也可以直接拖动它们到目标角落。 <span hidden>In Settings &gt; Interface &gt; Floating Windows.</span> <span hidden>corner, anchor, minimized corner, capsules, chat heads, minimize, minimise, drag, taskbar corner, move minimized windows, 角落, 锚点, 最小化角落, 胶囊, 拖动, 移动最小化窗口</span> |

### 键盘与触控板 {#keyboard-and-trackpad}

开启或关闭列表搜索框中的 Vim 移动快捷键，以及用于窗格和侧边栏的触控板手势。位于「设置 > 界面 > 键盘与触控板（Settings > Interface > Keyboard and Trackpad）」。 <span hidden>keyboard, keys, gestures, trackpad, multi-touch, fingers, 键盘, 按键, 手势, 触控板, 多点触控</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-keyboard-and-trackpad-vim-motions-in-list-search-fields" data-entry="Vim motions in list search fields"></span>在列表搜索框中使用 Vim 移动 | 在命令面板和各类选择器中使用 `⌃J` 和 `⌃K` 上下移动高亮项。关闭后，`⌃K` 将恢复为删除至行尾。 <span hidden>In Settings &gt; Interface &gt; Keyboard and Trackpad.</span> <span hidden>vim, vim motions, control j, control k, ctrl-j, ctrl-k, ctrl+j, ctrl+k, ⌃j, ⌃k, kill line, delete to end of line, emacs, list navigation, move highlight, command palette, session picker, activity popup, font picker, search field, Vim 移动, 删除到行尾, 列表导航, 移动高亮, 命令面板, 会话选择器, 活动弹窗, 字体选择器, 搜索框</span> |
| <span id="setting-keyboard-and-trackpad-use-trackpad-gestures" data-entry="Use trackpad gestures"></span>使用触控板手势 | 在窗格上双指张开可放大窗格、捏合可恢复原状，并可通过滑动显示或隐藏侧边栏。 <span hidden>In Settings &gt; Interface &gt; Keyboard and Trackpad.</span> <span hidden>use gestures, pinch, pinch to zoom, pinch zoom, magnify, magnification, spread, pinch zoom pane, unzoom, trackpad zoom, trackpad pinch, two finger pinch, swipe, sidebar swipe, disable gestures, turn off gestures, no gestures, trackpad gestures, 手势, 捏合, 捏合缩放, 放大, 缩小, 双指捏合, 滑动, 侧边栏滑动, 禁用手势, 触控板手势</span> |

### 动画 {#animation}

选择窗格移动、打开和关闭时的动画风格。位于「设置 > 界面 > 动画（Settings > Interface > Animation）」。 <span hidden>motion, animations, transitions, movement, 动态效果, 动画, 过渡, 移动</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-animation-animation-style" data-entry="Animation style"></span>动画风格 | 为窗格移动、活动边框以及显示/隐藏侧边栏选择「利落（Snappy）」、「自然（Natural）」或「关闭」。当系统开启「减少动态效果」时自动关闭。 <span hidden>In Settings &gt; Interface &gt; Animation.</span> <span hidden>snappy, natural, off, spring, bounce, no bounce, overshoot, disable animations, turn off animations, reduce motion, instant, fast, speed, pane animation, split animation, hyprland, sidebar animation, 利落, 自然, 关闭, 弹簧, 回弹, 禁用动画, 减少动态效果, 速度, 窗格动画, 分屏动画, 侧边栏动画</span> |

### 快捷终端 {#quick-terminal}

录制快捷终端的快捷键、选择其所在主机，以及决定失去焦点时是否自动隐藏。位于「设置 > 界面 > 快捷终端（Settings > Interface > Quick Terminal）」。 <span hidden>quick terminal, quake, dropdown, drop down, hotkey window, floating terminal, global shortcut, summon, 快捷终端, 下拉终端, 热键窗口, 浮动终端, 全局快捷键, 呼出</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-quick-terminal-shortcut" data-entry="Shortcut"></span>快捷键 | 录制可从任意应用呼出或隐藏快捷终端的全局快捷键。 <span hidden>In Settings &gt; Interface &gt; Quick Terminal.</span> <span hidden>quick terminal shortcut, quick terminal hotkey, quick terminal hot key, quick terminal key, toggle quick terminal, shortcut, keyboard shortcut, hotkey, hot key, key, keys, record, toggle_quick_terminal, client.quick_terminal.toggle, 快捷终端快捷键, 热键, 切换快捷终端, 录制</span> |
| <span id="setting-quick-terminal-host" data-entry="Host"></span>主机 | 在「本机 Mac」或某台远程主机上打开快捷终端的会话。 <span hidden>In Settings &gt; Interface &gt; Quick Terminal.</span> <span hidden>host, server, remote, this mac, session, quick-terminal, where, 主机, 服务端, 远程, 本机, 会话</span> |
| <span id="setting-quick-terminal-close-when-focus-is-lost" data-entry="Close when focus is lost"></span>失去焦点时关闭 | 点击其他窗口时自动隐藏快捷终端，或将其保持置顶。 <span hidden>In Settings &gt; Interface &gt; Quick Terminal.</span> <span hidden>focus, lose focus, click away, autohide, auto hide, hide, close, always on top, pin, stay on top, float, on, off, 焦点, 失焦, 自动隐藏, 隐藏, 关闭, 置顶, 固定, 浮动, 开, 关</span> |

### 快捷终端窗口 {#quick-terminal-window}

选择快捷终端打开的显示器、屏幕共享时的可见性以及外观样式。位于「设置 > 界面 > 快捷终端窗口（Settings > Interface > Quick Terminal Window）」。 <span hidden>quick terminal, customize quick terminal, window, panel, style, 快捷终端, 自定义快捷终端, 窗口, 面板, 样式</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-quick-terminal-window-open-on" data-entry="Open on"></span>打开位置 | 选择在鼠标所在显示器、活动窗口所在显示器或菜单栏所在显示器上打开快捷终端。 <span hidden>In Settings &gt; Interface &gt; Quick Terminal Window.</span> <span hidden>display, screen, monitor, mouse, pointer, cursor, active window, front window, multiple displays, primary display, main display, menu bar, 显示器, 屏幕, 鼠标, 指针, 活动窗口, 多显示器, 主显示器, 菜单栏</span> |
| <span id="setting-quick-terminal-window-toolbar" data-entry="Toolbar"></span>工具栏 | 始终显示快捷终端的红绿灯按钮和窗格标题栏、悬停时显示或将其隐藏。 <span hidden>In Settings &gt; Interface &gt; Quick Terminal Window.</span> <span hidden>window controls, decorations, strip, 窗口控制按钮, 装饰, 工具条</span> |
| <span id="setting-quick-terminal-window-pin-to" data-entry="Pin to"></span>停靠位置 | 将快捷终端贴边打开在顶部、左侧、右侧或底部边缘。 <span hidden>In Settings &gt; Interface &gt; Quick Terminal Window.</span> <span hidden>pin, position, edge, side, top, bottom, left, right, quake, anchor, place, 停靠, 位置, 边缘, 顶部, 底部, 左侧, 右侧, 锚点</span> |
| <span id="setting-quick-terminal-window-width" data-entry="Width"></span>宽度 | 设置停靠式快捷终端占显示器宽度的百分比。 <span hidden>In Settings &gt; Interface &gt; Quick Terminal Window.</span> <span hidden>width, size, percent, wide, pin, 宽度, 尺寸, 百分比, 宽</span> |
| <span id="setting-quick-terminal-window-height" data-entry="Height"></span>高度 | 设置停靠式快捷终端占显示器高度的百分比。 <span hidden>In Settings &gt; Interface &gt; Quick Terminal Window.</span> <span hidden>height, size, percent, tall, pin, 高度, 尺寸, 百分比, 高</span> |
| <span id="setting-quick-terminal-window-hide-during-screen-sharing" data-entry="Hide during screen sharing"></span>屏幕共享时隐藏 | 在屏幕共享、录屏和截图中隐藏快捷终端。 <span hidden>In Settings &gt; Interface &gt; Quick Terminal Window.</span> <span hidden>screen sharing, screen share, recording, screenshot, capture, privacy, zoom, meet, presentation, on, off, 屏幕共享, 录屏, 截图, 隐私, 演示, 开, 关</span> |
| <span id="setting-quick-terminal-window-style" data-entry="Style"></span>样式 | 与工作区窗口的窗格保持一致，或为快捷终端设置独立外观。 <span hidden>In Settings &gt; Interface &gt; Quick Terminal Window.</span> <span hidden>style, inherit, custom, look, appearance, own style, match windows, override, 样式, 继承, 自定义, 外观, 独立样式, 覆盖</span> |
| <span id="setting-quick-terminal-window-pane-style" data-entry="Pane style"></span>窗格样式 | 为快捷终端单独选择「舒适」或「紧凑」窗格样式。 <span hidden>In Settings &gt; Interface &gt; Quick Terminal Window.</span> <span hidden>density, comfortable, compact, spacing, padding, custom, 密度, 舒适, 紧凑, 间距, 内边距, 自定义</span> |
| <span id="setting-quick-terminal-window-transparency" data-entry="Transparency"></span>透明度 | 调整快捷终端模糊背景上主题着色的淡化程度。 <span hidden>In Settings &gt; Interface &gt; Quick Terminal Window.</span> <span hidden>transparency, transparent, opacity, opaque, translucent, see through, background, alpha, tint, custom, 透明度, 透明, 不透明度, 半透明, 背景, 着色, 自定义</span> |

## 通用 {#general}

### 应用版本 {#app-version}

检查、下载并安装 Rex.app 更新，并选择获取更新的方式。位于「设置 > 通用 > 应用版本（Settings > General > App Version）」。 <span hidden>application, release, update, channel, upgrade, software update, 应用, 发布, 更新, 通道, 升级, 软件更新</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-app-version-software-update" data-entry="Software Update"></span>软件更新 | 查看 Rex 是否为最新版本、检查更新，以及下载或安装更新。 <span hidden>In Settings &gt; General &gt; App Version.</span> <span hidden>check for updates, check now, update now, up to date, latest version, current version, last checked, relaunch to update, restart to update, install update, download update, new version, sparkle, 检查更新, 立即更新, 最新版本, 当前版本, 重启以更新, 安装更新, 下载更新, 新版本</span> |
| <span id="setting-app-version-update-channel" data-entry="Update Channel"></span>更新通道 | 选择 Stable、Preview 或 Snapshot 更新通道。通过信息按钮可设置检查频率，以及是否自动下载和安装更新。 <span hidden>In Settings &gt; General &gt; App Version.</span> <span hidden>bleeding edge, testing, snapshot, preview, stable, release channel, version, upgrade, automatic updates, auto update, auto download, background download, download new updates, install on quit, auto install, auto relaunch, auto restart, install updates automatically, silent update, unattended update, relaunch when idle, low data mode, hotspot, tethering, cellular, metered, expensive network, save data, download paused, check frequency, check interval, how often, update schedule, hourly, daily, weekly, every hour, every day, every week, manually, manual check, never check, stop checking, turn off update checks, disable update checks, 更新通道, 测试, 版本, 升级, 自动更新, 自动下载, 后台下载, 退出时安装, 自动安装, 静默更新, 低数据模式, 热点, 检查频率, 手动检查, 从不检查</span> |

### 客户端信息 {#client-info}

选择此 Mac 在 Rex 服务端和命令行中的显示方式。位于「设置 > 通用 > 客户端信息（Settings > General > Client Info）」。 <span hidden>client, device, identity, `rex client ls`, command line, cli, 客户端, 设备, 身份, 命令行</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-client-info-label" data-entry="Label"></span>标签 | 为此 Mac 命名，便于在客户端列表中显示以及在 `rex` 命令中指定目标设备。 <span hidden>In Settings &gt; General &gt; Client Info.</span> <span hidden>device label, client label, name, computer, identify, rename, rename this mac, this device, `-C`, target, targeting, client ls, 设备标签, 客户端标签, 名称, 重命名, 目标设备</span> |
| <span id="setting-client-info-remote-control" data-entry="Remote Control"></span>远程控制 | 允许 Rex 和其他客户端在此应用中执行操作。 <span hidden>In Settings &gt; General &gt; Client Info.</span> <span hidden>remote, control, allow, allow actions, actions, command line, `rex do`, perform, security, 远程, 控制, 允许, 动作, 命令行, 安全</span> |

### 应用图标 {#app-icon}

自定义 Rex 的应用图标，以及程序坞和菜单栏图标的可见性。位于「设置 > 通用 > 应用图标（Settings > General > App Icon）」。 <span hidden>app icon, application icon, dock icon, artwork, 应用图标, 程序坞图标</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-app-icon-app-icon" data-entry="App Icon"></span>应用图标 | 选择动态默认图标 Rexie，或备选图标之一：Bright、Twilight、Vibe、Shell 或 Spookie。 <span hidden>In Settings &gt; General &gt; App Icon.</span> <span hidden>app icon, application icon, dock icon, custom icon, alternate icon, bright, bright icon, twilight, twilight icon, light icon, dark icon, artwork, dynamic, dynamic icon, rexie, vibe, vibe icon, glowing prompt, prompt icon, terminal prompt icon, spook, spook icon, spookie, ghost icon, blue icon, 应用图标, 自定义图标, 备选图标, 动态图标, 浅色图标, 深色图标</span> |
| <span id="setting-app-icon-show-app-icon" data-entry="Show app icon"></span>显示应用图标 | 选择在程序坞和菜单栏中同时显示 Rex 图标、仅在程序坞显示，或仅在无打开窗口时于菜单栏显示。 <span hidden>In Settings &gt; General &gt; App Icon.</span> <span hidden>dock and menu bar, dock only, menubar only, menu bar only, dock icon, hide dock icon, show dock icon, dock visibility, application switcher, app switcher, command tab, cmd tab, menubar, menu bar icon, status item, status bar, tray icon, hide menu bar icon, show menu bar icon, hide, show, visibility, 程序坞与菜单栏, 仅程序坞, 仅菜单栏, 隐藏程序坞图标, 显示程序坞图标, 菜单栏图标, 状态栏, 托盘图标, 可见性</span> |

### 启动 {#startup}

选择 Rex 是否在登录时启动，以及启动时是否打开窗口。位于「设置 > 通用 > 启动（Settings > General > Startup）」。 <span hidden>launch, startup, start up, opening, background, login, 启动, 开机启动, 后台, 登录</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-startup-open-rex-at-login" data-entry="Open Rex at login"></span>登录时打开 Rex | 登录到此 Mac 时自动打开 Rex。 <span hidden>In Settings &gt; General &gt; Startup.</span> <span hidden>launch at login, open at login, start at login, login items, login item, autostart, auto start, start at boot, start with mac, run at startup, 登录时启动, 登录项, 自动启动, 开机自启</span> |
| <span id="setting-startup-show-a-window-when-rex-opens" data-entry="Show a window when Rex opens"></span>打开 Rex 时显示窗口 | 启动 Rex 时自动打开工作区窗口。 <span hidden>In Settings &gt; General &gt; Startup.</span> <span hidden>show window on launch, open window on startup, launch in background, hide window on launch, restore windows, start minimized, 启动时显示窗口, 后台启动, 隐藏窗口, 恢复窗口</span> |

## 主题 {#themes}

### 浅色模式 {#light-mode}

选择浅色外观下使用的主题调色板。位于「设置 > 主题 > 浅色模式（Settings > Themes > Light Mode）」。 <span hidden>colors, colours, appearance, theme, palette, day, bright, 颜色, 外观, 主题, 调色板, 日间, 明亮</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-light-mode-light-theme" data-entry="Light theme"></span>浅色主题 | 选择浅色模式下使用的自定义、默认或内置调色板。 <span hidden>In Settings &gt; Themes &gt; Light Mode.</span> <span hidden>day, bright, light colors, colour scheme, new light theme, edit light theme, customize light theme, duplicate light theme, fork light theme, delete light theme, theme customizer, ansi palette, ansi standard, ansi bright, terminal colors, preview, live preview, live update, pause preview, freeze, theme editor, 日间, 浅色, 配色方案, 新建主题, 编辑主题, 自定义主题, 复制主题, 删除主题, 主题编辑器, 实时预览</span> |
| <span id="setting-light-mode-use-extended-theme-palette" data-entry="Use extended theme palette"></span>使用扩展主题调色板 | 在浅色模式下使用主题定义的 16–255 号颜色；关闭时使用 xterm 标准调色板。 <span hidden>In Settings &gt; Themes &gt; Light Mode.</span> <span hidden>extended palette, extended colors, extended colours, xterm, xterm palette, standard palette, color cube, colour cube, grayscale ramp, greyscale ramp, generated palette, palette-generate, compatibility, on, off, 扩展调色板, 扩展颜色, 标准调色板, 灰度阶, 兼容性, 开, 关</span> |

### 深色模式 {#dark-mode}

选择深色外观下使用的主题调色板。位于「设置 > 主题 > 深色模式（Settings > Themes > Dark Mode）」。 <span hidden>colors, colours, appearance, theme, palette, night, dim, 颜色, 外观, 主题, 调色板, 夜间, 暗色</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-dark-mode-dark-theme" data-entry="Dark theme"></span>深色主题 | 选择深色模式下使用的自定义、默认或内置调色板。 <span hidden>In Settings &gt; Themes &gt; Dark Mode.</span> <span hidden>night, dim, dark colors, colour scheme, new dark theme, edit dark theme, customize dark theme, duplicate dark theme, fork dark theme, delete dark theme, theme customizer, ansi palette, ansi standard, ansi bright, terminal colors, preview, live preview, live update, pause preview, freeze, theme editor, 夜间, 深色, 配色方案, 新建主题, 编辑主题, 自定义主题, 复制主题, 删除主题, 主题编辑器, 实时预览</span> |
| <span id="setting-dark-mode-use-extended-theme-palette" data-entry="Use extended theme palette"></span>使用扩展主题调色板 | 在深色模式下使用主题定义的 16–255 号颜色；关闭时使用 xterm 标准调色板。 <span hidden>In Settings &gt; Themes &gt; Dark Mode.</span> <span hidden>extended palette, extended colors, extended colours, xterm, xterm palette, standard palette, color cube, colour cube, grayscale ramp, greyscale ramp, generated palette, palette-generate, compatibility, on, off, 扩展调色板, 扩展颜色, 标准调色板, 灰度阶, 兼容性, 开, 关</span> |

### 导入主题 {#import-theme}

将 Ghostty 或 iTerm 调色板导入为自定义主题。位于「设置 > 主题 > 导入主题（Settings > Themes > Import Theme）」。 <span hidden>import, file, ghostty, iterm, itermcolors, palette, load, colors, colours, appearance, background, light, dark, 导入, 文件, 调色板, 加载, 颜色, 外观, 背景, 浅色, 深色</span>

## 终端 {#terminal}

### 排版 {#typography}

预览并选择终端字体、样式、字号、字重和行高。位于「设置 > 终端 > 排版（Settings > Terminal > Typography）」。 <span hidden>text, typeface, readability, typography preview, font preview, 文本, 字体, 可读性, 排版预览, 字体预览</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-typography-terminal-font" data-entry="Terminal font"></span>终端字体 | 浏览等宽字体或所有已安装字体以选择终端字体。 <span hidden>In Settings &gt; Terminal &gt; Typography.</span> <span hidden>font, family, typeface, monospace, menlo, font picker, monospaced fonts, all fonts, 字体, 字体系列, 等宽字体, 字体选择器</span> |
| <span id="setting-typography-font-size" data-entry="Font size"></span>字号 | 以磅（pt）为单位调整终端文字大小。 <span hidden>In Settings &gt; Terminal &gt; Typography.</span> <span hidden>text size, larger, smaller, zoom, pt, 文字大小, 放大, 缩小, 缩放, 磅值</span> |
| <span id="setting-typography-font-style" data-entry="Font style"></span>字体样式 | 选择终端字体已安装的字面变体，例如 Light 或 Book。 <span hidden>In Settings &gt; Terminal &gt; Typography.</span> <span hidden>face, variant, italic, oblique, regular, light, medium, semibold, book, 字面, 变体, 斜体, 常规, 细体, 中黑</span> |
| <span id="setting-typography-font-weight" data-entry="Font weight"></span>字重 | 调整可变终端字体的笔画粗细。 <span hidden>In Settings &gt; Terminal &gt; Typography.</span> <span hidden>thickness, thin, light, medium, bold, heavy, variable font, wght, 粗细, 细体, 粗体, 可变字体</span> |
| <span id="setting-typography-line-height" data-entry="Line height"></span>行高 | 增加或减少终端行之间的间距。 <span hidden>In Settings &gt; Terminal &gt; Typography.</span> <span hidden>cell height, line spacing, leading, adjust-cell-height, ghostty, spacing, taller, compact, 单元格高度, 行距, 间距, 紧凑</span> |

### 高级字体设置 {#advanced-font-settings}

调整字符间距、连字、粗体和斜体及其字面、合成样式、字体平滑和回退字体。从「排版」下的「高级字体设置」打开。位于「设置 > 终端 > 高级字体设置（Settings > Terminal > Advanced Font Settings）」。 <span hidden>advanced font settings, advanced typography, advanced font options, advanced fonts, font rendering, text rendering, font options, 高级字体设置, 高级排版, 字体渲染, 文本渲染, 字体选项</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-advanced-font-settings-character-spacing" data-entry="Character spacing"></span>字符间距 | 按像素或百分比收紧或放宽终端字符间距。 <span hidden>In Settings &gt; Terminal &gt; Advanced Font Settings.</span> <span hidden>letter spacing, kerning, tracking, cell width, adjust-cell-width, ghostty, maple mono, tighter, wider, pixels, percentage, 字距, 单元格宽度, 更紧, 更宽, 像素, 百分比</span> |
| <span id="setting-advanced-font-settings-ligatures" data-entry="Ligatures"></span>连字 | 将 `-&gt;`、`!=` 等字符组合渲染为单个连字符号。 <span hidden>In Settings &gt; Terminal &gt; Advanced Font Settings.</span> <span hidden>font features, font-feature, calt, liga, arrows, operators, fira code, jetbrains mono, 字体特性, 连字, 箭头, 运算符</span> |
| <span id="setting-advanced-font-settings-render-bold-and-italic" data-entry="Render bold and italic"></span>渲染粗体和斜体 | 绘制粗体和斜体文本、仅绘制其中一种，或两者都不绘制。 <span hidden>In Settings &gt; Terminal &gt; Advanced Font Settings.</span> <span hidden>font-style-bold, font-style-italic, disable bold, no bold, never bold, disable italic, no italic, never italic, upright, bold face, italic face, font weight, regular, both, bold only, italic only, neither, bold, italic, ghostty, 禁用粗体, 禁用斜体, 粗体, 斜体, 正体</span> |
| <span id="setting-advanced-font-settings-bold-face" data-entry="Bold face"></span>粗体字面 | 选择用于绘制粗体文本的字体变体。 <span hidden>In Settings &gt; Terminal &gt; Advanced Font Settings.</span> <span hidden>bold style, bold font, bold weight, heavy, semibold, style name, automatic, missing bold, operator mono, ghostty, 粗体样式, 粗体字体, 字重, 自动</span> |
| <span id="setting-advanced-font-settings-italic-face" data-entry="Italic face"></span>斜体字面 | 选择用于绘制斜体文本的字体变体。 <span hidden>In Settings &gt; Terminal &gt; Advanced Font Settings.</span> <span hidden>italic style, italic font, oblique, cursive, style name, automatic, missing italic, ghostty, 斜体样式, 斜体字体, 倾斜, 自动</span> |
| <span id="setting-advanced-font-settings-bold-italic-face" data-entry="Bold italic face"></span>粗斜体字面 | 选择用于绘制粗斜体文本的字体变体。 <span hidden>In Settings &gt; Terminal &gt; Advanced Font Settings.</span> <span hidden>bold italic style, bold oblique, style name, automatic, missing bold italic, ghostty, 粗斜体样式, 自动</span> |
| <span id="setting-advanced-font-settings-force-bold-and-italic-styles" data-entry="Force bold and italic styles"></span>强制合成粗体和斜体 | 对不含原生样式的字体使用伪粗体和伪斜体渲染。仅在此类字体下显示。 <span hidden>In Settings &gt; Terminal &gt; Advanced Font Settings.</span> <span hidden>font-synthetic-style, synthetic style, synthesize, synthesized, pseudo bold, pseudo italic, fake bold, faux bold, fake italic, faux italic, oblique, slant, slanted, outline, emboldened, missing bold, missing italic, pixel font, bitmap font, monaco, ghostty, 合成样式, 伪粗体, 伪斜体, 加粗, 倾斜, 像素字体, 位图字体</span> |
| <span id="setting-advanced-font-settings-font-smoothing" data-entry="Font smoothing"></span>字体平滑 | 平滑渲染终端文本边缘。 <span hidden>In Settings &gt; Terminal &gt; Advanced Font Settings.</span> <span hidden>antialiasing, anti aliasing, text rendering, sharp, font-thicken, thicken, 抗锯齿, 文本渲染, 锐利, 字体加粗</span> |
| <span id="setting-advanced-font-settings-fallback-fonts" data-entry="Fallback fonts"></span>回退字体 | 按顺序选择用于显示主终端字体所缺失字符的回退字体。 <span hidden>In Settings &gt; Terminal &gt; Advanced Font Settings.</span> <span hidden>fallback, font fallback, font-family, missing glyphs, missing characters, symbols, icons, nerd font, cjk, chinese, japanese, korean, emoji, font order, ghostty, 回退字体, 缺失字形, 缺失字符, 符号, 图标, 中日韩, 中文, 表情符号, 字体顺序</span> |

### 颜色 {#colors}

控制终端文本颜色和可读性。位于「设置 > 终端 > 颜色（Settings > Terminal > Colors）」。 <span hidden>colour, color, text, readability, 颜色, 文本, 可读性</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-colors-use-display-p3-color-space" data-entry="Use Display P3 color space"></span>使用 Display P3 色彩空间 | 像 Ghostty 的 `window-colorspace` 一样，将主题和程序颜色按 Display P3 解析。 <span hidden>In Settings &gt; Terminal &gt; Colors.</span> <span hidden>p3, display p3, wide gamut, wide colour, color space, colour space, colorspace, window-colorspace, ghostty, srgb, saturated, vivid, on, off, 广色域, 色彩空间, 饱和, 鲜艳, 开, 关</span> |
| <span id="setting-colors-improve-text-contrast" data-entry="Improve text contrast"></span>提升文本对比度 | 根据背景调整低对比度文本；在使用主题调色板时也会生效。 <span hidden>In Settings &gt; Terminal &gt; Colors.</span> <span hidden>minimum contrast, automatic, legibility, accessibility, unreadable, faint, pale, yellow, ansi, truecolor, theme, on, off, 最小对比度, 自动, 清晰度, 无障碍, 过浅, 真彩色, 主题, 开, 关</span> |
| <span id="setting-colors-force-theme-palette-for-text" data-entry="Force theme palette for text"></span>文本强制使用主题调色板 | 将 RGB 和扩展文本颜色映射到最接近的主题颜色，然后再校正对比度。 <span hidden>In Settings &gt; Terminal &gt; Colors.</span> <span hidden>force theme colors, force theme colours, remap, match colors, palette, ansi, rgb, truecolor, 256 colors, extended colors, replace, consistent, on, off, 强制主题颜色, 重映射, 匹配颜色, 调色板, 真彩色, 256 色, 扩展颜色, 替换, 一致, 开, 关</span> |
| <span id="setting-colors-bold-text-uses-bright-colors" data-entry="Bold text uses bright colors"></span>粗体文本使用亮色 | 始终使用主题的 ANSI 亮色绘制粗体文本，或仅在浅色或深色主题下启用。 <span hidden>In Settings &gt; Terminal &gt; Colors.</span> <span hidden>use bright colors for bold text, bold, bright, bold is bright, bold-is-bright, bold-color, bold color, bold colour, bright colors, bright colours, ansi, emphasis, highlight, ghostty, iterm, light, dark, light themes, dark themes, appearance, always, off, 粗体亮色, 粗体, 亮色, 强调, 高亮, 浅色主题, 深色主题, 始终, 关闭</span> |

### 光标 {#cursor}

预览并调整终端光标的形状、闪烁、粗细、移动动画和着色器。位于「设置 > 终端 > 光标（Settings > Terminal > Cursor）」。 <span hidden>caret, insertion, indicator, cursor preview, 光标, 插入点, 指示器, 光标预览</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-cursor-blink-speed" data-entry="Blink speed"></span>闪烁速度 | 选择「关闭」、「慢」、「正常」、「快」，或选择「自定义」以编辑闪烁间隔。 <span hidden>In Settings &gt; Terminal &gt; Cursor.</span> <span hidden>flashing, steady, slow, fast, normal, off, custom, 闪烁, 常亮, 慢, 快, 正常, 关闭, 自定义</span> |
| <span id="setting-cursor-blink-interval" data-entry="Blink interval"></span>闪烁间隔 | 当「闪烁速度」设为「自定义」时，以毫秒为单位设置光标闪烁间隔。 <span hidden>In Settings &gt; Terminal &gt; Cursor.</span> <span hidden>speed, duration, frequency, ms, custom, 速度, 持续时间, 频率, 毫秒, 自定义</span> |
| <span id="setting-cursor-cursor-style" data-entry="Cursor style"></span>光标样式 | 选择块状（Block）、竖线（Bar）或下划线（Underline）光标。 <span hidden>In Settings &gt; Terminal &gt; Cursor.</span> <span hidden>shape, beam, caret, block, bar, underline, 形状, 块状, 竖线, 下划线</span> |
| <span id="setting-cursor-adjust-thickness" data-entry="Adjust thickness"></span>调整粗细 | 设置光标的线条粗细（0.5 到 3 像素）：控制竖线和下划线的宽度，以及块状光标的边框。 <span hidden>In Settings &gt; Terminal &gt; Cursor.</span> <span hidden>cursor thickness, width, weight, stroke, thick, thin, bold, pixels, px, slider, adjust-cursor-thickness, outline, border, hollow, inactive, unfocused, 光标粗细, 宽度, 描边, 粗, 细, 像素, 滑块, 轮廓, 边框, 空心, 非活动, 未聚焦</span> |
| <span id="setting-cursor-rounded-corners" data-entry="Rounded corners"></span>圆角 | 将光标的边角变为圆角，类似 macOS 文本光标。 <span hidden>In Settings &gt; Terminal &gt; Cursor.</span> <span hidden>round, rounded cursor, corner radius, capsule, pill, soft, insertion point, square, 圆角, 圆角光标, 圆角半径, 胶囊, 柔和, 插入点, 方角</span> |
| <span id="setting-cursor-smooth-movement" data-entry="Smooth movement"></span>平滑移动 | 让光标在单元格之间平滑滑动，而不是直接跳转。 <span hidden>In Settings &gt; Terminal &gt; Cursor.</span> <span hidden>animate, animation, glide, slide, smooth caret, motion, ease, cursor movement, jump, 动画, 滑动, 平滑光标, 动态效果, 缓动, 光标移动, 跳转</span> |
| <span id="setting-cursor-force-style" data-entry="Force style"></span>强制样式 | 忽略程序更改光标形状的请求。 <span hidden>In Settings &gt; Terminal &gt; Cursor.</span> <span hidden>override, application, ignore, shape, 覆盖, 应用, 忽略, 形状</span> |
| <span id="setting-cursor-cursor-shaders" data-entry="Cursor shaders"></span>光标着色器开关 | 在「光标着色器」菜单中选择某款着色器即可启用，或选择「关闭」禁用光标着色器。 <span hidden>In Settings &gt; Terminal &gt; Cursor.</span> <span hidden>cursor trail, cursor effect, cursor animation, smear, glow, ghostty shader, custom-shader, shadertoy, on, off, 光标拖尾, 光标特效, 光标动画, 残影, 辉光, 着色器, 开, 关</span> |
| <span id="setting-cursor-cursor-shader" data-entry="Cursor shader"></span>光标着色器 | 选择在终端光标后绘制的拖尾特效（如 Warp、Comet 或 Blaze），或选择「关闭」。 <span hidden>In Settings &gt; Terminal &gt; Cursor.</span> <span hidden>shader, trail style, effect, warp, sweep, comet, blaze, tapered, rainbow, gradient, frozen, off, none, 着色器, 拖尾样式, 特效, 彩虹, 渐变, 关闭, 无</span> |

### 键盘 {#keyboard}

显示按键序列提示，并选择修饰键在终端输入中的行为。位于「设置 > 终端 > 键盘（Settings > Terminal > Keyboard）」。 <span hidden>input, keys, shortcuts, modifier, 输入, 按键, 快捷键, 修饰键</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-keyboard-show-key-sequence-hints" data-entry="Show key sequence hints"></span>显示按键序列提示 | 在按下序列的第一个按键（例如类似 tmux 的前缀键）后，提示接下来可以按哪些键。 <span hidden>In Settings &gt; Terminal &gt; Keyboard.</span> <span hidden>which-key, which key, prefix, leader, chord, key sequence, popup, overlay, pill, 前缀键, 引导键, 组合键, 按键序列, 弹窗, 浮层</span> |
| <span id="setting-keyboard-option-key" data-entry="Option key"></span>Option 键 | 选择 Option 键是发送 Alt 还是输入特殊字符。 <span hidden>In Settings &gt; Terminal &gt; Keyboard.</span> <span hidden>option, alt, meta, esc, escape, emacs, readline, tmux, compose, accents, special characters, left, right, ∫, 特殊字符, 重音符号, 左, 右</span> |

### 滚动 {#scrolling}

选择触控板和妙控鼠标如何滚动终端历史记录。位于「设置 > 终端 > 滚动（Settings > Terminal > Scrolling）」。 <span hidden>scroll, scrollback, history, trackpad, touchpad, 滚动, 回滚, 历史记录, 触控板</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-scrolling-smooth-scrolling" data-entry="Smooth scrolling"></span>平滑滚动 | 按像素而不是按整行平滑滚动终端历史记录。 <span hidden>In Settings &gt; Terminal &gt; Scrolling.</span> <span hidden>smooth, pixel, precise, sub-line, fluid, momentum, inertia, trackpad, line by line, on, off, 平滑, 像素, 精准, 亚行, 惯性, 触控板, 逐行, 开, 关</span> |

### 大小调整 {#resizing}

选择终端文本如何跟随窗格大小变化。位于「设置 > 终端 > 大小调整（Settings > Terminal > Resizing）」。 <span hidden>resize, window size, pane size, 大小调整, 窗口大小, 窗格大小</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-resizing-smooth-terminal-resizing" data-entry="Smooth terminal resizing"></span>平滑终端大小调整 | 在窗格大小变化的当前帧立即重排终端文本，无需等待服务端响应。 <span hidden>In Settings &gt; Terminal &gt; Resizing.</span> <span hidden>smooth resize, resize, reflow, jitter, glitch, jump, flicker, live resize, resize preview, zoom, split, sidebar, window drag, drag, re-wrap, rewrap, on, off, 平滑缩放, 重排, 抖动, 闪烁, 实时缩放, 缩放预览, 分屏, 侧边栏, 拖动窗口, 重新换行, 开, 关</span> |

### 选择 {#selection}

预览选区颜色和圆角，并自定义复制行为及其动画效果。位于「设置 > 终端 > 选择（Settings > Terminal > Selection）」。 <span hidden>highlight, selected text, copy, colour, animation, selection preview, 高亮, 选中文本, 复制, 颜色, 动画, 选区预览</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-selection-copy-on-selection" data-entry="Copy on selection"></span>选中即复制 | 自动将选中的终端文本复制到剪贴板。 <span hidden>In Settings &gt; Terminal &gt; Selection.</span> <span hidden>automatic copy, clipboard, selection, mouse, on, off, 自动复制, 剪贴板, 选择, 鼠标, 开, 关</span> |
| <span id="setting-selection-play-animation-on-copy" data-entry="Play animation on copy"></span>复制时播放动画 | 在选区上扫过闪光效果以确认每次复制。 <span hidden>In Settings &gt; Terminal &gt; Selection.</span> <span hidden>shine, highlight, sheen, glint, pulse, effect, feedback, motion, animate, on, off, 闪光, 高亮, 光泽, 脉冲, 反馈, 动画, 开, 关</span> |
| <span id="setting-selection-selection-foreground" data-entry="Selection foreground"></span>选区前景色 | 选择选中文本的文字颜色。 <span hidden>In Settings &gt; Terminal &gt; Selection.</span> <span hidden>foreground, text color, colour, contrast, 前景色, 文字颜色, 对比度</span> |
| <span id="setting-selection-selection-background" data-entry="Selection background"></span>选区背景色 | 选择选中文本背后的填充颜色。 <span hidden>In Settings &gt; Terminal &gt; Selection.</span> <span hidden>background, highlight color, colour, fill, 背景色, 高亮颜色, 填充</span> |
| <span id="setting-selection-rounded-corners" data-entry="Rounded corners"></span>圆角 | 将终端文本选区的边角变为圆角。 <span hidden>In Settings &gt; Terminal &gt; Selection.</span> <span hidden>radius, rounding, square, 圆角半径, 圆角, 方角</span> |

### 权限 {#permissions}

控制终端程序是否可以读取剪贴板，或在其他应用中打开链接。位于「设置 > 终端 > 权限（Settings > Terminal > Permissions）」。 <span hidden>privacy, links, clipboard, hyperlink, url, osc 8, command click, cmd click, open link, security, safety, custom scheme, url scheme, 隐私, 链接, 剪贴板, 超链接, 打开链接, 安全, 自定义协议</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-permissions-clipboard-read-access" data-entry="Clipboard read access"></span>剪贴板读取权限 | 选择是否允许当前聚焦窗格中的程序读取剪贴板文本。 <span hidden>In Settings &gt; Terminal &gt; Permissions.</span> <span hidden>OSC 52, osc52, paste, Neovim, nvim, remote, permission, ask, allow, deny, 粘贴, 远程, 权限, 询问, 允许, 拒绝</span> |
| <span id="setting-permissions-links-that-open-apps" data-entry="Links that open apps"></span>打开应用的链接 | 对于会启动其他应用的链接（如 `ssh://`），选择先询问、始终打开或从不打开。 <span hidden>In Settings &gt; Terminal &gt; Permissions.</span> <span hidden>ask, ask first, ask before opening, always open, never open, confirm, confirmation, prompt, allow, block, vscode, ssh, custom scheme, launch app, open app, 询问, 始终打开, 从不打开, 确认, 提示, 允许, 阻止, 启动应用, 打开应用</span> |
| <span id="setting-permissions-trusted-links" data-entry="Trusted links"></span>受信任的链接 | 在使用「始终打开」添加条目后，查看并移除你已设为始终打开的链接。 <span hidden>In Settings &gt; Terminal &gt; Permissions.</span> <span hidden>always open, allowed links, allowlist, trusted apps, remembered, forget, remove, revoke, permissions, 始终打开, 允许的链接, 白名单, 受信任应用, 移除, 撤销, 权限</span> |

### 集成路径浏览器 {#integrated-path-browser}

选择「插入路径」在光标处输入路径时列出的内容。位于「设置 > 终端 > 集成路径浏览器（Settings > Terminal > Integrated Path Browser）」。 <span hidden>insert path, path browser, file picker, path picker, paths, files, folders, autocomplete, completion, 插入路径, 路径浏览器, 文件选择器, 路径选择器, 文件, 文件夹, 自动补全</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-integrated-path-browser-show-recently-used-paths" data-entry="Show recently used paths"></span>显示最近使用的路径 | 优先列出你最近选择过的路径，并在同一台主机的所有会话间共享。 <span hidden>In Settings &gt; Terminal &gt; Integrated Path Browser.</span> <span hidden>recents, recent files, history, recently used, mru, frequent, remember, on, off, 最近使用, 最近文件, 历史记录, 常用, 记住, 开, 关</span> |

### 标题 {#titles}

选择终端标签页和窗格标题栏的命名方式。位于「设置 > 终端 > 标题（Settings > Terminal > Titles）」。 <span hidden>tab, window, pane, name, label, 标签页, 窗口, 窗格, 名称, 标签</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-titles-prefer-generated-titles" data-entry="Prefer generated titles"></span>优先使用自动生成标题 | 显示正在运行的程序及其目录，而不是 Shell 设置的标题。 <span hidden>In Settings &gt; Terminal &gt; Titles.</span> <span hidden>shell title, generated title, program name, process name, directory, working directory, path, ignore shell titles, always use generated titles, automatic, on, off, shell 标题, 生成标题, 程序名称, 进程名称, 目录, 工作目录, 路径, 自动, 开, 关</span> |

### 新建会话 {#new-sessions}

设置新建会话的起始文件夹。位于「设置 > 终端 > 新建会话（Settings > Terminal > New Sessions）」。 <span hidden>new session, working directory, cwd, folder, directory, start in, default folder, default directory, 新建会话, 工作目录, 文件夹, 目录, 默认文件夹, 默认目录</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-new-sessions-default-folder" data-entry="Default folder"></span>默认文件夹 | 选择新建会话启动时所在的文件夹。 <span hidden>In Settings &gt; Terminal &gt; New Sessions.</span> <span hidden>path, directory, folder, default folder, default directory, projects, git, code, home, tilde, choose directory, working directory, cwd, 路径, 目录, 文件夹, 默认文件夹, 默认目录, 主目录, 工作目录</span> |

### Shell {#shell}

选择打开新本地终端时运行的命令。位于「设置 > 终端 > Shell（Settings > Terminal > Shell）」。 <span hidden>startup, session, command line, login, 启动, 会话, 命令行, 登录</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-shell-startup-command" data-entry="Startup command"></span>启动命令 | 设置可执行文件及其参数，或留空以使用默认登录 Shell。 <span hidden>In Settings &gt; Terminal &gt; Shell.</span> <span hidden>shell, zsh, bash, fish, executable, arguments, launch, startup, 可执行文件, 参数, 启动</span> |

## 远程主机 {#remote-hosts}

### 远程主机 {#remote-hosts-1}

添加、重新排序和管理远程 Rex 主机，查看连接状态、断开暂不使用的主机、回答 SSH 提示问题、重试失败的连接以及配置端口转发。位于「设置 > 远程主机 > 远程主机（Settings > Remote Hosts > Remote hosts）」。 <span hidden>remote, connections, machines, servers, add host, remove host, retry, disconnect host, connect host, pause host, stop connecting, turn off host, offline host, disable host, keep host, disconnected, host details, remote host status, remote host reconnect, connection warning, connection failure, host address, reorder hosts, host order, sort hosts, arrange hosts, move host up, move host down, drag hosts, ssh, ssh host, ssh passphrase, ssh password, host key, answer ssh question, waiting for an answer, needs your answer, finish setup, trust host, port forwarding, forward port, forwards, tunnel, ssh `-L`, localhost link, 远程, 连接, 机器, 服务端, 添加主机, 移除主机, 重试, 断开主机, 连接主机, 排序主机, ssh 口令, ssh 密码, 主机密钥, 信任主机, 端口转发, 隧道</span>

### 在其他设备上安装 Rex {#install-rex-on-other-devices}

获取适用于 iPhone 和 iPad 的 Rex，或在另一台机器上部署服务端。位于「设置 > 远程主机 > 在其他设备上安装 Rex（Settings > Remote Hosts > Install Rex on Other Devices）」。 <span hidden>install, download, devices, get rex, setup, set up, 安装, 下载, 设备, 配置</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-install-rex-on-other-devices-use-on-ios-and-ipados" data-entry="Use on iOS and iPadOS"></span>在 iOS 和 iPadOS 上使用 | 扫描二维码，从 App Store 获取适用于 iPhone 和 iPad 的 Rex。 <span hidden>In Settings &gt; Remote Hosts &gt; Install Rex on Other Devices.</span> <span hidden>iphone, ipad, app store, mobile, phone, tablet, ios app, qr code, 手机, 平板, iOS 应用, 二维码</span> |
| <span id="setting-install-rex-on-other-devices-set-up-a-new-server" data-entry="Set up a new server"></span>部署新服务端 | 打开适用于 macOS、Linux 和 Windows 的安装指南。 <span hidden>In Settings &gt; Remote Hosts &gt; Install Rex on Other Devices.</span> <span hidden>installation guide, linux, windows, macos, freebsd, documentation, docs, 安装指南, 文档</span> |

### SSH {#ssh}

选择 `ssh` 如何连接 `ssh://` 主机，包括用于获取密钥的 SSH 代理（如 Secretive 或 1Password）。位于「设置 > 远程主机 > SSH（Settings > Remote Hosts > SSH）」。 <span hidden>ssh agent, agent, SSH_AUTH_SOCK, auth sock, agent socket, IdentityAgent, identity agent, ssh keys, keys, publickey, permission denied, authentication failed, Secretive, 1Password, Bitwarden, yubikey-agent, YubiKey, gpg-agent, GnuPG, system agent, custom agent, ssh 代理, 代理套接字, ssh 密钥, 公钥, 权限拒绝, 认证失败, 系统代理, 自定义代理</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-ssh-ssh-agent" data-entry="SSH agent"></span>SSH 代理 | 指定 `ssh` 为 `ssh://` 主机查找密钥的位置：macOS 系统代理、此 Mac 上的其他代理或自定义套接字。 <span hidden>In Settings &gt; Remote Hosts &gt; SSH.</span> <span hidden>system, macOS agent, Secretive, 1Password, Bitwarden, yubikey-agent, gpg-agent, custom, 系统, macOS 代理, 自定义</span> |
| <span id="setting-ssh-ssh-agent-socket" data-entry="SSH agent socket"></span>SSH 代理套接字 | 自定义 SSH 代理的套接字路径。 <span hidden>In Settings &gt; Remote Hosts &gt; SSH.</span> <span hidden>socket path, SSH_AUTH_SOCK, custom agent, agent.sock, 套接字路径, 自定义代理</span> |
| <span id="setting-ssh-ssh-agent-status" data-entry="SSH agent status"></span>SSH 代理状态 | 显示所选代理是否正常响应，以及它当前持有的密钥数量。 <span hidden>In Settings &gt; Remote Hosts &gt; SSH.</span> <span hidden>check again, keys, ssh-add, not running, no keys, 重新检查, 密钥, 未运行, 无密钥</span> |

## 开发者 {#developer}

<div class="api-tags"><span class="api-tag developer"><a href="#setting-developer-developer-mode">开发者模式</a></span></div>

显示用于开发和调试的设置。位于「设置 > 开发者（Settings > Developer）」。 <span hidden>advanced, debug, tools, 高级, 调试, 工具</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-developer-developer-mode" data-entry="Developer Mode"></span>开发者模式 | 显示实验性功能、本地 API 和 Web 客户端源站设置。 <span hidden>In Settings &gt; Developer.</span> <span hidden>enable, advanced, development, debugging, 启用, 高级, 开发, 调试</span> |

### 实验性功能 {#experimental-features}

启用「开发者模式」后，可试用尚未完成的功能。位于「设置 > 开发者 > 实验性功能（Settings > Developer > Experimental Features）」。 <span hidden>experiment, beta, unfinished, labs, 实验, 测试版, 未完成, 实验室</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-experimental-features-terminal-anchoring" data-entry="Terminal anchoring"></span>终端锚定 | 将终端文本固定在每个窗格的顶部或底部。 <span hidden>In Settings &gt; Developer &gt; Experimental Features. Needs Developer Mode.</span> <span hidden>anchor, terminal alignment, grid gravity, leftover row, 锚定, 终端对齐, 网格对齐, 剩余行</span> |
| <span id="setting-experimental-features-new-quick-switcher" data-entry="New quick switcher"></span>新版快速切换器 | 在「前往任意处」中以单一列表显示所有会话、区块以及正在报告状态的进程。 <span hidden>In Settings &gt; Developer &gt; Experimental Features. Needs Developer Mode.</span> <span hidden>go to anything, go to session, view activity, switcher, command palette, cmd p, jump, navigate, panes, blocks, sessions, experiment, 前往任意处, 跳转会话, 查看活动, 切换器, 命令面板, 跳转, 导航, 窗格, 区块, 会话, 实验</span> |
| <span id="setting-experimental-features-advanced-appearance" data-entry="Advanced appearance"></span>高级外观 | 自定义窗口透明度、模糊效果和非活动外观。 <span hidden>In Settings &gt; Developer &gt; Experimental Features. Needs Developer Mode.</span> <span hidden>advanced appearance, advanced customization, window transparency, background blur, inactive appearance, experiment, 高级外观, 高级自定义, 窗口透明度, 背景模糊, 非活动外观, 实验</span> |
| <span id="setting-experimental-features-connect-through-this-server-s-tailscale" data-entry="Connect through this server’s Tailscale"></span>通过此服务端的 Tailscale 连接 | 无需安装 Tailscale 应用，直接通过此服务端访问你已保存的 tailnet 主机。 <span hidden>In Settings &gt; Developer &gt; Experimental Features. Needs Developer Mode.</span> <span hidden>tailscale, tailnet, outbound, connect out, remote host, magicdns, ts.net, experiment, 出站, 远程主机, 实验</span> |
| <span id="setting-experimental-features-rex-microphone" data-entry="Rex Microphone"></span>Rex 麦克风 | 将手机或其他 Rex 设备用作此 Mac 的麦克风和扬声器。 <span hidden>In Settings &gt; Developer &gt; Experimental Features. Needs Developer Mode.</span> <span hidden>microphone, mic, speaker, phone, voice, dictation, audio, driver, experiment, 麦克风, 扬声器, 手机, 语音, 听写, 音频, 驱动, 实验</span> |
| <span id="setting-experimental-features-use-superlogical-networking" data-entry="Use Superlogical Networking"></span>使用 Superlogical 网络 | 使用 Superlogical 的实验性 tailcat 网络来替代 Tailscale。 <span hidden>In Settings &gt; Developer &gt; Experimental Features. Needs Developer Mode.</span> <span hidden>superlogical networking, networking, tailcat, relay, experiment, 网络, 中继, 实验</span> |

### 本地 API {#local-api}

启用「开发者模式」后，检查本地服务端的 API 端点。位于「设置 > 开发者 > 本地 API（Settings > Developer > Local API）」。 <span hidden>local server, control api, development, connection, 本地服务端, 控制 API, 开发, 连接</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-local-api-local-api-url" data-entry="Local API URL"></span>本地 API URL | 在启用「开发者模式」后查看并复制本地服务端端点。 <span hidden>In Settings &gt; Developer &gt; Local API. Needs Developer Mode.</span> <span hidden>address, localhost, port, http, copy local endpoint, unix socket, socket path, 地址, 端口, 复制本地端点, Unix 套接字, 套接字路径</span> |

### Web 客户端源站 {#web-client-origins}

管理允许打开 Rex WebSocket 数据流的浏览器源站（Origins）。位于「设置 > 开发者 > Web 客户端源站（Settings > Developer > Web Client Origins）」。 <span hidden>browser, web, websocket, security, cors, 浏览器, 安全, 跨域</span>

| 设置 | 说明 |
| --- | --- |
| <span id="setting-web-client-origins-allowed-origins" data-entry="Allowed origins"></span>允许的源站 | 查看已获允许的源站，并移除不再需要的条目。 <span hidden>In Settings &gt; Developer &gt; Web Client Origins. Needs Developer Mode.</span> <span hidden>allowlist, delete, remove, permissions, 白名单, 删除, 移除, 权限</span> |
| <span id="setting-web-client-origins-origin-pattern" data-entry="Origin pattern"></span>源站匹配模式 | 输入浏览器源站或通配符子域名，在 Rex 服务端重启后生效。 <span hidden>In Settings &gt; Developer &gt; Web Client Origins. Needs Developer Mode.</span> <span hidden>add origin, allowed origin, wildcard, subdomain, domain, https, web client, 添加源站, 允许源站, 通配符, 子域名, 域名, Web 客户端</span> |
