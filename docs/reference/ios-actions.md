---
title: "iOS 动作列表"
canonical_url: https://www.superlogical.com/rex/docs/reference/ios-actions
---

# iOS 动作列表

本页列出 Rex for iOS 1.0.4 命令面板中的所有动作。你可以使用动作名称通过 `rex do` 执行。

接受参数的动作会在其对应行中列出参数说明。调用 `rex do` 时以 `key=value` 键值对形式传入。

<div class="reference-page actions" hidden></div>

## 窗口 {#window}

| 动作 | 名称 |
| --- | --- |
| <span id="action-client-window-new" data-entry="New Window"></span>新建窗口 | `client.window.new` <span hidden>create workspace window 新建 创建 工作区 窗口</span> |
| <span id="action-client-window-close" data-entry="Close Window"></span>关闭窗口 | `client.window.close` <span hidden>close workspace window 关闭 工作区 窗口</span> |
| <span id="action-client-close" data-entry="Close"></span>关闭 关闭当前聚焦的窗格；否则关闭选中的标签页；否则关闭窗口。 | `client.close` <span hidden>close pane tab window focused 关闭 窗格 标签页 窗口 聚焦</span> |

## 应用 {#app}

| 动作 | 名称 |
| --- | --- |
| <span id="action-client-settings" data-entry="Settings…"></span>设置… | `client.settings` <span hidden>preferences settings options configure 偏好设置 设置 选项 配置</span> |
| <span id="action-client-palette-toggle" data-entry="Command Palette…"></span>命令面板… | `client.palette.toggle` <span hidden>command palette search commands actions 命令面板 搜索 命令 动作</span> |
| <span id="action-client-version-copy" data-entry="Copy Version Info"></span>复制版本信息 将应用与服务端版本复制到剪贴板。 | `client.version.copy` <span hidden>version build number copy clipboard about app server release 版本 构建号 复制 剪贴板 关于 应用 服务端 发布</span> |
| <span id="action-client-debug-copy" data-entry="Copy Debug Info"></span>复制调试信息 将应用、系统、服务端与主机状态报告复制到剪贴板。 | `client.debug.copy` <span hidden>debug debugging info report copy clipboard diagnostics troubleshoot support bug commit build environment 调试 信息 报告 复制 剪贴板 诊断 排查 支持 错误 提交 构建 环境</span> |
| <span id="action-client-diagnostics" data-entry="Rex Diagnostics"></span>Rex 诊断 | `client.diagnostics` <span hidden>diagnostics logs debug troubleshoot server report 诊断 日志 调试 排查 服务端 报告</span> |
| <span id="action-client-agents-setup" data-entry="Install Rex for Agents"></span>安装 Rex 智能体支持 为 Claude Code、Codex 及其他智能体安装 Rex 技能和钩子。 | `client.agents.setup` <span hidden>`rex skill` install agent agents coding ai claude code codex cursor copilot gemini hook hooks setup 安装 智能体 代理 编程 钩子 设置</span> |
| <span id="action-client-url-open" data-entry="Open URL"></span>打开 URL 使用本机对应的默认应用（例如浏览器）打开 URL。`url` 为必填字符串，表示要打开的完整 URL（含协议头），例如 `https://example.com`。 | `client.url.open` <span hidden>open url link web browser page address http https launch default app 打开 链接 网址 浏览器 页面 地址 启动 默认应用</span> |

## 视图 {#view}

| 动作 | 名称 |
| --- | --- |
| <span id="action-client-sidebar-toggle" data-entry="Toggle Sidebar"></span>切换侧边栏 | `client.sidebar.toggle` <span hidden>sidebar collapse expand fold hide show tabs 侧边栏 折叠 展开 收起 隐藏 显示 标签页</span> |
| <span id="action-client-sidebar-activity-toggle" data-entry="Toggle Activity"></span>切换活动视图 | `client.sidebar.activity.toggle` <span hidden>activity mode view filter working waiting attention programs status sidebar tabs 活动 模式 视图 筛选 工作中 等待 注意 程序 状态 侧边栏 标签页</span> |
| <span id="action-client-config-copy-path" data-entry="Copy Config File Path"></span>复制配置文件路径 | `client.config.copy_path` <span hidden>config configuration file path copy clipboard init.lua lua keybindings shortcuts settings location where 配置 文件 路径 复制 剪贴板 快捷键 设置 位置</span> |
| <span id="action-client-font-increase" data-entry="Increase Font Size"></span>增大字号 | `client.font.increase` <span hidden>terminal font size larger bigger increase zoom text typography 终端 字体 字号 变大 增大 放大 文本 排版</span> |
| <span id="action-client-font-decrease" data-entry="Decrease Font Size"></span>减小字号 | `client.font.decrease` <span hidden>terminal font size smaller decrease zoom text typography 终端 字体 字号 变小 减小 缩小 文本 排版</span> |
| <span id="action-client-font-reset" data-entry="Reset Font Size"></span>重置字号 | `client.font.reset` <span hidden>terminal font size reset default original text typography 终端 字体 字号 重置 默认 原始 文本 排版</span> |
| <span id="action-client-theme-change" data-entry="Change Theme…"></span>更改主题… `name` 为字符串，用于模糊匹配主题名称或 ID；省略则打开主题选择器。 | `client.theme.change` <span hidden>theme colour color scheme palette appearance 主题 颜色 配色 调色板 外观</span> |
| <span id="action-client-appearance-switch-mode" data-entry="Switch Appearance Mode"></span>切换外观模式 `mode` 为必填项，取值之一为 `light`、`dark` 或 `toggle`。使用浅色或深色外观，或切换当前显示的外观。 | `client.appearance.switch_mode` <span hidden>appearance mode light dark toggle color scheme 外观 模式 浅色 深色 切换 配色</span> |
| <span id="action-client-sidebar-filter-focus" data-entry="Focus Tab Filter"></span>聚焦标签页筛选器 | `client.sidebar.filter.focus` <span hidden>filter search find type query focus keyboard sidebar activity tabs sessions hosts 筛选 搜索 查找 输入 查询 聚焦 键盘 侧边栏 活动 标签页 会话 主机</span> |
| <span id="action-client-keyboard-show" data-entry="Show Keyboard"></span>显示键盘 | `client.keyboard.show` <span hidden>keyboard show open type input 键盘 显示 打开 输入</span> |
| <span id="action-client-keyboard-hide" data-entry="Hide Keyboard"></span>隐藏键盘 | `client.keyboard.hide` <span hidden>keyboard hide close dismiss 键盘 隐藏 关闭 收起</span> |

## 会话 {#session}

| 动作 | 名称 |
| --- | --- |
| <span id="action-session-new" data-entry="New Session"></span>新建会话 | `session.new` <span hidden>create session add 创建 新建 会话 添加</span> |
| <span id="action-session-select" data-entry="Go to Session"></span>前往会话 `session_id` 为必填字符串，表示会话所属服务端分配的标识符。`window_id` 为字符串，指定该会话中要显示的窗口；省略则按默认方式打开会话。 | `session.select` <span hidden>session select show jump go identifier id 会话 选择 显示 跳转 前往 标识符</span> |
| <span id="action-session-next" data-entry="Next Session"></span>下一个会话 | `session.next` <span hidden>cycle session forward 切换 循环 会话 下一个 向后</span> |
| <span id="action-session-previous" data-entry="Previous Session"></span>上一个会话 | `session.previous` <span hidden>cycle session back 切换 循环 会话 上一个 向前</span> |
| <span id="action-session-rename" data-entry="Rename Session"></span>重命名会话 | `session.rename` <span hidden>rename session name title 重命名 会话 名称 标题</span> |
| <span id="action-session-close" data-entry="Close Session"></span>关闭会话 | `session.close` <span hidden>close kill destroy delete session 关闭 结束 销毁 删除 会话</span> |
| <span id="action-session-undo-close" data-entry="Undo Close"></span>撤销关闭 重新打开最近关闭的窗格；重复执行可继续打开之前关闭的窗格。 | `session.undo_close` <span hidden>undo close reopen restore closed pane split tab last 撤销 关闭 重开 恢复 窗格 分屏 标签页 上一个</span> |
| <span id="action-session-refresh" data-entry="Refresh Sessions"></span>刷新会话 | `session.refresh` <span hidden>reload sync sessions 刷新 重载 同步 会话</span> |
| <span id="action-session-switch" data-entry="Change Session…"></span>切换会话… | `session.switch` <span hidden>session switch jump go 会话 切换 跳转 前往</span> |

## 主机 {#host}

| 动作 | 名称 |
| --- | --- |
| <span id="action-client-host-add" data-entry="Add Remote Host…"></span>添加远程主机… | `client.host.add` <span hidden>host remote add server machine url http https connect 主机 远程 添加 服务端 机器 网址 连接</span> |
| <span id="action-client-host-remove" data-entry="Remove Host…"></span>移除主机… | `client.host.remove` <span hidden>remove forget delete disconnect host remote server machine 移除 忘记 删除 断开 主机 远程 服务端 机器</span> |
| <span id="action-client-host-forward-port" data-entry="Forward Port…"></span>转发端口… | `client.host.forward_port` <span hidden>port forward forwarding tunnel localhost open browser ssh `-L` local remote host 端口 转发 隧道 本地 浏览器 远程 主机</span> |
| <span id="action-client-host-close-port-forward" data-entry="Close Port Forward…"></span>关闭端口转发… | `client.host.close_port_forward` <span hidden>port forward forwarding tunnel close stop disable remove end kill cancel unforward 端口 转发 隧道 关闭 停止 禁用 移除 结束 取消</span> |

## 标签页 {#tab}

| 动作 | 名称 |
| --- | --- |
| <span id="action-client-tab-new" data-entry="New Tab"></span>新建标签页 | `client.tab.new` <span hidden>create tab window add 创建 新建 标签页 窗口 添加</span> |
| <span id="action-client-tab-previous" data-entry="Show Previous Tab"></span>显示上一个标签页 | `client.tab.previous` <span hidden>cycle tab window back 切换 循环 标签页 窗口 上一个 向前</span> |
| <span id="action-client-tab-next" data-entry="Show Next Tab"></span>显示下一个标签页 | `client.tab.next` <span hidden>cycle tab window forward 切换 循环 标签页 窗口 下一个 向后</span> |
| <span id="action-client-tab-goto" data-entry="Go to Tab"></span>前往标签页 `index` 为必填整数，表示要显示的标签页。编号从 1 开始，`-1` 表示最后一个标签页。 | `client.tab.goto` <span hidden>tab window select number index jump go 标签页 窗口 选择 编号 索引 跳转 前往</span> |
| <span id="action-client-tab-move-backward" data-entry="Move Tab Backward"></span>向前移动标签页 | `client.tab.move.backward` <span hidden>move tab window reorder left up earlier 移动 标签页 窗口 重排 向左 向上 向前</span> |
| <span id="action-client-tab-move-forward" data-entry="Move Tab Forward"></span>向后移动标签页 | `client.tab.move.forward` <span hidden>move tab window reorder right down later 移动 标签页 窗口 重排 向右 向下 向后</span> |
| <span id="action-client-tab-rename" data-entry="Rename Tab"></span>重命名标签页 | `client.tab.rename` <span hidden>rename tab window name title 重命名 标签页 窗口 名称 标题</span> |
| <span id="action-client-tab-close" data-entry="Close Tab"></span>关闭标签页 | `client.tab.close` <span hidden>close tab window 关闭 标签页 窗口</span> |
| <span id="action-client-tab-close-others" data-entry="Close Other Tabs"></span>关闭其他标签页 | `client.tab.close_others` <span hidden>close other tabs windows kill only keep 关闭 其他 标签页 窗口 仅保留</span> |
| <span id="action-client-tab-move" data-entry="Move Tab"></span>移动标签页 `direction` 为必填项，取值之一为 `backward` 或 `forward`。 | `client.tab.move` <span hidden>move tab window reorder 移动 标签页 窗口 重排 排序</span> |
| <span id="action-client-tab-move-to-new-window" data-entry="Move Tab to New Window"></span>将标签页移至新窗口 | `client.tab.move_to_new_window` <span hidden>move tab new window tear off detach separate pop out own 移动 标签页 新窗口 拖出 分离 独立 弹出</span> |

## 窗格 {#pane}

| 动作 | 名称 |
| --- | --- |
| <span id="action-pane-split-left" data-entry="Split Pane Left"></span>向左拆分窗格 | `pane.split.left` <span hidden>pane split terminal divide new left 窗格 分屏 拆分 终端 向左 新建</span> |
| <span id="action-pane-split-right" data-entry="Split Pane Right"></span>向右拆分窗格 | `pane.split.right` <span hidden>pane split terminal divide new right 窗格 分屏 拆分 终端 向右 新建</span> |
| <span id="action-pane-split-up" data-entry="Split Pane Up"></span>向上拆分窗格 | `pane.split.up` <span hidden>pane split terminal divide new above up 窗格 分屏 拆分 终端 向上 上方 新建</span> |
| <span id="action-pane-split-down" data-entry="Split Pane Down"></span>向下拆分窗格 | `pane.split.down` <span hidden>pane split terminal divide new below down 窗格 分屏 拆分 终端 向下 下方 新建</span> |
| <span id="action-pane-focus-previous" data-entry="Focus Previous Pane"></span>聚焦上一个窗格 | `pane.focus_previous` <span hidden>pane focus previous back 窗格 聚焦 上一个 向前</span> |
| <span id="action-pane-focus-next" data-entry="Focus Next Pane"></span>聚焦下一个窗格 | `pane.focus_next` <span hidden>pane focus next forward 窗格 聚焦 下一个 向后</span> |
| <span id="action-pane-focus-left" data-entry="Focus Pane Left"></span>聚焦左侧窗格 | `pane.focus.left` <span hidden>pane focus navigate left 窗格 聚焦 导航 向左</span> |
| <span id="action-pane-focus-right" data-entry="Focus Pane Right"></span>聚焦右侧窗格 | `pane.focus.right` <span hidden>pane focus navigate right 窗格 聚焦 导航 向右</span> |
| <span id="action-pane-focus-up" data-entry="Focus Pane Up"></span>聚焦上方窗格 | `pane.focus.up` <span hidden>pane focus navigate up above 窗格 聚焦 导航 向上 上方</span> |
| <span id="action-pane-focus-down" data-entry="Focus Pane Down"></span>聚焦下方窗格 | `pane.focus.down` <span hidden>pane focus navigate down below 窗格 聚焦 导航 向下 下方</span> |
| <span id="action-pane-move-left" data-entry="Move Pane Left"></span>向左移动窗格 | `pane.move.left` <span hidden>pane move swap rearrange left 窗格 移动 交换 重排 向左</span> |
| <span id="action-pane-move-right" data-entry="Move Pane Right"></span>向右移动窗格 | `pane.move.right` <span hidden>pane move swap rearrange right 窗格 移动 交换 重排 向右</span> |
| <span id="action-pane-move-up" data-entry="Move Pane Up"></span>向上移动窗格 | `pane.move.up` <span hidden>pane move swap rearrange up above 窗格 移动 交换 重排 向上 上方</span> |
| <span id="action-pane-move-down" data-entry="Move Pane Down"></span>向下移动窗格 | `pane.move.down` <span hidden>pane move swap rearrange down below 窗格 移动 交换 重排 向下 下方</span> |
| <span id="action-pane-zoom" data-entry="Zoom Pane"></span>缩放窗格 | `pane.zoom` <span hidden>pane zoom maximize restore terminal 窗格 缩放 最大化 恢复 终端</span> |
| <span id="action-pane-move-to-new-tab" data-entry="Move Pane to New Tab"></span>将窗格移至新标签页 | `pane.move_to_new_tab` <span hidden>pane block move new window tab detach split 窗格 区块 移动 新窗口 标签页 分离 拆分</span> |
| <span id="action-pane-close" data-entry="Close Pane"></span>关闭窗格 | `pane.close` <span hidden>pane close remove terminal 窗格 关闭 移除 终端</span> |
| <span id="action-pane-split" data-entry="Split Pane"></span>拆分窗格 `direction` 为必填项，取值之一为 `right`、`down`、`left`、`up` 或 `auto`。 | `pane.split` <span hidden>pane split terminal divide new 窗格 分屏 拆分 终端 新建</span> |
| <span id="action-pane-split-auto" data-entry="Split Pane Best Fit"></span>自动最佳拆分窗格 | `pane.split.auto` <span hidden>pane split terminal divide new automatic best fit 窗格 分屏 拆分 终端 自动 最佳 新建</span> |
| <span id="action-pane-close-others" data-entry="Close Other Panes"></span>关闭其他窗格 | `pane.close_others` <span hidden>close other panes kill only keep focused 关闭 其他 窗格 仅保留 聚焦</span> |
| <span id="action-pane-move-to-tab" data-entry="Move Pane to Tab…"></span>将窗格移至标签页… | `pane.move_to_tab` <span hidden>pane block move tab window send other existing join 窗格 区块 移动 标签页 窗口 发送 已有 合并</span> |
| <span id="action-pane-go-to-directory" data-entry="Go to Directory…"></span>前往目录… | `pane.go_to_directory` <span hidden>go to directory folder path cd new tab open navigate 前往 目录 文件夹 路径 新标签页 打开 导航</span> |
| <span id="action-pane-insert-path" data-entry="Insert Path…"></span>插入路径… | `pane.insert_path` <span hidden>insert path file folder directory cursor type paste complete browse 插入 路径 文件 文件夹 目录 光标 输入 粘贴 补全 浏览</span> |
| <span id="action-pane-copy-id" data-entry="Copy Block ID"></span>复制区块 ID 将当前聚焦区块的 ID 复制到剪贴板。 | `pane.copy_id` <span hidden>pane block id identifier copy clipboard target agent capture 窗格 区块 标识符 复制 剪贴板 目标 智能体 捕获</span> |
| <span id="action-pane-rename" data-entry="Rename Pane"></span>重命名窗格 | `pane.rename` <span hidden>rename pane block name title label 重命名 窗格 区块 名称 标题 标签</span> |
| <span id="action-pane-balance" data-entry="Balance Splits"></span>均分窗格 | `pane.balance` <span hidden>pane split balance equalize equalise evenly distribute resize layout 窗格 分屏 均分 平衡 等分 调整大小 布局</span> |
| <span id="action-pane-resize" data-entry="Resize Pane"></span>调整窗格大小 `direction` 为必填项，取值之一为 `left`、`right`、`up` 或 `down`。`amount` 为大于 0 的数字，表示分隔线移动的距离（占所在分屏的百分比），默认为 `5`。 | `pane.resize` <span hidden>pane resize grow shrink divider wider narrower taller shorter 窗格 调整大小 放大 缩小 分隔线 加宽 变窄 变高 变矮</span> |
| <span id="action-pane-float" data-entry="Float Pane"></span>浮动窗格 | `pane.float` <span hidden>pane float floating window dock undock detach overlay pop out tile 窗格 浮动 悬浮窗口 停靠 取消停靠 分离 覆盖 弹出 平铺</span> |
| <span id="action-pane-new-floating" data-entry="New Floating Pane"></span>新建浮动窗格 | `pane.new_floating` <span hidden>pane new create open float floating window terminal overlay popup scratchpad 窗格 新建 创建 打开 浮动 悬浮窗口 终端 覆盖 弹窗 便签</span> |
| <span id="action-pane-minimize-floating" data-entry="Minimize Floating Window"></span>最小化浮动窗口 | `pane.minimize_floating` <span hidden>pane floating window hide show toggle minimize minimise restore taskbar capsule stash scratchpad 窗格 浮动窗口 隐藏 显示 切换 最小化 恢复 任务栏 胶囊 暂存</span> |
| <span id="action-pane-minimize-all-floating" data-entry="Minimize All Floating Windows"></span>最小化全部浮动窗口 | `pane.minimize_all_floating` <span hidden>pane floating windows all hide show toggle minimize minimise restore taskbar capsule stash scratchpad 窗格 浮动窗口 全部 隐藏 显示 切换 最小化 恢复 任务栏 胶囊 暂存</span> |
| <span id="action-pane-paste" data-entry="Paste into Pane"></span>粘贴到窗格 将剪贴板内容粘贴到当前聚焦的终端。 | `pane.paste` <span hidden>paste clipboard insert text terminal 粘贴 剪贴板 插入 文本 终端</span> |
| <span id="action-pane-copy" data-entry="Copy from Pane"></span>从窗格复制 将当前聚焦终端的选中内容复制到剪贴板。 | `pane.copy` <span hidden>copy selection clipboard text terminal 复制 选区 剪贴板 文本 终端</span> |
| <span id="action-pane-select-all" data-entry="Select All in Pane"></span>全选窗格内容 选中当前聚焦终端的全部内容（含回滚历史）。 | `pane.select_all` <span hidden>select all selection text terminal scrollback 全选 选区 文本 终端 回滚</span> |
| <span id="action-pane-send-key" data-entry="Send Key"></span>发送按键 向当前聚焦的终端发送一个按键，如同直接按下。`key` 为必填字符串，格式与快捷键绑定一致，例如 `"ctrl+u"`。 | `pane.send_key` <span hidden>send key terminal press chord binding 发送 按键 终端 组合键 绑定</span> |
| <span id="action-client-prompt-previous" data-entry="Jump to Previous Prompt"></span>跳转到上一个提示符 | `client.prompt.previous` <span hidden>jump scroll previous prompt command mark shell integration up back history 跳转 滚动 上一个 提示符 命令标记 集成 向上 历史</span> |
| <span id="action-client-prompt-next" data-entry="Jump to Next Prompt"></span>跳转到下一个提示符 | `client.prompt.next` <span hidden>jump scroll next prompt command mark shell integration down forward 跳转 滚动 下一个 提示符 命令标记 集成 向下</span> |
| <span id="action-client-scroll-page-up" data-entry="Scroll Page Up"></span>向上翻页 | `client.scroll.page_up` <span hidden>scroll page up back scrollback history 滚动 翻页 向上 回滚 历史</span> |
| <span id="action-client-scroll-page-down" data-entry="Scroll Page Down"></span>向下翻页 | `client.scroll.page_down` <span hidden>scroll page down forward scrollback history 滚动 翻页 向下 回滚 历史</span> |
| <span id="action-client-scroll-lines" data-entry="Scroll by Lines"></span>按行滚动 将聚焦窗格向上或向下滚动指定行数。`count` 为必填整数，表示滚动的行数；负数表示向回滚历史上方滚动。 | `client.scroll.lines` <span hidden>scroll lines rows line by line up down back forward scrollback history 滚动 行 逐行 向上 向下 回滚 历史</span> |
| <span id="action-client-scroll-pages" data-entry="Scroll by Pages"></span>按页滚动 将聚焦窗格向上或向下滚动指定页数（如半页）。`count` 为必填数字，`0.5` 表示半页；负数表示向回滚历史上方滚动。 | `client.scroll.pages` <span hidden>scroll pages half page fraction up down back forward scrollback history 滚动 页 半页 向上 向下 回滚 历史</span> |
| <span id="action-client-scroll-top" data-entry="Scroll to Top"></span>滚动到顶部 将聚焦窗格滚动到回滚历史的开头。 | `client.scroll.top` <span hidden>scroll top start beginning oldest first scrollback history home 滚动 顶部 开头 最早 回滚 历史</span> |
| <span id="action-client-scroll-bottom" data-entry="Scroll to Bottom"></span>滚动到底部 将聚焦窗格滚动回最新输出。 | `client.scroll.bottom` <span hidden>scroll bottom end latest newest live output follow scrollback history 滚动 底部 末尾 最新 输出 跟随 回滚 历史</span> |
| <span id="action-client-composer-open" data-entry="Compose Input…"></span>撰写输入… | `client.composer.open` <span hidden>compose composer message input prompt attach image photo file upload claude codex 撰写 编辑器 消息 输入 提示 附加 图片 照片 文件 上传</span> |
| <span id="action-pane-insert-photo" data-entry="Insert Photo…"></span>插入照片… 将图库中的照片发送到终端并输入其路径。 | `pane.insert_photo` <span hidden>insert photo image picture library screenshot upload attach send path 插入 照片 图片 图库 截图 上传 附加 发送 路径</span> |
| <span id="action-pane-insert-file" data-entry="Insert File…"></span>插入文件… 将此设备上的文件发送到终端并输入其路径。 | `pane.insert_file` <span hidden>insert file document files finder upload attach send path 插入 文件 文档 访达 上传 附加 发送 路径</span> |
| <span id="action-pane-go-to" data-entry="Go to Anything…"></span>快速跳转… | `pane.go_to` <span hidden>go to anything pane block tab session agent jump switch navigate find search tree overview 跳转 窗格 区块 标签页 会话 智能体 切换 导航 查找 搜索 树 概览</span> |
| <span id="action-pane-view-activity" data-entry="View Activity…"></span>查看活动… | `pane.view_activity` <span hidden>view activity active working blocked failed done agents programs status priority 查看 活动 活跃 工作中 阻塞 失败 完成 智能体 程序 状态 优先级</span> |

## 设置 {#settings}

| 动作 | 名称 |
| --- | --- |
| <span id="action-client-setting-interface-appearance-scheme" data-entry="Color Scheme"></span>配色方案 跟随系统外观，或始终使用浅色或深色配色。`value` 为 `auto`、`light` 或 `dark` 之一，表示要选择的选项；省略则切换到下一个选项。 | `client.setting.interface.appearance.scheme` <span hidden>appearance light dark auto automatic system night mode colour setting preference 外观 浅色 深色 自动 系统 夜间模式 颜色 设置 偏好</span> |
| <span id="action-client-setting-interface-appearance-tint" data-entry="Tint with Theme"></span>随主题着色 将所选主题的颜色应用到界面表面。`value` 为布尔值，`true` 开启，`false` 关闭；省略则切换状态。 | `client.setting.interface.appearance.tint` <span hidden>tint theme colors colours palette themed blend use theme interface surfaces setting preference 着色 主题 颜色 调色板 混合 界面 表面 设置 偏好</span> |
| <span id="action-client-setting-interface-tab-closing-last-tab" data-entry="Closing Last Tab"></span>关闭最后一个标签页 选择关闭会话的最后一个标签页时是关闭会话，还是保留无标签页的空会话。`value` 为 `close_session` 或 `keep_session` 之一，表示要选择的选项；省略则切换到下一个选项。 | `client.setting.interface.tab_closing.last_tab` <span hidden>closing last tab when the last tab closes final tab empty session keep session open close destroy end session exit setting preference 关闭 最后一个 标签页 空会话 保留会话 销毁 结束 退出 设置 偏好</span> |
| <span id="action-client-setting-interface-active-panes-active-border" data-entry="Highlight Active Pane Edges"></span>高亮活动窗格边缘 高亮当前聚焦窗格的边缘。`value` 为布尔值，`true` 开启，`false` 关闭；省略则切换状态。 | `client.setting.interface.active_panes.active_border` <span hidden>border outline focus ring active focused pane highlight edge indicator setting preference 边框 轮廓 焦点环 活动 聚焦 窗格 高亮 边缘 指示器 设置 偏好</span> |
| <span id="action-client-setting-interface-active-panes-active-border-color" data-entry="Active Pane Highlight Color"></span>活动窗格高亮颜色 选择活动窗格高亮的颜色。`value` 为 `accent`、`red`、`blue`、`green`、`yellow`、`cyan`、`magenta` 或 `text` 之一，表示要选择的选项；省略则切换到下一个选项。 | `client.setting.interface.active_panes.active_border_color` <span hidden>accent theme terminal text foreground border color focus ring swatch palette red blue green yellow cyan magenta setting preference 强调色 主题 终端 文本 前景 边框 颜色 焦点环 色板 红 蓝 绿 黄 青 洋红 设置 偏好</span> |
| <span id="action-client-setting-interface-active-panes-active-border-opacity" data-entry="Active Pane Highlight Opacity"></span>活动窗格高亮不透明度 设置活动窗格高亮的绘制强度。`decrease` 为整数，表示按“设置”控件的步长减小多少步。`increase` 为整数，表示按“设置”控件的步长增大多少步。`reset` 为布尔值，设为 `true` 时恢复该设置的默认值。`value` 为数字，表示要设置的数值；超出设置范围的数值会钳制到最近的边界。以上参数至少需提供一个。 | `client.setting.interface.active_panes.active_border_opacity` <span hidden>opacity transparency alpha faint subtle strength border focus ring highlight setting preference 不透明度 透明度 强度 边框 焦点环 高亮 设置 偏好</span> |
| <span id="action-client-setting-interface-active-panes-active-border-animation" data-entry="Animate Active Pane Highlight"></span>活动窗格高亮动画 将高亮淡入或移动到新聚焦的窗格，或立即切换。`value` 为 `fade`、`move` 或 `off` 之一，表示要选择的选项；省略则切换到下一个选项。 | `client.setting.interface.active_panes.active_border_animation` <span hidden>fade move crossfade glide slide animation transition border focus instant off setting preference 淡入 移动 渐变 滑动 动画 过渡 边框 焦点 立即 关闭 设置 偏好</span> |
| <span id="action-client-setting-interface-splits-focus-autobalance" data-entry="Autobalance Splits"></span>自动均分窗格 打开或关闭窗格时自动将标签页内的窗格均匀调整大小。`value` 为布尔值，`true` 开启，`false` 关闭；省略则切换状态。 | `client.setting.interface.splits_focus.autobalance` <span hidden>balance panes equalize even equal size new close split resize divider setting preference 平衡 均分 等分 窗格 新建 关闭 分屏 调整大小 分隔线 设置 偏好</span> |
| <span id="action-client-setting-interface-animation-style" data-entry="Animation Style"></span>动画风格 选择窗格移动、打开和关闭时的动画效果。`value` 为 `snappy`、`natural` 或 `off` 之一，表示要选择的选项；省略则切换到下一个选项。 | `client.setting.interface.animation.style` <span hidden>snappy natural off spring bounce motion disable animations instant speed pane split sidebar setting preference 利落 自然 关闭 弹簧 弹性 动效 禁用动画 立即 速度 窗格 分屏 侧边栏 设置 偏好</span> |
| <span id="action-client-setting-themes-light-palette" data-entry="Light Theme"></span>浅色主题 选择浅色外观下使用的主题。`value` 为必填字符串，表示要设置的文本。 | `client.setting.themes.light.palette` <span hidden>light mode theme day bright colors colour scheme palette setting preference 浅色 模式 主题 日间 明亮 颜色 配色 调色板 设置 偏好</span> |
| <span id="action-client-setting-themes-dark-palette" data-entry="Dark Theme"></span>深色主题 选择深色外观下使用的主题。`value` 为必填字符串，表示要设置的文本。 | `client.setting.themes.dark.palette` <span hidden>dark mode theme night dim colors colour scheme palette setting preference 深色 模式 主题 夜间 暗色 颜色 配色 调色板 设置 偏好</span> |
| <span id="action-client-setting-terminal-typography-font" data-entry="Terminal Font"></span>终端字体 选择终端使用的字体族。`value` 为必填字符串，表示要设置的文本。 | `client.setting.terminal.typography.font` <span hidden>font family typeface monospace menlo typography setting preference 字体 字体族 等宽 排版 设置 偏好</span> |
| <span id="action-client-setting-terminal-typography-size" data-entry="Terminal Font Size"></span>终端字号 设置终端文本的默认初始字号。`decrease` 为整数，表示按“设置”控件的步长减小多少步。`increase` 为整数，表示按“设置”控件的步长增大多少步。`reset` 为布尔值，设为 `true` 时恢复该设置的默认值。`value` 为数字，表示要设置的数值；超出设置范围的数值会钳制到最近的边界。以上参数至少需提供一个。 | `client.setting.terminal.typography.size` <span hidden>font size text size larger smaller points pt typography default setting preference 字号 字体 大小 文本 更大 更小 点 排版 默认 设置 偏好</span> |
| <span id="action-client-setting-terminal-typography-line-height" data-entry="Line Height"></span>行高 增加或减少终端行与行之间的间距。`decrease` 为整数，表示按“设置”控件的步长减小多少步。`increase` 为整数，表示按“设置”控件的步长增大多少步。`reset` 为布尔值，设为 `true` 时恢复该设置的默认值。`value` 为数字，表示要设置的数值；超出设置范围的数值会钳制到最近的边界。以上参数至少需提供一个。 | `client.setting.terminal.typography.line_height` <span hidden>line height cell height spacing leading adjust-cell-height taller compact setting preference 行高 单元格高度 间距 行距 紧凑 宽松 设置 偏好</span> |
| <span id="action-client-setting-terminal-colors-contrast" data-entry="Improve Text Contrast"></span>增强文本对比度 根据背景自动调整低对比度文本。`value` 为布尔值，`true` 开启，`false` 关闭；省略则切换状态。 | `client.setting.terminal.colors.contrast` <span hidden>minimum contrast legibility accessibility unreadable faint pale ansi truecolor setting preference 最小对比度 可读性 无障碍 淡色 真彩色 设置 偏好</span> |
| <span id="action-client-setting-terminal-colors-palette" data-entry="Force Theme Palette for Text"></span>强制对文本使用主题调色板 将 RGB 和扩展文本颜色映射到最近的主题颜色。`value` 为布尔值，`true` 开启，`false` 关闭；省略则切换状态。 | `client.setting.terminal.colors.palette` <span hidden>force theme colors colours remap match palette ansi rgb truecolor 256 extended setting preference 强制 主题 颜色 重映射 匹配 调色板 真彩色 256 扩展 设置 偏好</span> |
| <span id="action-client-setting-terminal-colors-bold-bright" data-entry="Bold Text Uses Bright Colors"></span>粗体文本使用亮色 选择粗体文本何时以主题的亮色 ANSI 颜色绘制。`value` 为 `off`、`always`、`light_themes` 或 `dark_themes` 之一，表示要选择的选项；省略则切换到下一个选项。 | `client.setting.terminal.colors.bold_bright` <span hidden>bold bright bold-is-bright bold-color colors colours ansi emphasis ghostty light dark setting preference 粗体 亮色 高亮 颜色 强调 浅色 深色 设置 偏好</span> |
| <span id="action-client-setting-terminal-cursor-blink" data-entry="Cursor Blink Speed"></span>光标闪烁速度 选择光标的闪烁速度。`value` 为 `off`、`slow`、`normal` 或 `fast` 之一，表示要选择的选项；省略则切换到下一个选项。 | `client.setting.terminal.cursor.blink` <span hidden>blink flashing steady slow fast normal off custom cursor caret setting preference 闪烁 稳定 慢 正常 快 关闭 自定义 光标 设置 偏好</span> |
| <span id="action-client-setting-terminal-cursor-style" data-entry="Cursor Style"></span>光标样式 选择块状、竖线或下划线光标。`value` 为 `block`、`bar` 或 `underline` 之一，表示要选择的选项；省略则切换到下一个选项。 | `client.setting.terminal.cursor.style` <span hidden>cursor shape beam caret block bar underline setting preference 光标 形状 块状 竖线 下划线 设置 偏好</span> |
| <span id="action-client-setting-terminal-cursor-force" data-entry="Force Cursor Style"></span>强制光标样式 忽略程序更改光标形状的请求。`value` 为布尔值，`true` 开启，`false` 关闭；省略则切换状态。 | `client.setting.terminal.cursor.force` <span hidden>override application ignore cursor shape requests setting preference 覆盖 应用 忽略 光标 形状 请求 设置 偏好</span> |
| <span id="action-client-setting-terminal-cursor-shaders" data-entry="Cursor Shaders"></span>光标着色器 在终端光标后方绘制拖尾着色器效果。`value` 为布尔值，`true` 开启，`false` 关闭；省略则切换状态。 | `client.setting.terminal.cursor.shaders` <span hidden>cursor trail effect animation smear glow ghostty shader custom-shader shadertoy setting preference 光标 拖尾 效果 动画 发光 着色器 设置 偏好</span> |
| <span id="action-client-setting-terminal-cursor-shader" data-entry="Cursor Shader"></span>光标着色器效果 选择光标着色器绘制的效果。`value` 为 `warp`、`sweep`、`comet`、`blaze`、`blaze_tapered`、`blaze_no_trail`、`rainbow`、`gradient` 或 `frozen` 之一，表示要选择的选项；省略则切换到下一个选项。 | `client.setting.terminal.cursor.shader` <span hidden>cursor shader trail style effect warp sweep comet blaze tapered rainbow gradient frozen setting preference 光标 着色器 拖尾 样式 效果 彩虹 渐变 设置 偏好</span> |
| <span id="action-client-setting-terminal-scrolling-smooth" data-entry="Smooth Scrolling"></span>平滑滚动 按像素而非整行滚动终端历史。`value` 为布尔值，`true` 开启，`false` 关闭；省略则切换状态。 | `client.setting.terminal.scrolling.smooth` <span hidden>smooth pixel precise fluid momentum inertia trackpad line by line scroll history setting preference 平滑 像素 精确 流畅 动量 惯性 触控板 逐行 滚动 历史 设置 偏好</span> |
| <span id="action-client-setting-terminal-resizing-smooth" data-entry="Smooth Terminal Resizing"></span>平滑终端尺寸调整 在窗格尺寸变化当帧即时重排终端文本。`value` 为布尔值，`true` 开启，`false` 关闭；省略则切换状态。 | `client.setting.terminal.resizing.smooth` <span hidden>smooth resize reflow jitter glitch jump flicker live resize rewrap setting preference 平滑 调整大小 重排 抖动 闪烁 实时 重换行 设置 偏好</span> |
| <span id="action-client-setting-terminal-titles-prefer-generated" data-entry="Prefer Generated Titles"></span>优先使用生成标题 使用正在运行的程序名作为标签页标题，而非 Shell 设置的标题。`value` 为布尔值，`true` 开启，`false` 关闭；省略则切换状态。 | `client.setting.terminal.titles.prefer_generated` <span hidden>shell title generated program process name directory ignore shell titles tab pane setting preference 标题 生成 程序 进程名 目录 忽略 标签页 窗格 设置 偏好</span> |
| <span id="action-client-setting-developer-mode-enabled" data-entry="Developer Mode"></span>开发者模式 显示用于开发和调试的设置项。`value` 为布尔值，`true` 开启，`false` 关闭；省略则切换状态。 | `client.setting.developer.mode.enabled` <span hidden>developer advanced development debugging enable tools setting preference 开发者 高级 开发 调试 启用 工具 设置 偏好</span> |
| <span id="action-client-setting-keyboard-on-screen-autocorrect" data-entry="Autocorrect"></span>自动更正 允许屏幕键盘更正并预测终端中输入的单词。`value` 为布尔值，`true` 开启，`false` 关闭；省略则切换状态。 | `client.setting.keyboard.on_screen.autocorrect` <span hidden>keyboard typing auto correction autocorrection predictive text suggestions spelling setting preference 键盘 输入 自动更正 预测文本 建议 拼写 设置 偏好</span> |
| <span id="action-client-setting-keyboard-on-screen-keep-open" data-entry="Keep Keyboard Open"></span>保持键盘开启 返回之前打开着键盘的终端时重新弹出键盘。`value` 为布尔值，`true` 开启，`false` 关闭；省略则切换状态。 | `client.setting.keyboard.on_screen.keep_open` <span hidden>keyboard background reopen restore focus return setting preference 键盘 后台 重开 恢复 聚焦 返回 设置 偏好</span> |
| <span id="action-client-setting-keyboard-on-screen-open-manually" data-entry="Open Keyboard Manually"></span>手动打开键盘 点按终端时保持键盘关闭，仅通过键盘按钮打开。`value` 为布尔值，`true` 开启，`false` 关闭；省略则切换状态。 | `client.setting.keyboard.on_screen.open_manually` <span hidden>keyboard tap focus closed hide button manual setting preference 键盘 点按 聚焦 关闭 隐藏 按钮 手动 设置 偏好</span> |
| <span id="action-client-setting-keyboard-hardware-key-repeat" data-entry="Hardware Key Repeat"></span>外接键盘按键重复 按住外接键盘按键时持续重复输入。`value` 为布尔值，`true` 开启，`false` 关闭；省略则切换状态。 | `client.setting.keyboard.hardware.key_repeat` <span hidden>hardware external magic keyboard hold held key repeat arrows delete setting preference 硬件 外接 妙控键盘 长按 按键 重复 方向键 删除 设置 偏好</span> |
| <span id="action-client-setting-keyboard-hardware-repeat-delay" data-entry="Hardware Key Repeat Delay"></span>外接键盘重复延迟 设置按住外接键盘按键后首次重复前的等待时间。`decrease` 为整数，表示按“设置”控件的步长减小多少步。`increase` 为整数，表示按“设置”控件的步长增大多少步。`reset` 为布尔值，设为 `true` 时恢复该设置的默认值。`value` 为数字，表示要设置的数值；超出设置范围的数值会钳制到最近的边界。以上参数至少需提供一个。 | `client.setting.keyboard.hardware.repeat_delay` <span hidden>hardware external keyboard hold key repeat delay until wait milliseconds setting preference 硬件 外接 键盘 长按 重复 延迟 等待 毫秒 设置 偏好</span> |
| <span id="action-client-setting-keyboard-hardware-repeat-interval" data-entry="Hardware Key Repeat Interval"></span>外接键盘重复间隔 设置按住外接键盘按键时每次重复之间的时间间隔。`decrease` 为整数，表示按“设置”控件的步长减小多少步。`increase` 为整数，表示按“设置”控件的步长增大多少步。`reset` 为布尔值，设为 `true` 时恢复该设置的默认值。`value` 为数字，表示要设置的数值；超出设置范围的数值会钳制到最近的边界。以上参数至少需提供一个。 | `client.setting.keyboard.hardware.repeat_interval` <span hidden>hardware external keyboard hold key repeat interval rate speed milliseconds setting preference 硬件 外接 键盘 长按 重复 间隔 速率 速度 毫秒 设置 偏好</span> |
| <span id="action-client-setting-keyboard-hardware-repeat-letters" data-entry="Repeat Held Letters"></span>重复长按字母 按住外接键盘上的字母键时重复输入，而不是显示重音字符菜单。`value` 为布尔值，`true` 开启，`false` 关闭；省略则切换状态。 | `client.setting.keyboard.hardware.repeat_letters` <span hidden>hardware external keyboard hold letter repeat accents accent menu diacritics setting preference 硬件 外接 键盘 长按 字母 重复 重音 菜单 设置 偏好</span> |
| <span id="action-client-setting-keyboard-key-bar-symbols" data-entry="Use Symbols in Key Bar"></span>按键栏使用符号 在按键栏上用符号而不是缩写名称标注按键。`value` 为布尔值，`true` 开启，`false` 关闭；省略则切换状态。 | `client.setting.keyboard.key_bar.symbols` <span hidden>key bar keybar accessory row symbols glyphs icons labels names esc tab ctrl setting preference 按键栏 辅助行 符号 图标 标签 名称 设置 偏好</span> |
| <span id="action-client-setting-keyboard-key-bar-haptics" data-entry="Key Bar Haptic Feedback"></span>按键栏触感反馈 按下按键栏按键时提供轻微震动反馈。`value` 为布尔值，`true` 开启，`false` 关闭；省略则切换状态。 | `client.setting.keyboard.key_bar.haptics` <span hidden>key bar keybar accessory row haptics haptic feedback vibration taptic touch setting preference 按键栏 辅助行 触感 震动 反馈 设置 偏好</span> |

