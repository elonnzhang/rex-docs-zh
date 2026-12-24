---
title: "程序状态协议"
canonical_url: https://www.superlogical.com/rex/docs/build/program-status
---

# 程序状态协议（OSC 7501）

这是一种终端转义序列，用于让程序向终端报告自身当前正在执行的状态：空闲、工作中、等待用户、已完成或已失败，以及原因。

该协议只共享状态，将呈现方式留给终端自行决定。它不规定任何内容的展示形式，并避免使用与特定 GUI 元素绑定的术语（如“通知”、“提醒”、“焦点”等）。

```
# Terraform 已完成规划，正在等待用户批准应用。
# 消息解码后为 "Apply 3 to add, 1 to change, 0 to destroy?"。
ESC ] 7501 ; state=blocked:kind=permission:app=terraform:msg=QXBwbHkgMyB0byBhZGQsIDEgdG8gY2hhbmdlLCAwIHRvIGRlc3Ryb3k/ ESC \
```

**注意：** 这是一个通用终端协议。虽然它用于支撑 Rex 中的丰富功能，但协议本身不包含任何特定于 Superlogical 的功能或措辞。它满足的是终端应用中的广泛需求。

## 动机 {#motivation}

长时间运行的任务在终端中十分常见：构建、部署、包升级、数据处理、编程代理等。这类程序会在自行工作、等待用户和结束之间不断切换。与此同时，用户通常正在处理其他事情，希望在任务完成或需要自己介入时能第一时间得知。

现有的转义序列只覆盖了其中一小部分。OSC 9;4 进度条只能表示忙碌或空闲，却无法表达程序正在等待用户或正在处理什么任务。桌面通知是一次性事件，且内容为自由格式文本。需要同时展示多个程序的工具不得不退而求其次，采用解析窗口标题、匹配屏幕内容等启发式方法，或者编写特定于程序的插件。[与其他序列的关系](#relationship-to-other-sequences)一节会详细介绍这一点。

借助该协议，最了解自身状态的程序可以直接上报状态，终端则维护其中运行着的每个程序的当前状态视图。

## 在 Rex 中 {#in-rex}

当你的程序在 Rex 中采用程序状态协议时，我们目前会通过以下多种方式展示当前活跃状态：

- 存在已完成或阻塞任务的会话会在会话选择器中显示指示标记。
- 未聚焦标签页的标签页标题会显示进行中的加载动画，以及表示各种阻塞状态的符号。
- Lua 脚本可以响应 `terminal.program_status_changed` [事件](/automate/lua-events)。

未来，我们计划以更多方式扩展此功能，例如向移动端应用推送通知、统一的优先级收件箱视图等。

## 约定 {#conventions}

关键词 **必须（MUST）**、**不得（MUST NOT）**、**应当（SHOULD）** 和 **可以（MAY）** 均按 RFC 2119 和 RFC 8174 所述解释（且仅在英文原文以全大写出现时具有此约束含义）。

| 名称 | 字节 |
| ----- | ------------------------------------------------------ |
| `ESC` | `0x1B` |
| `OSC` | `ESC ]`，即 `0x1B 0x5D` |
| `ST` | `ESC \`，即 `0x1B 0x5C`，或 `BEL`，即 `0x07` |

**终端（terminal）** 指绑定到单个伪终端的一个窗口、标签页、分屏或窗格。提及“终端”的规则分别适用于每个终端，由对应的模拟实现负责遵循。**程序（program）** 向终端写入数据。**报告（report）** 是程序发送的单条序列。**记录（record）** 是终端据此存储的结果。

## 语法 {#syntax}

```
OSC 7501 ; pairs ST        report
OSC 7501 ; ? ST            feature detection

pairs    := pair (":" pair)*
pair     := key "=" value
key      := [a-z]+
value    := [A-Za-z0-9_.,+/=-]*
```

- 正文是一组仅由 `:` 分隔的 `key=value` 键值对。值的字符集排除了 `:` 和 `;`，因此无需任何转义。键和值周围的空白字符会被移除。
- 格式错误的键值对（缺少 `=`、键为空，或包含值字符集之外的字节）会被跳过，报告的其余部分仍会被继续处理。
- 终端**必须**忽略未知的键。这是协议的扩展机制。
- 如果同一个键重复出现，以最后一个值为准。
- 自由文本值（`msg`、`title`）是 UTF-8 文本的标准 base64 编码，填充符（padding）可选。解码后的文本**不得**包含控制字符（`U+0000`–`U+001F`、`U+007F`、`U+0080`–`U+009F`），包括换行符和制表符。这些值旨在作为单行文本使用。
- 如果报告超出了任一[限制](#limits)、其 base64 无法解码，或解码后的文本包含控制字符，则整条报告会被丢弃。被丢弃报告中的任何内容都不会生效。

## 记录与 ID {#records-and-ids}

终端维护一组**记录**，每个 ID 对应一条。每条记录精确保存最近一次使用该 ID 的报告中的所有键。

```
id      := segment ("/" segment)*
segment := [A-Za-z0-9_.+-]{1,32}
```

- 不带 `id` 的报告指向**根记录**。仅报告自身状态的程序使用根记录即可，可以跳过本节其余部分。
- **每条报告都会完全替换其对应的记录。** 如果报告中缺少某个键，替换后的记录中也将缺少该键。如果程序希望在记录上保留 `app` 或 `title`，就必须在每条报告中都包含它们。
- 如果报告的 `id` 不符合此语法，该报告将被忽略。若回退到根记录，会导致格式错误的 ID 意外覆盖根记录。
- `/` 为记录赋予了父子关系：`build/test` 是 `build` 的子记录，而 `build` 是根记录的子记录。父记录不必真实存在。终端**必须**将此关系用于清除操作（见[状态](#states)）和 `app` 继承（见[键](#keys)），并**可以**将其用于分组。除此以外它没有其他含义。
- 根记录和子记录同时存在。程序可以在其提示符处处于 `idle` 状态，同时它的某个工作进程处于 `blocked` 状态。
- 记录属于终端，而不属于某个屏幕。在主屏幕和备用屏幕之间切换不会影响记录。完全重置（`RIS`）会移除所有记录；软重置（`DECSTR`）不会。

## 状态 {#states}

`state` 键是必需的。没有 `state` 键或终端无法识别 `state` 值的报告会被忽略。

| `state` | 含义 | 生命周期 |
| --------- | ------- | -------- |
| `idle` | 空闲，等待用户的下一条指令。 | 直到被替换或清除。 |
| `working` | 正在运行。可以携带 `progress`。 | 直到被替换、清除、进程退出或出现下一个 shell 提示符。 |
| `done` | 已完成一项工作。结果已可查看，且用户尚未看到。 | 直到被替换或清除。在进程退出和出现下一个 shell 提示符后依然保留。 |
| `blocked` | 无法继续，直到用户执行某些操作。`kind` 说明需要什么，`msg` 说明原因。可以携带 `progress`。 | 同 `working`。 |
| `error` | 已失败并停止。 | 同 `done`。 |
| `clear` | 不是一种状态。移除目标记录及其下方的所有子记录。若不带 `id`，则移除终端上的所有记录。 | |

当用户中断或取消程序时，请报告 `idle`。完成后立即退出的程序**应当**在退出前报告 `done` 或 `error`，以便留下供用户查看的记录。

**生命周期。** 记录与终端本身就能感知到的事件绑定。协议没有心跳机制，终端**不得**要求程序重复发送报告来维持记录存活。当绑定到终端的进程退出，或新的 shell 提示符开始（OSC 133 `A`）时，终端**必须**丢弃 `working` 和 `blocked` 记录，并**可以**丢弃 `idle` 记录。`done` 和 `error` 在这两种事件后都会保留。终端自行决定何时停止显示它们（例如在用户切回该终端并按下按键时）。

## 键 {#keys}

| 键 | 值 | 说明 |
| ---------- | ----- | ----- |
| `state` | `idle` \| `working` \| `done` \| `blocked` \| `error` \| `clear` | 必需。无法识别的值会导致整条报告被忽略，从而确保后续版本新增的状态不会在旧终端上变成 `idle`。 |
| `id` | 路径，见[记录与 ID](#records-and-ids) | 缺省表示根记录。 |
| `kind` | `permission` \| `question` \| `auth` | 仅与 `blocked` 搭配使用，其他情况下忽略。`permission`：需要批准某项操作。`question`：用户必须输入回答。`auth`：需要登录、令牌或凭据。无法识别的值视为缺省。 |
| `progress` | 整数 `0` 到 `100` | 仅与 `working` 或 `blocked` 搭配使用，其他情况下忽略。缺省表示进度不确定：程序正在忙碌，但没有可报告的百分比。其他任何值均视为缺省。 |
| `app` | `[A-Za-z0-9_.+-]{1,32}` | 程序的稳定标识符，例如 `cargo`、`terraform` 或 `claude-code`。用作分组、过滤、图标等的键。这不是显示标签；`title` 才是标签。没有 `app` 的记录会从最近的带有 `app` 的祖先记录继承。超出字符集的值视为缺省。 |
| `title` | base64 UTF-8 | 记录的简短可读标签。用于上报多条记录的程序。根记录的标签通常是窗口标题。 |
| `msg` | base64 UTF-8 | 一行可读文本：该记录正在做什么、正在等待什么或完成了什么。终端**可以**截断它，并且**不得**解析其中的含义。 |

## 特性检测 {#feature-detection}

```
program  → OSC 7501 ; ? ST
terminal → OSC 7501 ; ? : states=idle,working,done,blocked,error : kinds=permission,question,auth ST
```

特性检测是可选的。终端**必须**忽略未知的 OSC 序列，因此程序**可以**在不先查询的情况下直接发送报告（例如当程序无法读取回复时）。

支持该协议的终端**必须**回复 `?`。它**可以**附加 `states`（它所接受的、以逗号分隔的 `state` 值列表，不含 `clear`）和 `kinds`（它所接受的 `kind` 值列表）。

不包含 `states` 的回复严格代表支持 `idle`、`working`、`done`、`blocked` 和 `error`。不包含 `kinds` 的回复严格代表支持 `permission`、`question` 和 `auth`。这两个集合是固定的，在后续修订中不会改变。这就是新增状态和类型的方式：需要使用后续修订版中新增状态的程序应检查该列表，并回退到列表中已存在的状态。程序**必须**忽略回复中自己不理解的键值对。

如果程序在自行设定的时间内未收到回复，应将协议视为不受支持。为了避免等待，可以在查询后紧跟发送主设备属性请求（`CSI c`）。所有终端都会响应 `CSI c`，因此如果它的回复先到达，则说明该协议不受支持。

## 安全性 {#security}

报告中的所有内容都来自已经控制屏幕的程序，属于不可信输入。

- 终端**必须**拒绝解码后的 `msg` 或 `title` 包含控制字符的报告，**不得**将两者视为标记语言，并且在终端网格之外展示它们时**应当**解除文本方向覆盖符和其他不可见格式字符的作用。
- 终端唯一写回的字节是特性检测回复，其中不包含任何报告里的内容。ID、标题和消息绝不会被回传，也没有办法读取已存储的记录。
- 终端基于记录展示的任何内容**应当**指明它来自哪个终端，以防某个程序冒充另一个终端里的程序。
- 程序的写入速度有多快，切换状态的速度就可以有多快。对于由记录在终端外部触发的动作（例如桌面通知或提示音），终端**应当**进行速率限制。

## 限制 {#limits}

每项限制都是终端为单条报告需要存储或执行的工作量的硬上限，以防恶意或有缺陷的程序导致内存无限增长或造成无界计算。终端**可以**选择更低的限制。超出限制的报告会被整条丢弃。在修改任何已存储的记录之前，应先校验所有键值对。

| 项目 | 限制 |
| ---- | ----- |
| 整条序列，从 `OSC` 到 `ST` | 4096 字节。最大的合法报告不到 3300 字节。 |
| 键长度 | 16 字节 |
| `msg` | 编码后 2732 字节，解码后 2048 字节。请在解码前检查编码长度。 |
| `title` | 编码后 256 字节，解码后 192 字节 |
| `app` | 32 字节 |
| `id` | 总计 128 字节，每段 32 字节，最多 8 层深 |
| 每个终端的记录数 | 256 条。终端**必须**至少支持 64 条。当某条报告会导致记录数超过上限时，移除最久未更新的记录以腾出空间。 |

## 与其他序列的关系 {#relationship-to-other-sequences}

**[OSC 9;4](https://conemu.github.io/en/AnsiEscapeCodes.html#ConEmu_specific_OSC)（进度条）。**
仅能表达忙碌、百分比或出错。它无法表示程序正在等待用户或需要什么，也不携带消息或身份标识。它还与 iTerm2 的通知序列共用了编号 9，导致在只识别其中之一的终端中出现乱码输出。程序可以同时发送两者。终端**可以**将 OSC 9;4 映射到本协议的根记录。但由于每条报告都会完全替换其记录，映射而来的 OSC 9;4 会清空真实报告中的 `kind` 和 `msg`。一旦终端收到过 OSC 7501 报告，就**应当**停止映射 OSC 9;4，直到下一次完全重置。

**OSC 9、[OSC 99](https://sw.kovidgoyal.net/kitty/desktop-notifications/)、OSC 777（桌面通知）。**
通知是一次性事件。一旦显示完成，终端就不会保留当前真实状态的记录，因此无法得知程序是否仍在等待或已经恢复。通知还意味着打断用户，这并非总是正确的行为。终端**可以**在记录发生变化时生成通知。

**[OSC 133](https://gitlab.freedesktop.org/Per_Bothner/specifications/blob/master/proposals/semantic-prompts.md)（shell 集成）。**
标记提示符和命令的开始与结束位置。它由 shell 而非程序本身发出，因此只能说明某条命令正在运行或已以某个退出码结束，永远无法说明程序正在做什么或是否卡住。

**OSC 0 和 2（窗口标题）。**
没有结构的单一自由格式字符串。如今需要展示状态的程序往往会在其中塞入符号和加载动画，但这并不是一种可靠的机器可读进度格式。

**[OSC 21337](https://iterm2.com/documentation-session-status.html)（iTerm2 会话状态）和 OSC 9999（Orca）。**
同一想法的早期探索。它们要么描述了带颜色和指示器的呈现方式，要么要求解析 JSON，总体而言我认为它们与正确的目标并不一致。

## 示例 {#examples}

Base64 值的解码内容显示在行尾注释中。

### 单个程序 {#one-program}

```
OSC 7501 ; state=working:app=brew:msg=SW5zdGFsbGluZyB1cGRhdGVz ST                              # Installing updates
OSC 7501 ; state=blocked:kind=auth:app=brew:msg=UGFzc3dvcmQgcmVxdWlyZWQgdG8gaW5zdGFsbCB1cGRhdGVz ST  # Password required to install updates
OSC 7501 ; state=working:app=brew:msg=SW5zdGFsbGluZyB1cGRhdGVz ST                              # Installing updates
OSC 7501 ; state=done:app=brew:msg=VXBncmFkZWQgMTIgcGFja2FnZXM= ST                             # Upgraded 12 packages
```

每条报告都重复了 `app`，因为报告会完全替换其对应的记录。`done` 记录在随后的 shell 提示符出现后依然保留。

### 多条记录 {#several-records}

```
OSC 7501 ; state=working:app=deploy:msg=RGVwbG95aW5nIHYyLjQuMQ== ST                                               # Deploying v2.4.1
OSC 7501 ; state=working:id=us-east:title=VVMgRWFzdA==:progress=40:msg=UHVzaGluZyBpbWFnZQ== ST                    # US East / Pushing image
OSC 7501 ; state=blocked:kind=permission:id=eu-west:title=RVUgV2VzdA==:msg=QXBwcm92ZSBkZXBsb3kgdG8gZXUtd2VzdCAocHJvZHVjdGlvbik/ ST  # EU West / Approve deploy to eu-west (production)?
OSC 7501 ; state=done:id=us-east:title=VVMgRWFzdA==:msg=SGVhbHRoeQ== ST                                           # US East / Healthy
OSC 7501 ; state=clear:id=us-east ST
OSC 7501 ; state=clear:id=eu-west ST
OSC 7501 ; state=done:app=deploy:msg=RGVwbG95ZWQgdG8gMyByZWdpb25z ST                                              # Deployed to 3 regions
```

展示时，各区域的记录会从根记录继承 `app=deploy`。在 `eu-west` 处于阻塞状态期间，根记录仍然表示 `working`。两者同时为真，由终端决定展示哪一个。

### Shell 函数 {#a-shell-function}

```sh
status() {
  printf '\e]7501;state=%s:msg=%s\e\\' "$1" "$(printf '%s' "$2" | base64 | tr -d '\n')"
}
status working "Syncing photos"
rsync -a ~/Photos backup:/photos && status done "Photos synced" || status error "rsync failed"
```

## 修订历史 {#revision-history}

| 日期 | 修订版 | 变更 |
| ---------- | -------- | ------- |
| 2026-10-10 | 0.4 | 特性检测回复可列出支持的状态和类型。说明为何拒绝控制字符以及 `app` 的用途。移除 terminfo。 |
| 2026-10-07 | 0.3 | 缺省 `progress` 表示进度不确定。程序可以在不进行特性检测的情况下直接发送报告。 |
| 2026-10-06 | 0.2 | 明确不得（MUST NOT）并在更多位置应用 RFC 关键词。 |
| 2026-09-28 | 0.1 | 初稿。 |
