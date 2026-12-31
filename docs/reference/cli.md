---
title: "CLI 命令参考"
canonical_url: https://www.superlogical.com/rex/docs/reference/cli
---

# CLI 命令参考

本页面列出了所有公开的 `rex` 命令和选项。使用方法请参阅 [CLI 指南](/automate/cli)。标注为 [Snapshot](/linux/installation#channels) 的内容目前仅在 snapshot 通道中提供，尚未进入 preview 通道。

<div class="reference-page commands" hidden></div>

## 常用命令 {#common-commands}

### `rex new [LABEL] [-- COMMAND...]`

创建一个包含单个窗口及单个终端的会话，并打印该会话的 ID。

该终端会运行你的 shell；如果在 `--` 后指定了 `COMMAND`，则会运行 `COMMAND`。`COMMAND` 会通过你的登录 shell 环境运行，但不会加载其交互式配置。使用 `--interactive` 可同时读取交互式配置，使用 `--shell` 可指定其他 shell，或使用 `--shell=none` 直接启动 `COMMAND`。

使用 `--host` 时，终端会在该服务端的另一台主机上运行，但会话及其窗口仍归属于当前服务端。`HOST` 是服务端主机列表中的标签，或是主机的完整 ID。如果服务端没有该主机，错误信息会列出它拥有的主机。这与 `--server` 不同，后者会在另一台服务端上创建会话。

| 选项 | 说明 |
| --- | --- |
| `-H, --host HOST` | 在 `HOST` 上运行该区块，`HOST` 为服务端主机之一，可指定标签或 ID。 |
| `-c, --cwd DIR` | 在目录 `DIR` 中启动终端。 |
| `--keep-open` | 在命令退出后保持终端打开。 |
| `--shell SHELL` | 通过 `SHELL` 的登录环境运行 `COMMAND`（`none` 表示直接启动）。 |
| `--interactive` | 同时读取 shell 的交互式启动文件，例如 `~/.zshrc`。 |
| `--env NAME` | 设置 `NAME=VALUE`，或从当前 shell 复制 `NAME`（可重复指定；会随终端保存，请勿用于敏感机密）。 |
| `--window LABEL` | 将第一个窗口标记为 `LABEL`。 |
| `--json` | 以 JSON 格式输出创建的会话。 |

```sh
rex new
rex new work
rex new build --cwd ~/src/app -- make
rex new render --host studio
```

### `rex ls`

列出会话。

| 选项 | 说明 |
| --- | --- |
| `--json` | 以 JSON 格式输出会话列表。 |
| `-q, --quiet` | 仅打印 ID，每行一个。 |
| `--short` | 显示短 ID（`--short=false` 显示完整 ID）。默认为 `true`。 |

### `rex run [flags] -- COMMAND...`

在一个新区块中运行命令。

在一个新的终端区块中运行命令。

`COMMAND` 会通过你的登录 shell 环境运行，但不会加载其交互式配置。使用 `--interactive` 可同时读取交互式配置，使用 `--shell` 可指定其他 shell，或使用 `--shell=none` 直接启动 `COMMAND`。

默认情况下，Rex 会将该区块放在新窗口中。使用 `--split` 可将其放在现有区块旁边。使用 `--focus=false` 可保持当前活动窗口不变。使用 `--wait` 时，Rex 会先输出创建结果，然后等待并返回终端子进程的退出状态码，即使该状态码与 Rex 自身的错误码重合（例如 `2` 表示命令行参数错误）。如果命令行参数错误，Rex 会在输出创建结果之前停止。

使用 `--host` 时，该区块会在服务端的另一台主机上运行，但仍显示在当前会话中。`HOST` 是服务端主机列表中的标签，或是主机的完整 ID。如果服务端没有该主机，错误信息会列出它拥有的主机。不指定 `--host` 时，区块在服务端本机上运行。这与 `--server` 不同，后者会连接到另一台服务端并使用其上的会话。

| 选项 | 说明 |
| --- | --- |
| `--split DIRECTION` | 将新区块放在锚点的 `DIRECTION` 方向（`right`、`left`、`above` 或 `below`）。 |
| `--ratio PCT` | 将分屏的百分之 `PCT` 分配给新区块。默认为 `50`。 |
| `-b, --block BLOCK` | 使用 `BLOCK` 作为分屏锚点（默认为当前聚焦的区块）。 |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |
| `-w, --window WINDOW` | 使用窗口 `WINDOW`。 |
| `-H, --host HOST` | 在 `HOST` 上运行该区块，`HOST` 为服务端主机之一，可指定标签或 ID。 |
| `-c, --cwd DIR` | 在目录 `DIR` 中启动终端。 |
| `--keep-open` | 在命令退出后保持终端打开。 |
| `--shell SHELL` | 通过 `SHELL` 的登录环境运行 `COMMAND`（`none` 表示直接启动）。 |
| `--interactive` | 同时读取 shell 的交互式启动文件，例如 `~/.zshrc`。 |
| `--env NAME` | 设置 `NAME=VALUE`，或从当前 shell 复制 `NAME`（可重复指定；会随终端保存，请勿用于敏感机密）。 |
| `--label TEXT` | 将新区块的标签设置为 `TEXT`。 |
| `--focus` | 聚焦新区块。默认为 `true`。 |
| `--json` | 以 JSON 格式输出创建结果。 |
| `--wait` | 等待并返回终端子进程的退出状态码。 |

```sh
rex run -- htop
rex run --wait -- go test ./...
rex run --split=below --ratio 30 -- tail -f app.log
rex run -b editor --split=left -- lazygit
rex run -s build -- make
rex run --host studio --wait -- make test
rex run --interactive -- opencode
rex run --shell=none -- /opt/tool/bin/x
```

### `rex split [flags] [-- COMMAND...]`

拆分当前聚焦的区块。

为 shell 或命令创建一个终端区块。

`COMMAND` 会通过你的登录 shell 环境运行，但不会加载其交互式配置。使用 `--interactive` 可同时读取交互式配置，使用 `--shell` 可指定其他 shell，或使用 `--shell=none` 直接启动 `COMMAND`。

默认情况下，Rex 会拆分当前聚焦的区块，并将新区块放在其右侧。使用 `-b` `BLOCK` 可选择其他锚点，使用 `--split` 可选择其他方向。使用 `--focus=false` 可保持当前焦点不变。使用 `--wait` 时，Rex 会先输出创建结果，然后等待并返回终端子进程的退出状态码，即使该状态码与 Rex 自身的错误码重合（例如 `2` 表示命令行参数错误）。如果命令行参数错误，Rex 会在输出创建结果之前停止。如需将区块放在新窗口中，请使用 `rex run`。

使用 `--host` 时，该区块会在服务端的另一台主机上运行，但仍显示在当前会话中。`HOST` 是服务端主机列表中的标签，或是主机的完整 ID。如果服务端没有该主机，错误信息会列出它拥有的主机。不指定 `--host` 时，区块在服务端本机上运行。这与 `--server` 不同，后者会连接到另一台服务端并使用其上的会话。

| 选项 | 说明 |
| --- | --- |
| `--split DIRECTION` | 将新区块放在锚点的 `DIRECTION` 方向（`right`、`left`、`above` 或 `below`）。默认为 `right`。 |
| `--ratio PCT` | 将分屏的百分之 `PCT` 分配给新区块。默认为 `50`。 |
| `-b, --block BLOCK` | 使用 `BLOCK` 作为分屏锚点（默认为当前聚焦的区块）。 |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |
| `-w, --window WINDOW` | 使用窗口 `WINDOW`。 |
| `-H, --host HOST` | 在 `HOST` 上运行该区块，`HOST` 为服务端主机之一，可指定标签或 ID。 |
| `-c, --cwd DIR` | 在目录 `DIR` 中启动终端。 |
| `--keep-open` | 在命令退出后保持终端打开。 |
| `--shell SHELL` | 通过 `SHELL` 的登录环境运行 `COMMAND`（`none` 表示直接启动）。 |
| `--interactive` | 同时读取 shell 的交互式启动文件，例如 `~/.zshrc`。 |
| `--env NAME` | 设置 `NAME=VALUE`，或从当前 shell 复制 `NAME`（可重复指定；会随终端保存，请勿用于敏感机密）。 |
| `--label TEXT` | 将新区块的标签设置为 `TEXT`。 |
| `--focus` | 聚焦新区块。默认为 `true`。 |
| `--json` | 以 JSON 格式输出创建结果。 |
| `--wait` | 等待并返回终端子进程的退出状态码。 |

```sh
rex split
rex split --split=below
rex split -b editor --split=left -- lazygit
rex split --wait -- make
rex split --host studio
rex split -- htop
```

### `rex do (ACTION | SCRIPT | -e CODE) [KEY=VALUE...]`

执行一个操作或运行 Lua 脚本。

你可以运行：

- 在 `init.lua` 中使用 `rex.action` 定义的自定义操作。

- 由客户端提供的操作。这类操作名称包含点号。使用 `-C` 选项（或 `REX_CLIENT`）指定目标客户端。

- 区块操作或方法。这类名称以区块创建器的名称开头，例如 `com.superlogical.terminal.reset`。运行 `rex actions` 可列出它们。如果在运行操作时未提供所需的参数，区块可能会在其窗格中向你询问。

- 通过提供路径运行 Lua 脚本（或使用 `-` 从 stdin 读取脚本，或使用 `-e` 直接传入代码）。

Lua 脚本功能非常强大。请参阅 [Lua 脚本](/automate/lua-scripts) 文档了解可用功能。

你可以为操作和脚本传递参数。参数是以 `KEY=VALUE` 形式给出的键值对，会根据操作的 schema 进行类型转换。也可以使用 `--args` 传入 JSON 对象，或用 `@FILE` 从文件读取，或用 `-` 从 stdin 读取。脚本从 `rex.args` 读取参数。脚本没有 schema，因此每个值的类型由其写法决定：`n=2` 是数字，`name=x` 是字符串。

| 选项 | 说明 |
| --- | --- |
| `--args JSON` | 以 JSON 对象形式传递参数（支持 `@FILE`，或用 `-` 从 stdin 读取）。 |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |
| `-b, --block BLOCK` | 将操作应用于 `BLOCK`（默认为当前聚焦的区块）。 |
| `--origin ORIGIN` | 将来源报告为 `ORIGIN`：`key`、`palette`、`api` 或 `cli`。默认为 `cli`。 |
| `-e, --eval CODE` | 将 `CODE` 作为 Lua 脚本运行。 |
| `-a, --action NAME` | 运行脚本中定义的名为 `NAME` 的操作。 |
| `--all` | 监听来自所有会话的事件。 |
| `--for DURATION` | 在经过 `DURATION` 后停止监听事件。 |
| `--fail-fast` | 在首个 `rex.on` 处理函数失败时退出。 |
| `--json` | 以 JSON 格式输出结果。 |

```sh
rex do dev_layout branch=main
rex -C studio do pane.split direction=right
rex do com.superlogical.terminal.reset
rex -C studio do client.tab.goto index=2 --json
rex do ./layout.lua branch=main
rex do - < script.lua
rex do -e 'return rex.call("session.list")' --json
rex do notify.lua --args '{"title":"done"}'
rex do watch.lua --all --for 10m
rex do ~/.config/rex/init.lua --action dev_layout branch=main
```

### `rex send [TEXT]`

向终端发送输入。

`TEXT` 会按原样发送，不附加换行符。如果省略 `TEXT`，Rex 会发送从 stdin 读取的内容。

使用 `--submit` 可运行命令或提交提示词。Rex 会将粘贴 `TEXT` 与按下回车合并为单次输入，因此中间不会插入其他内容。这在 shell 以及将长输入视为粘贴的程序（如编程智能体）中都有效。Rex 会先移除 `TEXT` 末尾的一个换行符，因此从 stdin 管道传入的一行只会被提交一次。

如果省略 `--block`，当 `REX_BLOCK` 指向一个存活的区块时 Rex 会使用它；否则使用默认窗口中当前聚焦的区块。

| 选项 | 说明 |
| --- | --- |
| `-b, --block BLOCK` | 发送到区块 `BLOCK`。 |
| `--submit` | 粘贴 `TEXT`，然后按下回车键。 |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |
| `-w, --window WINDOW` | 使用窗口 `WINDOW`。 |

```sh
rex send --submit 'make test'
rex send --submit -b agent "$(cat prompt.txt)"
printf 'make\n' | rex send --submit -b build
rex send -b logs $'\003'
printf 'y\n' | rex send
rex send -s build -w 2 'ls'
```

### `rex send-key KEY...`

向终端发送按键操作。

每个 `KEY` 使用 Rex 的按键绑定语法。使用 `+` 连接修饰键，例如 `ctrl+c` 或 `shift+left`。像 `[Slash]` 这样用方括号括起来的名称用于选择物理按键。默认情况下，Rex 会为每个键依次发送按下和释放事件。使用 `--action` 可改为只发送单一动作。

由于 `send-key` 不会接收物理键盘输入，Rex 会使用美式键盘布局来解释可打印按键。在其他键盘布局下，生成的文本和物理按键可能有所不同。当需要精确文本时，请使用 `rex send`。

| 选项 | 说明 |
| --- | --- |
| `-b, --block BLOCK` | 发送到区块 `BLOCK`。 |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |
| `-w, --window WINDOW` | 使用窗口 `WINDOW`。 |
| `--action ACTION` | 对每个键只发送一个 `ACTION`：`press`、`release` 或 `repeat`。 |

```sh
rex send-key enter
rex send-key ctrl+c
rex send-key -b logs ctrl+c
rex send-key shift+left shift+left
rex send-key --action release ctrl+[KeyQ]
```

### `rex capture`

打印终端的屏幕内容和回滚缓冲区。

打印任何包含终端的区块的屏幕内容和回滚缓冲区。

省略 `--block` 时，当 `REX_BLOCK` 指向一个存活的区块时 Rex 会使用它；否则使用默认窗口中当前聚焦的区块。默认格式为文本（`text`）。HTML 保留渲染样式。VT 保留终端控制序列。输出始终以换行符结尾。

每个终端保留约 64 MiB 的回滚缓冲区。在 80 列宽下大约是 100,000 行纯文本；在更宽的终端中或带有样式输出时行数会更少。达到上限后，最早的行会被丢弃。

| 选项 | 说明 |
| --- | --- |
| `-b, --block BLOCK` | 选择区块 `BLOCK`。 |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |
| `-w, --window WINDOW` | 使用窗口 `WINDOW`。 |
| `--format FORMAT` | 输出格式 `FORMAT`：`text`、`html` 或 `vt`。默认为 `text`。 |
| `--trim` | 移除末尾的空行。 |
| `--unwrap` | 合并软换行的行。 |

```sh
rex capture
rex capture -b logs --trim > screen.txt
rex capture --format=html > screen.html
rex capture -s build -w 2
```

### `rex kill SESSION...`

终止会话。

结束会话以及其中运行的所有程序。

`SESSION` 是会话的标签、ID 或 ID 后缀。Rex 会在结束任何会话之前先查找所有指定会话，因此拼错名称不会产生任何改动。

```sh
rex kill work
rex kill build logs
```

### `rex open URL|FILE...`

在 Rex 客户端所在机器上打开 URL 和文件。

在运行 Rex 客户端的计算机上打开 URL 和文件。

每个参数都是一个 URL，或是当前机器上的文件路径。URL 会用对方计算机上对应的默认应用（如浏览器）打开。文件会通过终端下载到对方计算机，并用其默认应用打开。

  `rex open` https://example.com/login   `rex open` report.pdf ../notes.md

指向 `localhost` 的链接会先被转发，因此当对方计算机打开它时，仍然可以访问到当前机器。你可以因此将 `rex open` 用作需要通过本地端口页面登录的工具的 `$BROWSER`。某些工具要求 `$BROWSER` 是单个不含参数的程序名。为此，`rex` 同时也安装为 `rex-open`，其作用与 `rex open` 相同：

  export BROWSER=rex-open

支持登录链接。OAuth 等协议通常会将浏览器重定向回应用程序监听的本地端口。`rex open` 会自动识别这一点并指示客户端创建相应的转发。登录完成后，转发会自动关闭。传入 `-v` 可查看识别到的内容。

指向当前机器上某个文件的参数会被视为文件。其他任何以 scheme（例如 `https:` 或 `mailto:`）开头的参数都会被视为 URL。

用于打开它们的应用按以下顺序选择：`--client` 或 `REX_CLIENT` 指定的客户端、`rex open` 所在区块所属的客户端、默认窗口中当前聚焦区块所属的客户端，或当前唯一连接到服务端的客户端。如果连接了多个应用且上述条件都无法选定，请用 `--client` 指定一个。传入 `-v` 可查看使用了哪个应用及其原因。

Rex 终端会为它启动的程序将 `BROWSER` 设置为 `rex-open`（除非已经设置了 `BROWSER`）。如需让终端不要修改 `BROWSER`，请在服务端环境中设置 `REX_BROWSER=off`。

### `rex app [FOLDER]`

在当前机器上打开 Rex 应用。

打开图形界面的 Rex 客户端（如果存在）。

该命令会打开当前机器上安装的图形化 Rex 客户端（如果存在）。应用启动后该命令会立即退出，不会等待应用退出或完成启动。

如果指定了 `FOLDER`，客户端会在该文件夹中打开一个新标签页。如果客户端已在运行，该标签页会在运行中的客户端里打开。

该命令始终作用于本机。在远程服务端的终端中运行时，它作用的是该服务端，而不是你本地使用的计算机。

`rex app` 会按以下顺序打开它找到的第一个客户端：

  1. 如果 `REX_APP` 指定的路径存在，则使用它。所有官方 Rex 客户端都会设置此环境变量，因此该客户端内的终端会指向同一个客户端。自定义客户端也可以使用此环境变量。   2. 已安装的 Rex 应用，因平台而异：

     在 macOS 上，它是捆绑了当前 `rex` 的那个 Rex 应用。如果 Rex 是独立安装的，我们会向 macOS 请求具有 Rex bundle ID 的应用，并优先使用 Applications 文件夹中的副本。

     在 Windows 上，`rex app` 会依次在为当前用户安装 Rex for Windows 的目录、为所有用户安装的目录、`%LOCALAPPDATA%\Superlogical\Rex`，以及 `PATH` 中查找 `rexapp.exe`。

传入 `-v` 可查看使用了哪个应用及其原因。

### `rex cp [-r] SOURCE... DEST`

向服务端复制文件，或从服务端复制文件。

在当前机器和服务端之间复制文件和目录。

服务端上的路径以冒号开头，服务端由 `--server` 指定，或使用默认服务端：

  `rex cp` report.pdf :docs/   rex `-S` build cp ':out/*.tar.gz' .

也可以像 `scp` 一样在冒号前加上已知主机的标签：

  `rex cp` `-r` ./site web:/var/www/

源和目标中必须恰好有一侧在服务端上：要么所有源都在服务端，要么目标在服务端。服务端路径除非是绝对路径，否则相对于服务端上的主目录；开头的 `~` 也表示主目录。在 Windows 服务端上，`:`/C:/data 表示 `C:\data`（如同 URL `file:///C:/data`），而 `:\data` 表示主目录所在驱动器根目录下的 `data`。如果要把通配符模式交给服务端解析，请为其加上引号，防止 shell 展开它。通配符支持 `*`、`?` 和 `[...]`，复制目录需要 `-r`。

目标路径遵循 `cp` 的规则。如果目标是目录，源会被复制到其中；否则必须只有一个源，并重命名为目标名称。文件会覆盖文件。如果目标目录已存在，则会合并进去，未发送的现有文件会保留。如果目标处文件与目录类型不匹配，复制会在做任何更改前中止。

在整个复制传输完成之前，目标位置不会出现任何内容，因此失败或中断的复制不会破坏目标的原有状态。权限和修改时间会被保留，但所有者信息不会。作为源的符号链接会被跟随，而目录内部的链接会按链接本身复制。目录中的设备文件、FIFO 和套接字会被跳过；若直接将其作为源指定则会报错。

复制操作通过 `rex cp` 在服务端上创建并在完成后关闭的一个 `fs` 区块来执行。使用 `--no-fs` 启动的服务端不提供该区块。

| 选项 | 说明 |
| --- | --- |
| `-r, --recursive` | 复制目录及其中的所有内容。 |
| `--progress` | 在标准错误输出上显示复制进度。 |
| `-s, --session SESSION` | 将复制使用的区块保留在会话 `SESSION` 中。 |

### `rex forward`

转发 TCP 端口和 Unix 套接字。

### `rex forward new (-L|-R) ([bind_address:]port|socket):(host:hostport|socket)...`

转发端口和套接字，直到被中断。

通过 Rex 服务端转发 TCP 连接和 Unix 套接字，类似于 `ssh -L` 和 `ssh -R`。

`-L`（本机端口，服务端可达的目标）：`[bind_address:]port:host:hostport` 在当前机器的 &lt;port&gt; 上监听，并将每个本地连接从服务端连接到 &lt;host&gt;:&lt;hostport&gt;。

`-R`（服务端端口，当前机器可达的目标）：`[bind_address:]port:host:hostport` 在服务端的 &lt;port&gt; 上监听，并将每个远程连接从当前机器连接到 &lt;host&gt;:&lt;hostport&gt;。

绑定地址默认为 `127.0.0.1`。使用 `*` 表示所有网络接口。端口 `0` 会选择一个空闲端口。你可以多次传入 `-L` 和 `-R` 来创建多个转发。它们都将由当前进程管理，并具有相同的生命周期。

转发的任一端都可以用 Unix 套接字代替端口。包含斜杠的部分会被视为套接字路径：

  `-L` /tmp/docker.sock:/var/run/docker.sock   本机套接字到服务端套接字   `-L` 8080:/run/app.sock                      本机端口到服务端套接字   `-R` '~/agent.sock':$SSH_AUTH_SOCK           服务端套接字到本机套接字   `-R` /run/app.sock:localhost:3000            服务端套接字到本机端口

每个转发都是通过 `--session` 选定（或默认）会话中的一个隧道区块。`rex forward new` 会在前台运行直到被中断，然后关闭其区块。除非传入 `-v`，否则它在工作期间不会打印任何内容。

当与服务端的连接断开时，`rex forward new` 会重新连接并继续使用相同的区块。断开时已打开的 TCP 连接会被重置。

区块被关闭（例如通过 `rex forward close`）的转发会停止。当没有剩余转发时，`rex forward new` 会退出。如果会话被销毁，它会以状态码 `3` 退出，与会话不存在时相同。

被强行终止的 `rex forward new` 会遗留其转发区块。从当前机器再次设置相同的转发会接管原有区块而不是新建一个，因此重新运行相同的命令即可。使用端口 `0` 的 `-R` 转发总是会获得新端口。服务端上的套接字按你输入的路径识别，因此请保持写法一致。其他机器上的客户端仍可能回来接管的区块不会被覆盖。


Unix 套接字：

当前机器上的路径可以是相对路径，开头的 `~/` 表示你本机的主目录。服务端上的路径必须是绝对路径或以 `~/` 开头，后者表示运行服务端的账户的主目录。当以 `~/` 开头的服务端路径位于最前面时，请像 `-R` 示例那样加上引号：shell 会把未加引号且位于参数开头的 `~` 展开为本机的主目录。路径不能包含冒号。

转发监听的套接字在创建时仅允许其所有者连接，同时会创建缺失的父目录，并在转发关闭时被删除。如果路径上已存在一个无人监听的套接字（例如被强行终止的程序留下的），转发会替换它。正在使用中的套接字或其他任何文件不会被修改，转发会失败。转发要连接的目标套接字在建立连接前不必存在。

运行 Windows 的机器不支持 Unix 套接字，无论作为转发的哪一端。Windows 机器仍然可以作为 TCP 端。

| 选项 | 说明 |
| --- | --- |
| `-L, --local stringArray` | 在本机监听端口或套接字，并从服务端连接到 `host:hostport` 或套接字。 |
| `-R, --remote stringArray` | 在服务端监听端口或套接字，并从本机连接到 `host:hostport` 或套接字。 |
| `-s, --session SESSION` | 将转发的区块保留在会话 `SESSION` 中。 |

### `rex forward open [flags] (URL | [host:]port | BLOCK)`

将本地端口转发到服务端侧的目标并打开它。

将当前机器上的一个端口转发到服务端可以访问的目标并打开它。这是单个 `-L` 转发场景下 `rex forward new` 的常用快捷方式。

目标可以是一个 URL（如 `http://localhost:8080/app` 或 `postgres://db/app`）、`host:port`，或一个端口号（表示服务端 `localhost` 上的该端口）。不带 scheme 的目标默认按 `http` 处理。不带端口的 URL 会使用其 scheme 的常用端口（如果已知）。

目标也可以是一个终端区块，通过其 ID 或标签指定（如 `rex block ls` 所示）。此时转发会指向该终端中某个程序正在监听的端口（例如在那里启动的开发服务器），并以 `http` 打开。如果终端中的程序监听了多个端口，`rex forward open` 会列出这些端口且不创建任何转发。能被解析为 URL、`host:port` 或端口的参数始终会被按相应格式解析，因此如果某个区块的标签恰好像 URL 或端口，请使用其 ID 来指定。服务端只会查找仍附着于该终端的程序所监听的端口，因此不会找到守护进程的端口。

该转发监听在 `--bind` 和 `--port` 上，默认为 `127.0.0.1` 和一个空闲端口。开始监听后，`rex forward open` 会将目标 URL 的主机和端口替换为转发的监听地址并打印出来，然后打开该 URL。`http` 或 `https` URL 会交给 `$BROWSER`（如果已设置）：它是一个以冒号分隔的命令列表，其中 `%s` 代表 URL。其他 URL 或 `$BROWSER` 无法打开的 URL 会交给系统对应 scheme 的处理程序。使用 `--url-only` 时仅打印 URL 而不打开。

浏览器会向 `localhost` 和转发端口发送请求，不会使用目标自身的名称。检查 `Host` 请求头或使用自身域名证书提供 `https` 的站点，可能无法通过转发正常工作。

转发的区块保存在 `--session` 选定（或默认）的会话中。对于终端区块，它保存在该终端所在的会话中，而 `--session` 用于指定在哪个会话中查找该终端。

`rex forward open` 与 `rex forward new` 一样在前台运行，直到被中断或通过 `rex forward close` 关闭该转发。

| 选项 | 说明 |
| --- | --- |
| `-b, --bind ADDRESS` | 监听 `ADDRESS`（`*` 表示所有网络接口）。默认为 `127.0.0.1`。 |
| `-p, --port PORT` | 监听端口 `PORT`（`0` 表示选择空闲端口）。 |
| `-s, --session SESSION` | 将转发的区块保留在会话 `SESSION` 中。 |
| `--url-only` | 仅打印 URL 而不打开。 |

### `rex forward share [flags] (URL | [host:]port)`

将服务端端口转发到当前机器侧的目标。

将服务端上的一个端口转发到当前机器可以访问的目标。这是单个 `-R` 转发场景下 `rex forward new` 的常用快捷方式。

目标可以是一个 URL（如 `http://localhost:3000`）、`host:port`，或一个端口号（表示当前机器 `localhost` 上的该端口）。不带端口的 URL 的解析方式与 `rex forward open` 相同。

该转发在服务端上监听 `--bind` 和 `--port`，默认为 `127.0.0.1` 和一个空闲端口。使用 `--bind '*'` 可允许其他机器连接。开始监听后，`rex forward share` 会打印访问地址：如果目标是 URL，则为替换了主机和端口后的目标 URL，否则为 `host:port`。使用 `--bind '*'` 时，主机为 `rex` 访问服务端时使用的主机地址。

客户端会向服务端地址发送请求，不会使用目标自身的名称。检查 `Host` 请求头或使用自身域名证书提供 `https` 的站点，可能无法通过转发正常工作。

`rex forward share` 与 `rex forward new` 一样在前台运行，直到被中断或通过 `rex forward close` 关闭该转发。

| 选项 | 说明 |
| --- | --- |
| `-b, --bind ADDRESS` | 监听 `ADDRESS`（`*` 表示所有网络接口）。默认为 `127.0.0.1`。 |
| `-p, --port PORT` | 监听端口 `PORT`（`0` 表示选择空闲端口）。 |
| `-s, --session SESSION` | 将转发的区块保留在会话 `SESSION` 中。 |

### `rex forward ssh-agent`

将当前机器的 SSH 代理转发到某个会话的终端。

将当前机器的 SSH 代理转发到某个会话中的终端，使那里的 `ssh` 和 `git` 可以在私钥不离开本机的情况下使用你的密钥。它类似于 `ssh -A`。

每个 Rex 终端都有自己的 `SSH_AUTH_SOCK`。当 `rex forward ssh-agent` 运行时，该套接字在该会话的所有终端（包括已经打开的终端）中都会指向你的代理。你不需要重启 shell 或在其中设置任何变量。命令停止后，终端会恢复使用服务端所在机器的代理（如果有）。

所转发的代理是运行该命令时 `SSH_AUTH_SOCK` 指定的代理。使用 `--agent` 可转发其他套接字，例如 `gpg-agent` 的 ssh 套接字。

该转发是通过 `--session` 选定（或默认）会话中的一个隧道区块，仅该会话中的终端会使用它。被移动到另一个会话的窗口中的终端，从移动起会使用新会话的代理。`rex forward ls` 会列出该转发，`rex forward close` 会停止它。

`rex forward ssh-agent` 与 `rex forward new` 一样在前台运行，直到被中断。如果它被强行终止，会话中的程序会发现代理没有响应，直到你再次运行该命令（会接管原有转发）或使用 `rex forward close` 关闭它。一个会话同一时间只能有一个被转发的代理，最新启动的会生效：从本机或其他机器运行第二个 `rex forward ssh-agent` 会替换第一个，前者随即停止。

与 `ssh -A` 一样，任何能以服务端运行账户身份行事的人在转发期间都可以使用你的代理，但无法读取你的私钥。

如果某个 shell 配置文件自行设置了 `SSH_AUTH_SOCK`，它会覆盖终端自带的设置，转发将无法到达该 shell。本机和服务端都不能是 Windows 系统。

| 选项 | 说明 |
| --- | --- |
| `--agent PATH` | 转发监听在套接字 `PATH` 上的代理，而不是 `SSH_AUTH_SOCK` 指定的代理。 |
| `-s, --session SESSION` | 将代理转发到会话 `SESSION` 中的终端。 |

### `rex forward ls`

列出转发。

列出某个会话中的转发。

`STATE` 的取值为：当承载该转发的客户端处于连接状态时为 `active`；当客户端断开但可能恢复连接时为 `away`；当不再有任何客户端承载它（例如其 `rex forward new` 被强行终止）时为 `orphaned`。在服务端监听的孤儿转发仍会占用其端口或套接字，并立即断开每个传入连接，因此 `rex forward ls` 会对孤儿转发发出警告。请使用 `rex forward close` 关闭它们。

`DIRECTION` 显示转发在哪里监听以及从哪里连接：`client -> server` 是 `-L` 转发，`server -> client` 是 `-R` 转发。`LISTEN` 和 `CONNECT` 各自显示地址和端口，或 Unix 套接字的路径。客户端未上报的字段显示为 `-`。

| 选项 | 说明 |
| --- | --- |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |
| `-A, --all` | 列出所有会话中的转发。 |
| `--json` | 以 JSON 格式输出转发列表。 |
| `-q, --quiet` | 仅打印 ID，每行一个。 |
| `--short` | 显示短 ID（`--short=false` 显示完整 ID）。默认为 `true`。 |

### `rex forward close [FORWARD...]`

关闭转发。

传入 `rex forward ls` 显示的转发 ID。使用 `--orphaned` 可关闭会话中的所有孤儿转发，或使用 `--all` 关闭所有转发。

| 选项 | 说明 |
| --- | --- |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |
| `--orphaned` | 关闭会话中的所有孤儿转发。 |
| `--all` | 关闭会话中的所有转发。 |

## 布局 {#layout}

### `rex focus TARGET|DIRECTION`

聚焦一个区块或窗口。

方向 `left`、`right`、`up` 和 `down` 按位置在区块之间移动。`next` 和 `prev` 按布局顺序在区块之间移动。焦点到达布局边缘或顺序末尾时会停止。使用 `--wrap` 可从另一端循环继续。

目标可以是区块或窗口的 ID、标签或 ID 后缀。正整数会按从 1 开始的位置选择窗口。如果目标同时匹配到一个区块和一个窗口，请使用完整 ID 来选择预期资源。

| 选项 | 说明 |
| --- | --- |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |
| `-w, --window WINDOW` | 使用窗口 `WINDOW`。 |
| `--wrap` | 到达边缘时从另一侧循环继续。 |

```sh
rex focus left
rex focus left --wrap
rex focus next --wrap
rex focus 2
rex focus logs
rex focus -s build editor
```

### `rex zoom [BLOCK]`

缩放一个区块以填满其窗口。

缩放仅改变区块的显示方式，不会改变底层窗口布局。不指定 `--on` 或 `--off` 时，命令会切换当前的缩放状态。使用 `--on` 或 `--off` 可显式设置状态。

`BLOCK` 可以作为位置参数或通过 `--block` 传入。如果省略 `BLOCK`，当 `REX_BLOCK` 指向存活的区块时 Rex 会使用它；否则使用默认窗口中当前聚焦的区块。

| 选项 | 说明 |
| --- | --- |
| `-b, --block BLOCK` | 选择区块 `BLOCK`。 |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |
| `-w, --window WINDOW` | 使用窗口 `WINDOW`。 |
| `--on` | 启用缩放。 |
| `--off` | 禁用缩放。 |

```sh
rex zoom
rex zoom --off
rex zoom -b logs --on
```

### `rex move [BLOCK] DIRECTION ANCHOR`

将一个区块移动到另一个区块旁边。

将一个区块移动到锚点区块旁边。

`DIRECTION` 指定 `BLOCK` 相对于 `ANCHOR` 的新位置，必须是 `right`、`left`、`above` 或 `below`。两个区块可以位于不同窗口中，但都必须可见且属于同一会话。

如果省略 `BLOCK`，当 `REX_BLOCK` 指向可见区块时 Rex 会使用它；否则使用默认窗口中当前聚焦的区块。`--ratio` 选项设置新分屏中分配给 `BLOCK` 的百分比。`PCT` 必须介于 1 到 99 之间。

如果某个区块标签恰好也是方向词，请使用其完整区块 ID 或十六进制 ID 后缀来指定。

| 选项 | 说明 |
| --- | --- |
| `--ratio PCT` | 将分屏的百分之 `PCT` 分配给被移动的区块。默认为 `50`。 |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |
| `-w, --window WINDOW` | 使用窗口 `WINDOW`。 |

```sh
rex move below editor
rex move logs right editor --ratio 30
rex move c2a9f3 above 1bc2a9 -s work
```

### `rex swap BLOCK OTHER`

交换两个区块。

交换两个可见区块的布局位置。

这两个区块可以位于不同窗口中，但必须属于同一会话。Rex 会在修改布局之前先解析两个区块参数。周围的布局保持不变。

| 选项 | 说明 |
| --- | --- |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |
| `-w, --window WINDOW` | 使用窗口 `WINDOW`。 |

```sh
rex swap editor logs
rex swap c2a9f3 1bc2a9
```

### `rex resize [BLOCK]`

调整区块大小。

## 资源 {#resources}

### `rex session`

管理会话。

### `rex session new [LABEL] [-- COMMAND...]`

创建一个包含单个窗口及单个终端的会话，并打印该会话的 ID。

该终端会运行你的 shell；如果在 `--` 后指定了 `COMMAND`，则会运行 `COMMAND`。`COMMAND` 会通过你的登录 shell 环境运行，但不会加载其交互式配置。使用 `--interactive` 可同时读取交互式配置，使用 `--shell` 可指定其他 shell，或使用 `--shell=none` 直接启动 `COMMAND`。

使用 `--host` 时，终端会在该服务端的另一台主机上运行，但会话及其窗口仍归属于当前服务端。`HOST` 是服务端主机列表中的标签，或是主机的完整 ID。如果服务端没有该主机，错误信息会列出它拥有的主机。这与 `--server` 不同，后者会在另一台服务端上创建会话。

| 选项 | 说明 |
| --- | --- |
| `-H, --host HOST` | 在 `HOST` 上运行该区块，`HOST` 为服务端主机之一，可指定标签或 ID。 |
| `-c, --cwd DIR` | 在目录 `DIR` 中启动终端。 |
| `--keep-open` | 在命令退出后保持终端打开。 |
| `--shell SHELL` | 通过 `SHELL` 的登录环境运行 `COMMAND`（`none` 表示直接启动）。 |
| `--interactive` | 同时读取 shell 的交互式启动文件，例如 `~/.zshrc`。 |
| `--env NAME` | 设置 `NAME=VALUE`，或从当前 shell 复制 `NAME`（可重复指定；会随终端保存，请勿用于敏感机密）。 |
| `--window LABEL` | 将第一个窗口标记为 `LABEL`。 |
| `--json` | 以 JSON 格式输出创建的会话。 |

```sh
rex new
rex new work
rex new build --cwd ~/src/app -- make
rex new render --host studio
```

### `rex session ls`

列出会话。

| 选项 | 说明 |
| --- | --- |
| `--json` | 以 JSON 格式输出会话列表。 |
| `-q, --quiet` | 仅打印 ID，每行一个。 |
| `--short` | 显示短 ID（`--short=false` 显示完整 ID）。默认为 `true`。 |

### `rex session inspect [SESSION]`

检查会话详情。

显示某个会话以及附着于其上的客户端。

如果省略 `SESSION`，当 `REX_BLOCK` 可用时 Rex 会使用包含 `REX_BLOCK` 的会话；否则使用 `REX_SESSION` 指定的会话，或者在仅有一个会话时使用该会话。

| 选项 | 说明 |
| --- | --- |
| `--json` | 以 JSON 格式输出会话信息。 |

### `rex session rename [SESSION] LABEL`

重命名会话。

将会话的标签修改为 `LABEL`。

如果省略 `SESSION`，当 `REX_BLOCK` 可用时 Rex 会使用包含 `REX_BLOCK` 的会话；否则使用 `REX_SESSION` 指定的会话，或者在仅有一个会话时使用该会话。

### `rex session move [SESSION] (--before S | --after S | --index N)`

将会话移动到会话顺序中的新位置。

会话顺序即 `session ls` 打印的顺序。`SESSION`、`--before` 和 `--after` 通过标签或 ID 来指定会话，而不是按其在顺序中的位置。

`--before`、`--after` 和 `--index` 必须恰好指定一个。位置从 1 开始计数。超出末尾的索引会将会话移至末尾。将会话移动到其当前所在位置不会执行任何操作并直接成功。

如果省略 `SESSION`，当 `REX_BLOCK` 可用时 Rex 会使用包含 `REX_BLOCK` 的会话；否则使用 `REX_SESSION` 指定的会话，或者在仅有一个会话时使用该会话。

| 选项 | 说明 |
| --- | --- |
| `--before S` | 紧靠会话 `S` 之前移动。 |
| `--after S` | 紧靠会话 `S` 之后移动。 |
| `--index N` | 移动到从 1 开始的位置 `N`。 |

```sh
rex session move logs --before work
rex session move build --after logs
rex session move --index 1
rex session move build --index 99
```

### `rex session kill SESSION...`

终止会话。

结束会话以及其中运行的所有程序。

`SESSION` 是会话的标签、ID 或 ID 后缀。Rex 会在结束任何会话之前先查找所有指定会话，因此拼错名称不会产生任何改动。

```sh
rex kill work
rex kill build logs
```

### `rex window`

管理窗口。

### `rex window new [-s SESSION] [LABEL] [-- COMMAND...]`

在选定会话中创建一个窗口。新窗口默认成为活动窗口。使用 `--focus=false` 可保持当前活动窗口和聚焦区块不变。如果会话没有活动窗口，即使传入 `--focus=false`，新窗口也会成为活动窗口。

使用 `--host` 时，窗口的终端会在该服务端的另一台主机上运行，但窗口仍位于选定会话中。`HOST` 是服务端主机列表中的标签，或是主机的完整 ID。如果服务端没有该主机，错误信息会列出它拥有的主机。

| 选项 | 说明 |
| --- | --- |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |
| `-H, --host HOST` | 在 `HOST` 上运行该区块，`HOST` 为服务端主机之一，可指定标签或 ID。 |
| `-c, --cwd DIR` | 在目录 `DIR` 中启动终端。 |
| `--keep-open` | 在命令退出后保持终端打开。 |
| `--shell SHELL` | 通过 `SHELL` 的登录环境运行 `COMMAND`（`none` 表示直接启动）。 |
| `--interactive` | 同时读取 shell 的交互式启动文件，例如 `~/.zshrc`。 |
| `--env NAME` | 设置 `NAME=VALUE`，或从当前 shell 复制 `NAME`（可重复指定；会随终端保存，请勿用于敏感机密）。 |
| `--focus` | 使新窗口成为活动窗口（`--focus=false` 保持当前窗口不变）。默认为 `true`。 |
| `--json` | 以 JSON 格式输出创建的窗口。 |

```sh
rex window new
rex window new logs -- tail -f app.log
rex window new logs --focus=false -- tail -f app.log
rex window new -s build tests
rex window new render --host studio
```

### `rex window ls`

列出窗口。

| 选项 | 说明 |
| --- | --- |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |
| `-A, --all` | 列出所有会话中的窗口。 |
| `--json` | 以 JSON 格式输出窗口列表。 |
| `-q, --quiet` | 仅打印 ID，每行一个。 |
| `--short` | 显示短 ID（`--short=false` 显示完整 ID）。默认为 `true`。 |

### `rex window inspect [WINDOW]`

检查窗口详情。

显示某个窗口的详细信息。

如果省略 `WINDOW`，当 `REX_BLOCK` 可用时 Rex 会使用包含 `REX_BLOCK` 的窗口；否则使用默认会话中的活动窗口。

| 选项 | 说明 |
| --- | --- |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |
| `--json` | 以 JSON 格式输出窗口信息。 |

### `rex window focus [WINDOW|next|prev]`

通过 ID、标签、位置或 ID 后缀聚焦窗口。

如果省略 `WINDOW`，当 `REX_BLOCK` 可用时聚焦包含 `REX_BLOCK` 的窗口；否则聚焦默认会话中的活动窗口。使用 `next` 或 `prev` 可按窗口顺序移动。

| 选项 | 说明 |
| --- | --- |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |
| `--wrap` | 在末尾处循环切换 `next` 和 `prev`。 |

### `rex window move [WINDOW] (--before W | --after W | --index N | --to SESSION) [-s SESSION]`

在窗口所属会话的窗口顺序内移动窗口，或将其移动到另一个会话。

在同一会话内，`--before`、`--after` 和 `--index` 必须恰好指定一个。窗口位置与 `window ls` 显示的顺序一致，从 1 开始编号。超出末尾的索引会将窗口移至末尾。

使用 `--to` 时，窗口会移动到 `SESSION`。除非同时用 `--before`、`--after` 或 `--index` 指定位置，否则窗口会放在目标会话的末尾。添加 `--focus` 可使其成为目标会话中的活动窗口。

如果省略 `WINDOW`，当 `REX_BLOCK` 可用时 Rex 会使用包含 `REX_BLOCK` 的窗口；否则使用默认会话中的活动窗口。

| 选项 | 说明 |
| --- | --- |
| `--before W` | 紧靠窗口 `W` 之前移动。 |
| `--after W` | 紧靠窗口 `W` 之后移动。 |
| `--index N` | 移动到从 1 开始的位置 `N`。 |
| `--to SESSION` | 移动到 `SESSION`，并保持窗口中的区块继续运行。 |
| `--focus` | 与 `--to` 配合使用，使窗口在新会话中成为活动窗口。 |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |

```sh
rex window move logs --before editor
rex window move 3 --after 1
rex window move --index 1
rex window move -s work build --index 99
rex window move logs --to ops
rex window move -s work build --to ops --before deploy --focus
```

### `rex window rename [WINDOW] LABEL`

重命名窗口。

将窗口的标签修改为 `LABEL`。

如果省略 `WINDOW`，当 `REX_BLOCK` 可用时 Rex 会使用包含 `REX_BLOCK` 的窗口；否则使用默认会话中的活动窗口。

| 选项 | 说明 |
| --- | --- |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |

### `rex window close WINDOW...`

关闭窗口。

| 选项 | 说明 |
| --- | --- |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |

### `rex block`

管理区块。

### `rex block new [flags] FLAVOR [OPTIONS]`

创建一个 `FLAVOR` 类型的区块。

`FLAVOR` 是来自 `rex block types` 的完整风味（flavor）名称，例如 `com.superlogical.terminal.shell`。`OPTIONS` 是该类型接受的设置，格式为 JSON 对象。可以直接传入对象，或用 `@path` 从文件读取，或用 `-` 从 stdin 读取。省略 `OPTIONS` 时，创建器使用默认值。`rex block types --json` 会显示每种类型接受的选项。

默认情况下，Rex 会拆分当前聚焦的区块，并将新区块放在其右侧。使用 `-b` `BLOCK` 可选择其他锚点，使用 `--split` 可选择其他方向。使用 `--focus=false` 可保持当前焦点不变。Rex 会打印新区块的 ID，或在指定 `--json` 时输出服务端的完整响应。

使用 `--host` 时，该区块会在服务端的另一台主机上运行，但仍显示在当前会话中。`HOST` 是服务端主机列表中的标签，或是主机的完整 ID。该主机自身必须提供 `FLAVOR`。`rex -S HOST block types` 会列出该主机提供的类型。

如需创建终端，请改用 `rex split`。它会在你的当前目录中启动 shell，并接受终端专属选项，如 `--cwd` 和 `--env`。`rex block new` 只会发送你提供的 `OPTIONS`，因此更偏底层和进阶。

| 选项 | 说明 |
| --- | --- |
| `--split DIRECTION` | 将新区块放在锚点的 `DIRECTION` 方向（`right`、`left`、`above` 或 `below`）。默认为 `right`。 |
| `--ratio PCT` | 将分屏的百分之 `PCT` 分配给新区块。默认为 `50`。 |
| `-b, --block BLOCK` | 使用 `BLOCK` 作为分屏锚点（默认为当前聚焦的区块）。 |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |
| `-w, --window WINDOW` | 使用窗口 `WINDOW`。 |
| `-H, --host HOST` | 在 `HOST` 上运行该区块，`HOST` 为服务端主机之一，可指定标签或 ID。 |
| `--label TEXT` | 将新区块的标签设置为 `TEXT`。 |
| `--focus` | 聚焦新区块。默认为 `true`。 |
| `--json` | 以 JSON 格式输出创建结果。 |

```sh
rex block new com.example.notes.page
rex block new com.example.notes.page '{"file":"todo.md"}'
rex block new --split=below --ratio 30 com.example.notes.page @notes.json
rex block new -b editor --split=left --label notes com.example.notes.page
rex block new --host studio com.example.notes.page
```

### `rex block ls`

列出区块。

列出某个会话中的区块，包括不属于任何窗口的区块。

| 选项 | 说明 |
| --- | --- |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |
| `-w, --window WINDOW` | 使用窗口 `WINDOW`。 |
| `-A, --all` | 列出所有会话中的区块。 |
| `-H, --host HOST` | 仅列出在 `HOST` 上运行的区块，`HOST` 为服务端主机之一，可指定标签或 ID。 |
| `--local` | 仅列出在服务端本机上运行的区块。 |
| `--json` | 以 JSON 格式输出区块列表。 |
| `-q, --quiet` | 仅打印 ID，每行一个。 |
| `--short` | 显示短 ID（`--short=false` 显示完整 ID）。默认为 `true`。 |

### `rex block inspect [BLOCK]`

检查区块详情。

显示区块的详细信息，包括它所提供的操作和方法。

操作是指你可以在该区块中执行的动作。操作列表包含以下列：

  `ACTION`  按类别分组的操作标题   `KEYS`    执行该操作的按键，包括 `init.lua` 中的更改   `NAME`    用于 `rex.bind` 和 `rex do` 的名称，如有则后跟按键传入的参数   `STATE`   已开启的设置显示为 `"on"`，操作被禁用时显示原因，或显示 `"does not apply now"`

如果 `STATE` 列没有任何内容可显示，Rex 会省略该列。部分区块（例如终端）不会报告状态。

如需调用其中某个方法，请使用 `rex block call`。

如果省略 `BLOCK`，当 `REX_BLOCK` 指向存活的区块时 Rex 会使用它；否则使用默认窗口中当前聚焦的区块。

| 选项 | 说明 |
| --- | --- |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |
| `-w, --window WINDOW` | 使用窗口 `WINDOW`。 |
| `--json` | 以 JSON 格式输出区块信息。 |

### `rex block focus [BLOCK]`

通过 ID、标签或 ID 后缀聚焦区块。

如果省略 `BLOCK`，当 `REX_BLOCK` 可用时聚焦它指定的区块；否则聚焦默认窗口中的当前区块。

| 选项 | 说明 |
| --- | --- |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |
| `-w, --window WINDOW` | 使用窗口 `WINDOW`。 |

### `rex block types`

列出区块类型。

| 选项 | 说明 |
| --- | --- |
| `--json` | 以 JSON 格式输出区块类型。 |

### `rex block send [TEXT]`

向终端发送输入。

`TEXT` 会按原样发送，不附加换行符。如果省略 `TEXT`，Rex 会发送从 stdin 读取的内容。

使用 `--submit` 可运行命令或提交提示词。Rex 会将粘贴 `TEXT` 与按下回车合并为单次输入，因此中间不会插入其他内容。这在 shell 以及将长输入视为粘贴的程序（如编程智能体）中都有效。Rex 会先移除 `TEXT` 末尾的一个换行符，因此从 stdin 管道传入的一行只会被提交一次。

如果省略 `--block`，当 `REX_BLOCK` 指向一个存活的区块时 Rex 会使用它；否则使用默认窗口中当前聚焦的区块。

| 选项 | 说明 |
| --- | --- |
| `-b, --block BLOCK` | 发送到区块 `BLOCK`。 |
| `--submit` | 粘贴 `TEXT`，然后按下回车键。 |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |
| `-w, --window WINDOW` | 使用窗口 `WINDOW`。 |

```sh
rex send --submit 'make test'
rex send --submit -b agent "$(cat prompt.txt)"
printf 'make\n' | rex send --submit -b build
rex send -b logs $'\003'
printf 'y\n' | rex send
rex send -s build -w 2 'ls'
```

### `rex block send-key KEY...`

向终端发送按键操作。

每个 `KEY` 使用 Rex 的按键绑定语法。使用 `+` 连接修饰键，例如 `ctrl+c` 或 `shift+left`。像 `[Slash]` 这样用方括号括起来的名称用于选择物理按键。默认情况下，Rex 会为每个键依次发送按下和释放事件。使用 `--action` 可改为只发送单一动作。

由于 `send-key` 不会接收物理键盘输入，Rex 会使用美式键盘布局来解释可打印按键。在其他键盘布局下，生成的文本和物理按键可能有所不同。当需要精确文本时，请使用 `rex send`。

| 选项 | 说明 |
| --- | --- |
| `-b, --block BLOCK` | 发送到区块 `BLOCK`。 |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |
| `-w, --window WINDOW` | 使用窗口 `WINDOW`。 |
| `--action ACTION` | 对每个键只发送一个 `ACTION`：`press`、`release` 或 `repeat`。 |

```sh
rex send-key enter
rex send-key ctrl+c
rex send-key -b logs ctrl+c
rex send-key shift+left shift+left
rex send-key --action release ctrl+[KeyQ]
```

### `rex block capture`

打印终端的屏幕内容和回滚缓冲区。

打印任何包含终端的区块的屏幕内容和回滚缓冲区。

省略 `--block` 时，当 `REX_BLOCK` 指向一个存活的区块时 Rex 会使用它；否则使用默认窗口中当前聚焦的区块。默认格式为文本（`text`）。HTML 保留渲染样式。VT 保留终端控制序列。输出始终以换行符结尾。

每个终端保留约 64 MiB 的回滚缓冲区。在 80 列宽下大约是 100,000 行纯文本；在更宽的终端中或带有样式输出时行数会更少。达到上限后，最早的行会被丢弃。

| 选项 | 说明 |
| --- | --- |
| `-b, --block BLOCK` | 选择区块 `BLOCK`。 |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |
| `-w, --window WINDOW` | 使用窗口 `WINDOW`。 |
| `--format FORMAT` | 输出格式 `FORMAT`：`text`、`html` 或 `vt`。默认为 `text`。 |
| `--trim` | 移除末尾的空行。 |
| `--unwrap` | 合并软换行的行。 |

```sh
rex block capture
rex block capture -b logs --trim > screen.txt
rex block capture --format=html > screen.html
rex block capture -s build -w 2
```

### `rex block zoom [BLOCK]`

缩放一个区块以填满其窗口。

缩放仅改变区块的显示方式，不会改变底层窗口布局。不指定 `--on` 或 `--off` 时，命令会切换当前的缩放状态。使用 `--on` 或 `--off` 可显式设置状态。

`BLOCK` 可以作为位置参数或通过 `--block` 传入。如果省略 `BLOCK`，当 `REX_BLOCK` 指向存活的区块时 Rex 会使用它；否则使用默认窗口中当前聚焦的区块。

| 选项 | 说明 |
| --- | --- |
| `-b, --block BLOCK` | 选择区块 `BLOCK`。 |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |
| `-w, --window WINDOW` | 使用窗口 `WINDOW`。 |
| `--on` | 启用缩放。 |
| `--off` | 禁用缩放。 |

```sh
rex block zoom
rex block zoom --off
rex block zoom -b logs --on
```

### `rex block move [BLOCK] DIRECTION ANCHOR`

将一个区块移动到另一个区块旁边。

将一个区块移动到锚点区块旁边。

`DIRECTION` 指定 `BLOCK` 相对于 `ANCHOR` 的新位置，必须是 `right`、`left`、`above` 或 `below`。两个区块可以位于不同窗口中，但都必须可见且属于同一会话。

如果省略 `BLOCK`，当 `REX_BLOCK` 指向可见区块时 Rex 会使用它；否则使用默认窗口中当前聚焦的区块。`--ratio` 选项设置新分屏中分配给 `BLOCK` 的百分比。`PCT` 必须介于 1 到 99 之间。

如果某个区块标签恰好也是方向词，请使用其完整区块 ID 或十六进制 ID 后缀来指定。

| 选项 | 说明 |
| --- | --- |
| `--ratio PCT` | 将分屏的百分之 `PCT` 分配给被移动的区块。默认为 `50`。 |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |
| `-w, --window WINDOW` | 使用窗口 `WINDOW`。 |

```sh
rex block move below editor
rex block move logs right editor --ratio 30
rex block move c2a9f3 above 1bc2a9 -s work
```

### `rex block swap BLOCK OTHER`

交换两个区块。

交换两个可见区块的布局位置。

这两个区块可以位于不同窗口中，但必须属于同一会话。Rex 会在修改布局之前先解析两个区块参数。周围的布局保持不变。

| 选项 | 说明 |
| --- | --- |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |
| `-w, --window WINDOW` | 使用窗口 `WINDOW`。 |

```sh
rex block swap editor logs
rex block swap c2a9f3 1bc2a9
```

### `rex block stream BLOCK [DATA_REF]`

流式传输区块数据。

### `rex block call METHOD [ARGS]`

调用区块方法。

调用由区块暴露的方法。

使用 `rex block inspect` 列出方法，使用 `rex block inspect --json` 查看它们的 schema。

`METHOD` 是区块的方法名称。`ARGS` 必须是 JSON 对象。可以直接传入对象，或用 `@path` 从文件读取，或用 `-` 从 stdin 读取。省略 `ARGS` 时，请求不发送参数。

省略 `--block` 时，当 `REX_BLOCK` 指向一个存活的区块时 Rex 会使用它；否则使用默认窗口中当前聚焦的区块。

方法返回结果为 JSON。写入终端的输出使用两个空格缩进；重定向输出时保持为单行，以便在脚本中使用。

| 选项 | 说明 |
| --- | --- |
| `-b, --block BLOCK` | 选择区块 `BLOCK`。 |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |
| `-w, --window WINDOW` | 使用窗口 `WINDOW`。 |

```sh
rex block call process
rex block call -b c2a9f3 write '{"data":"ls\n"}'
rex block call -b logs format @request.json
echo '{"format":"text","trim":true}' | rex block call format -
```

### `rex block rename [BLOCK] LABEL`

重命名区块。

将区块的标签修改为 `LABEL`。

如果省略 `BLOCK`，当 `REX_BLOCK` 指向一个存活的区块时 Rex 会使用它；否则使用默认窗口中当前聚焦的区块。

| 选项 | 说明 |
| --- | --- |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |
| `-w, --window WINDOW` | 使用窗口 `WINDOW`。 |

### `rex block close BLOCK...`

关闭区块。

| 选项 | 说明 |
| --- | --- |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |
| `-w, --window WINDOW` | 使用窗口 `WINDOW`。 |

### `rex client`

管理客户端。

查看连接到服务端的客户端。

客户端是指连接到服务端的某个程序，例如 `Rex.app` 或本命令。每个客户端在连接时都会表明自己的身份，用户也可以为它指定一个标签。

### `rex client ls`

列出客户端。

列出连接到服务端的客户端。

每个客户端在连接时都会表明自己的身份。标签是用户赋予的名称，两个客户端可以共用同一标签。命令行客户端（如本命令）默认隐藏，除非传入 `--all`。使用 `--json` 时，输出为服务端的完整响应，包括命令行客户端。使用 `-s` 可仅列出附着于某个会话的客户端。

| 选项 | 说明 |
| --- | --- |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |
| `--all` | 包含命令行客户端。 |
| `--json` | 以 JSON 格式输出客户端列表。 |
| `-q, --quiet` | 仅打印 ID，每行一个。 |
| `--short` | 显示短 ID（`--short=false` 显示完整 ID）。默认为 `true`。 |

```sh
rex client ls
rex client ls -s work
rex client ls --all
rex client ls -q
```

### `rex client inspect [CLIENT]`

检查客户端详情。

显示某个客户端及其提供的操作。

`CLIENT` 是客户端 ID、标签或 ID 后缀。未指定 `CLIENT` 时，由 `-C` 或 `REX_CLIENT` 指定；否则在恰好只连接了一个应用客户端时使用该客户端。

| 选项 | 说明 |
| --- | --- |
| `--json` | 以 JSON 格式输出客户端及其操作。 |

```sh
rex client inspect studio
rex client inspect 3f9a
rex client inspect --json
```


## 自动化 {#automation}

### `rex events`

实时流式输出服务端事件。

不指定 `--session` 时，`events` 会跟踪整个服务端的会话创建、移除、状态变更和服务端连接状态。使用 `--session` 可跟踪单个会话，包括其区块发出的自定义事件。使用 `--all` 可跟踪所有服务端事件，包括客户端的加入、离开和变更。

默认格式为每个事件输出一行人类可读的文本。使用 `--json` 时，每行包含服务端发送的同一事件 JSON 对象，压缩为单行。每个事件后都会刷新输出缓冲区，因此管道可以在事件到达时立即处理。

该命令会一直运行直到被中断或服务端断开连接。`--timeout` 仅限制建立连接和启动事件流的时间，不限制事件流持续多久。

| 选项 | 说明 |
| --- | --- |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |
| `--all` | 跟踪所有服务端事件，包括客户端的加入、离开和变更。 |
| `--json` | 以换行分隔的 JSON 格式输出事件。 |

```sh
rex events
rex events -s build
rex events --all
rex events --json | jq -c 'select(.type == "session_created")'
```

### `rex wait TARGET`

等待一个区块、窗口或会话结束。

目标可以是 ID、标签、ID 后缀或窗口从 1 开始的位置。如果目标匹配到多个资源，请使用完整 ID。

对于终端区块，`wait` 会返回子进程的退出状态码。它不会等待区块本身关闭，因此也适用于使用 `--keep-open` 创建的终端。

如果终端在报告子进程退出之前就已关闭，`wait` 会返回 `1`。刚好在 `wait` 启动时关闭的区块也会返回 `1`，因为 Rex 已无法判断它是什么类型的区块。在 `wait` 启动时已经关闭的目标会被报告为未找到，状态码为 `3`。

如果 Rex 无法确定终端子进程的退出状态码，`wait` 会返回 `1`。高于 `255` 的状态码会对 `256` 取模以符合 shell 行为。子进程的状态码会原样返回，即使它与 Rex 自身的错误码重合（例如 `2` 表示命令行参数错误）。使用 `--json` 时，命令行参数错误不会向 stdout 输出任何内容，而子进程退出会输出其 payload。

等待其他任何区块、窗口或会话时，会在该资源关闭或销毁后成功返回。

默认情况下，`wait` 会一直运行直到目标结束或服务端断开连接。使用 `--for` 可限制等待时间。全局 `--timeout` 仍限制建立连接和单个 API 请求，但不限制事件传递。使用 `--json` 时，命令会将结束等待的 payload 输出为单行 JSON。

| 选项 | 说明 |
| --- | --- |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |
| `-w, --window WINDOW` | 使用窗口 `WINDOW`。 |
| `--for DURATION` | 在经过 `DURATION` 后放弃等待。 |
| `--json` | 以 JSON 格式输出终止时的 payload。 |

```sh
rex wait c2a9f3
rex wait build
rex wait 2 -s work
rex wait --for 10m $B || echo timed out
```

### `rex api`

查看和调用服务端 API。

查看和调用服务端控制 API 暴露的方法。

使用 `call` 按名称运行方法。使用 `list` 发现已连接服务端暴露的方法（包括区块创建器提供的方法）。使用 `describe` 阅读单个方法的 schema、示例和校验规则。

```sh
rex api call server.status
rex api call -s work session.view
rex api list
rex api describe session.new_split
```

### `rex api call METHOD [ARGS]`

调用服务端 API 方法。

调用服务端控制 API 暴露的单个方法。

`METHOD` 是 API 方法名称，例如 `server.status`。`ARGS` 必须是 JSON 对象。可以直接传入对象，或用 `@path` 从文件读取，或用 `-` 从 stdin 读取。省略 `ARGS` 时，请求不发送参数。

接收 `session_id` 的方法要求连接先附着到该会话。使用 `--session` 可通过 ID 或标签解析会话并在请求前附着。如果 `ARGS` 中缺少 `session_id`，命令会自动补全；如果 `ARGS` 中已包含 `session_id`，会保留该值且必须与选定会话一致。不指定 `--session` 时，`ARGS` 顶层的 `session_id` 会用于附着。

方法返回结果为 JSON。写入终端的输出使用两个空格缩进；重定向输出时保持为单行，以便在脚本中使用。

| 选项 | 说明 |
| --- | --- |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |

```sh
rex api call server.status
rex api call -s work session.view | jq '.windows | length'
rex api call session.create @layout.json
echo '{"label":"x"}' | rex api call session.create -
```

### `rex api list`

列出服务端 API 方法。

列出已连接服务端暴露的方法。

默认输出会用两个独立的表格分别显示常规 API 方法和区块创建器提供的方法。使用 `--quiet` 可仅打印方法名称，每行一个。使用 `--json` 可打印服务端返回的完整帮助文档。

| 选项 | 说明 |
| --- | --- |
| `-q, --quiet` | 仅打印方法名称。 |
| `--json` | 以 JSON 格式输出 API 帮助文档。 |

### `rex api describe METHOD`

描述服务端 API 方法。

描述已连接服务端暴露的单个方法。

默认输出包含该方法的说明以及所有可用的 schema、示例和校验规则。使用 `--json` 可打印服务端帮助文档中该方法的条目。

| 选项 | 说明 |
| --- | --- |
| `--json` | 以 JSON 格式输出方法描述。 |

### `rex actions`

列出客户端或服务端提供的操作。

列出客户端或服务端提供的操作。

使用 `-C` 或 `REX_CLIENT` 时，会列出该客户端最近一次向服务端报告的操作列表。否则，会列出服务端提供的操作：先是 `init.lua` 中通过 `rex.action` 定义的操作，随后是每个区块类型的操作。按键绑定可以引用这两个列表中的任意操作。

`KEYS` 列列出执行每个操作的按键，包括 `init.lua` 中的更改。如果按键会传入参数，参数会跟在按键后面。区块操作的按键仅在该类型的区块获得焦点时生效。

使用 `-C` 时不会显示 `KEYS` 列，因为服务端不会报告客户端使用了哪些按键。如需查看 `init.lua` 绑定的按键，请使用 `rex keymap`。

`ARGS` 列列出每个操作的参数。后面带有 `?` 的参数是可选参数。

| 选项 | 说明 |
| --- | --- |
| `--json` | 以 JSON 格式输出操作列表。 |

```sh
rex actions
rex -C studio actions
rex actions --json
```

## 服务端 {#server}

### `rex server`

管理 Rex 服务端。

### `rex server run`

在前台运行服务端。

在前台运行 Rex 服务端，直到被停止。

`Ctrl+C`、`SIGTERM` 和 `rex server stop` 都会在服务端保存会话后结束它。

在 Unix 上，`SIGHUP` 的行为取决于服务端的运行方式。在终端中运行的服务端会保存并停止，因为关闭终端会发送 `SIGHUP`。没有终端的服务端（例如由 `systemd`、`launchd` 或容器运行时启动的）会记录该信号并继续运行。在 `nohup` 下启动的服务端会继续忽略该信号。由 `rex server start` 启动的服务端则会重新打开其日志文件。请参阅 `rex server logs --help`。

如果不再有任何程序读取服务端的输出（例如终端关闭导致 `tee` 退出或 SSH 连接断开），服务端仍会继续运行，但其日志行会丢失。请使用 `rex server stop` 停止它。

| 选项 | 说明 |
| --- | --- |
| `--listen ENDPOINT` | 监听 `ENDPOINT`（默认为本地 Rex Unix 套接字，在 Windows 上为 Rex 命名管道）。 |
| `--extra-listen ENDPOINT` | 额外监听 `unix`、`http`、`tailnet`、`tailnet-serve` 或 `login-server` 类型的 `ENDPOINT`（可重复指定；Windows 上不支持 `tailnet-serve` 和 `login-server`）。网络插件 `rex-net-foo` 会为其他 scheme（如 `foo://...`）提供 `ENDPOINT` 服务。 |
| `--socket-mode MODE` | 将 Unix 套接字权限设置为 `MODE`，仅允许所有者和组权限位（默认 `0600`，Windows 上不可用）。 |
| `--allow-anonymous` | 允许匿名调用者访问纯 TCP 监听器（每个连接都将获得完全访问权限）。 |
| `--tailnet-allow-identified` | 允许通过主机 `tailscaled` 识别出的所有调用者（默认仅节点所有者）。 |
| `--tailscaled-socket PATH` | 使用位于 `PATH` 的 `tailscaled` LocalAPI 套接字（默认使用平台默认套接字）。 |
| `--tailscale-allow-tailnet-members` | 允许 ACL 许可的任何 tailnet 成员访问 Rex。 |
| `--exit-empty` | 当没有会话和控制连接时自动停止。 |
| `--websocket-origin-pattern PATTERN` | 允许来自跨域 `PATTERN` 的浏览器 WebSocket 连接（可重复指定）。 |
| `--state-dir DIR` | 将持久化服务端状态保存在 `DIR` 下。 |
| `--restore` | 恢复已保存的会话（`false` 表示不恢复且不保存任何会话）。默认为 `true`。 |
| `--no-fs` | 不加载 `fs` 区块，使客户端无法使用 `rex cp` 与本机互传文件。 |
| `--config PATH` | 读取 `PATH` 处的配置文件（默认为 `REX_CONFIG`，否则为配置目录下的 `rex/init.lua`）。 |
| `--max-sessions N` | 服务端达到 `N` 个会话时拒绝新建（`0` 表示不限制）。默认为 `64`。 |
| `--max-blocks N` | 服务端在所有会话中达到 `N` 个区块时拒绝新建（`0` 表示不限制）。默认为 `1024`。 |
| `--max-windows N` | 单个会话达到 `N` 个窗口时拒绝新建（`0` 表示不限制）。默认为 `64`。 |
| `--max-panes N` | 单个窗口达到 `N` 个窗格时拒绝新建（`0` 表示不限制）。默认为 `64`。 |
| `--tailscale` | 同时作为内嵌 `tsnet` 节点通过 tailnet 提供 API 服务。 |
| `--tailscale-hostname NAME` | 用于 `--tailscale` 的 tailnet 设备名称 `NAME`。默认为 `rex`。 |
| `--tailscale-control-url URL` | 将 tailnet 节点注册到 `URL` 处的控制服务器（如 Headscale）。 |
| `--tailscale-auth-key-file FILE` | 使用从 `FILE` 读取的一次性授权密钥注册 `--tailscale`（`'-'` 表示从 stdin 读取）。 |
| `--tailscale-advertise-tag TAG` | 在 `--tailscale` 注册节点时通告 ACL 标签 `TAG`（`tag:name`，可重复指定）。 |
| `--log-format FORMAT` | 以 `FORMAT` 格式写入服务端日志：`text` 或 `json`。默认为 `text`。 |
| `--log-level LEVEL` | 记录 `LEVEL` 及以上级别的日志：`debug`、`info`、`warn` 或 `error`（默认为 `info`；若未指定本选项但传入了 `-v`，则为 `debug`）。 |
| `--log-max-size SIZE` | 在 stderr 上的日志文件超过 `SIZE`（如 `50MiB`）之前将其清空（`0` 表示禁用）。 |

### `rex server start`

启动持久化服务端。

如果服务端已经在运行，该命令会直接成功并保持其现状。启动选项仅应用于新启动的服务端。运行中的服务端会保持原有设置，直到你重启它。

如果你传入了 `--env` 但本命令没有启动新服务端，它会打印一条警告，列出未能应用的环境变量。如需应用它们，请停止服务端并重新运行本命令，或在启动服务端的服务中（例如 `systemd` unit）设置它们。

日志大小上限仅适用于为后台分离服务端创建的日志文件。Rex 会在某次写入将超出 `--log-max-size` 之前清空该文件。

| 选项 | 说明 |
| --- | --- |
| `--extra-listen ENDPOINT` | 额外监听 `unix`、`http`、`tailnet`、`tailnet-serve` 或 `login-server` 类型的 `ENDPOINT`（可重复指定；Windows 上不支持 `tailnet-serve` 和 `login-server`）。网络插件 `rex-net-foo` 会为其他 scheme（如 `foo://...`）提供 `ENDPOINT` 服务。 |
| `--socket-mode MODE` | 将 Unix 套接字权限设置为 `MODE`，仅允许所有者和组权限位（默认 `0600`，Windows 上不可用）。 |
| `--allow-anonymous` | 允许匿名调用者访问纯 TCP 监听器（每个连接都将获得完全访问权限）。 |
| `--tailnet-allow-identified` | 允许通过主机 `tailscaled` 识别出的所有调用者（默认仅节点所有者）。 |
| `--tailscaled-socket PATH` | 使用位于 `PATH` 的 `tailscaled` LocalAPI 套接字（默认使用平台默认套接字）。 |
| `--websocket-origin-pattern PATTERN` | 允许来自跨域 `PATTERN` 的浏览器 WebSocket 连接（可重复指定）。 |
| `--state-dir DIR` | 将持久化服务端状态保存在 `DIR` 下。 |
| `--restore` | 恢复已保存的会话（`false` 表示不恢复且不保存任何会话）。默认为 `true`。 |
| `--config PATH` | 读取 `PATH` 处的配置文件（默认为 `REX_CONFIG`，否则为配置目录下的 `rex/init.lua`）。 |
| `--max-sessions N` | 服务端达到 `N` 个会话时拒绝新建（`0` 表示不限制）。默认为 `64`。 |
| `--max-blocks N` | 服务端在所有会话中达到 `N` 个区块时拒绝新建（`0` 表示不限制）。默认为 `1024`。 |
| `--max-windows N` | 单个会话达到 `N` 个窗口时拒绝新建（`0` 表示不限制）。默认为 `64`。 |
| `--max-panes N` | 单个窗口达到 `N` 个窗格时拒绝新建（`0` 表示不限制）。默认为 `64`。 |
| `--tailscale-allow-tailnet-members` | 允许 ACL 许可的任何 tailnet 成员访问 Rex。 |
| `--tailscale` | 同时作为内嵌 `tsnet` 节点通过 tailnet 提供 API 服务。 |
| `--tailscale-hostname NAME` | 用于 `--tailscale` 的 tailnet 设备名称 `NAME`。默认为 `rex`。 |
| `--tailscale-control-url URL` | 将 tailnet 节点注册到 `URL` 处的控制服务器（如 Headscale）。 |
| `--tailscale-auth-key-file FILE` | 使用从 `FILE` 读取的一次性授权密钥注册 `--tailscale`。 |
| `--tailscale-advertise-tag TAG` | 在 `--tailscale` 注册节点时通告 ACL 标签 `TAG`（`tag:name`，可重复指定）。 |
| `--log-format FORMAT` | 以 `FORMAT` 格式写入服务端日志：`text` 或 `json`。默认为 `text`。 |
| `--log-level LEVEL` | 记录 `LEVEL` 及以上级别的日志：`debug`、`info`、`warn` 或 `error`（默认为 `info`；若未指定本选项但传入了 `-v`，则为 `debug`）。 |
| `--log-max-size SIZE` | 通过清空旧内容将当前后台日志限制在 `SIZE` 以内（`0` 表示禁用）。默认为 `50MiB`。 |
| `--env NAME` | 向新服务端传递环境变量 `NAME` 或 `NAME=VALUE`（可重复指定）。 |
| `--elevated` | 保留通过“以管理员身份运行”打开的终端的管理员权限，且仅允许具有同等权限的程序访问（仅 Windows）。 |
| `--json` | 以 JSON 格式输出服务端信息。 |

### `rex server status`

显示服务端状态。

| 选项 | 说明 |
| --- | --- |
| `--json` | 以 JSON 格式输出服务端信息。 |
| `--diagnostics` <span class="row-tags"><span class="api-tag channel">[Snapshot](/linux/installation#channels)</span></span> | 同时显示服务端的内存、队列以及区块和客户端数量。 |

### `rex server device-policy`

显示本机上的设备策略。

管理员可以通过仅限管理员写入的策略文件来锁定或强制启用 Rex 的各项功能。在 macOS 上，也可以通过配置描述文件设置该策略。在 Windows 上，还可以通过组策略或 Intune 在注册表键 `HKLM\SOFTWARE\Policies\Superlogical\Rex` 的值 `RexDevicePolicy` 中设置。此命令直接读取策略并报告其内容，因此无需运行服务端即可工作。它显示的是策略本身，而不是运行中服务端当前应用的策略。使用 `--check` 可对比两者。

配置描述文件可以应用于整台 Mac 或单个用户。当 Rex 能够分辨时，会在描述文件后显示 `"(whole Mac)"` 或 `"(this user only)"`。针对单个用户的描述文件不会应用于以其他用户（如 `root`）身份运行的服务端。

使用 `--check` 时，该命令还会检查运行中的服务端是否应用了该策略。它会添加一行 `"server:"` 说明是否已应用，并对每个未应用的原因添加一行 `"server problem:"`。服务端在以下情况会不符合要求：版本过旧无法读取策略、尚未读取当前策略，或者仍在提供策略已禁用的功能。服务端大约每分钟读取一次策略，因此修改策略后请等待一分钟再检查。该检查永远不会自动启动服务端。

该检查针对的是运行此命令的用户的服务端。以 `root` 运行的安装脚本检查的是 `root` 的服务端。如需检查某个用户的服务端，请以该用户身份运行此命令。只有 `--check` 会使用 `--server`，它可以通过套接字或命名管道指定本机上的另一个服务端（如共享服务端），但不能指定另一台机器上的服务端，因为本机策略不适用于那边。

如果存在策略但无法信任（例如其他人可以写入该文件），命令会以状态码 `1` 退出，此时 Rex 会锁定所有功能。使用 `--check` 时，如果服务端没有应用策略，或命令无法连上待检查的服务端，也会以状态码 `1` 退出。如果没有服务端在运行且你未指定 `--server`，则没有需要检查的目标，状态码为 `0`。管理员的安装脚本可以通过退出状态码来验证配置结果。

| 选项 | 说明 |
| --- | --- |
| `--check` | 同时检查运行中的服务端是否已应用该策略。 |
| `--json` | 以 JSON 格式输出策略。 |

### `rex server logs`

显示后台分离服务端的日志。

显示由 `rex server start` 启动的服务端捕获的日志。

不指定 `--server` 时，命令会显示 `REX_SERVER` 指定服务端的日志，否则显示你自己的服务端的日志。该服务端必须位于本机上。

在 Windows 上，由 `rex server install` 作为 Windows 服务运行的服务端也会写入此日志，因此该命令同样会显示它的输出。与 `rex server start` 一样，Rex 会在日志超过 `50MiB` 之前清空它。

由其他服务管理器（如 `systemd` 或 `launchd`）启动的服务端会通过该管理器记录日志。对于 Linux 软件包和 `home-manager` 模块安装的个人服务端 systemd 用户单元，请运行 `journalctl --user -u rex`。对于 Linux 软件包和 NixOS 模块安装的共享服务端，请运行 `journalctl -u rex.service`。

在 Unix 上，重命名日志文件并创建新文件的日志轮转工具必须在之后向服务端发送 `SIGHUP`。只有由 `rex server start` 启动的服务端会在收到 `SIGHUP` 时重新打开日志。其他服务端收到该信号的行为请参阅 `rex server run --help`。在 Windows 上，请使用“复制后清空”类型的轮转工具，或使用 `--log-max-size`。`--follow` 会在日志轮转后继续跟踪。

| 选项 | 说明 |
| --- | --- |
| `--follow` | 持续跟踪新增的日志输出，直到服务端停止。 |
| `--state-dir DIR` | 从 `DIR` 下读取服务端日志。 |
| `-n, --lines N` | 显示最新的 `N` 行日志。默认为 `200`。 |
| `--all` | 显示所有可用的后台日志。 |

### `rex server tailscale`

管理服务端的 Tailscale 节点。

### `rex server tailscale on`

通过 tailnet 提供 API 服务。

多次运行 `on` 都会成功。此设置会持续到服务端停止，重启后的服务端会恢复使用其启动选项。如需保持 Tailscale 开启，请使用 `--tailscale` 启动服务端。在 Windows 上，`rex server install -- --tailscale` 会让服务端每次启动时都带此选项。节点首次开启时，需要登录 Tailscale。登录 URL 会显示在服务端日志和 `rex server status` 中。

如需在没有浏览器的情况下注册新节点，请使用一次性授权密钥。通过 `--auth-key-file` 传入文件路径，或传入 `'-'` 从 stdin 读取密钥。不能在命令行上直接给出密钥，因为这会在进程列表中可见。只有节点首次注册时需要密钥，因为服务端会保存已注册的身份。节点已经开启时，该密钥会被忽略。通过 `--advertise-tag` 指定的 ACL 标签同样仅在本次调用首次注册节点时生效。

`--control-url` 会将本次调用启动的节点注册到其他控制服务器（如 Headscale）。每个控制服务器各自保存独立的登录信息，因此切换到新控制服务器的节点需要重新登录。如需切换已在运行的节点，请先将其关闭。未指定此选项时，会使用服务端的 `--tailscale-control-url`。

| 选项 | 说明 |
| --- | --- |
| `--hostname NAME` | 本次调用启动节点时使用的 tailnet 设备名称 `NAME`（默认为服务端配置的名称）。 |
| `--allow-tailnet-members` | 允许 tailnet 许可的任何调用者访问，而不是仅限本节点的所有者。 |
| `--auth-key-file FILE` | 使用从 `FILE` 读取的一次性 Tailscale 授权密钥注册新节点（`'-'` 表示从 stdin 读取）。 |
| `--advertise-tag TAG` | 在本次调用注册新节点时通告 ACL 标签 `TAG`（`tag:name`，可重复指定）。 |
| `--control-url URL` | 将本次调用启动的节点注册到 `URL` 处的控制服务器（如 Headscale）。 |
| `--outbound` | 同时允许本机上的命令和应用通过该节点访问 tailnet 主机。 |
| `--json` | 以 JSON 格式输出最终状态。 |

### `rex server tailscale off`

停止通过 tailnet 提供 API 服务。

多次运行 `off` 都会成功。tailnet 连接会关闭，但会话会继续运行。你会保持登录状态，因此下次执行 `on` 无需重新登录即可重新连接。如需忘记此设备，请使用 `logout`。

| 选项 | 说明 |
| --- | --- |
| `--json` | 以 JSON 格式输出最终状态。 |

### `rex server tailscale logout`

登出 Tailscale 并停止 tailnet 服务。

登出已启用的 Tailscale 节点并停止 tailnet 服务。下次执行 `on` 时必须重新登录。如果已经处于关闭状态，不会更改已保存的登录信息。

| 选项 | 说明 |
| --- | --- |
| `--json` | 以 JSON 格式输出最终状态。 |

### `rex server tailscale login`

请求 Tailscale 登录链接。

为已启用的 Tailscale 节点请求登录链接。Tailscale 可能需要几秒钟生成链接。如果没有显示链接，请重新运行此命令或检查 `rex server status`。

| 选项 | 说明 |
| --- | --- |
| `--json` | 以 JSON 格式输出最终状态。 |

### `rex server tailscale rename NAME`

在不重启且不重新登录的情况下重命名已启用的 Tailscale 节点。`NAME` 必须是一个长度为 1 到 63 的 DNS 标签，仅包含 ASCII 字母、数字或连字符，且不能以连字符开头或结尾。新的 DNS 名称可能会在本命令返回后才生效。

| 选项 | 说明 |
| --- | --- |
| `--json` | 以 JSON 格式输出最终状态。 |

### `rex server tailscale pair`

显示用于配对其他设备的二维码。

将服务端的 tailnet 地址显示为二维码，以便使用其他设备上的 Rex 扫描配对。

该二维码仅包含地址，不包含凭据。另一台设备必须位于同一个 tailnet 中。Tailscale 必须已开启且其 HTTPS 地址已就绪。

| 选项 | 说明 |
| --- | --- |
| `--json` | 以 JSON 格式输出地址。 |

### `rex server stop`

停止服务端。

停止服务端会结束其会话中运行的所有程序。

不指定 `--server` 时，命令会与其他命令一样停止 `REX_SERVER` 指定的服务端，否则停止你在本机上的服务端。在 Rex 终端内，`REX_SERVER` 指向该终端所属的服务端。此命令永远不会停止另一台机器上的服务端；如果 `--server` 或 `REX_SERVER` 指向远程服务端，会报错。

使用 `--if-idle` 时，只有当服务端没有任何会话且没有其他客户端连接时才会停止；否则会保持运行，命令会说明是谁在使用它并以状态码 `1` 退出。同时尝试连接的客户端会被拒绝，因此不会启动随后会被终止的新工作。

使用 `--discard` 时，命令还会在服务端停止后删除其已保存的会话，使下次启动时没有任何会话。如果没有服务端在运行，则仅删除这些保存的会话。如果停止操作被拒绝，不会删除任何内容。如果服务端启动时使用了 `--state-dir`，请一并传入。

`--if-idle` 需要足够新版本的服务端支持。对于较旧的服务端，该命令会保持服务端运行并以状态码 `4` 退出。不使用 `--if-idle` 时，`rex server stop` 适用于任何版本的服务端。

| 选项 | 说明 |
| --- | --- |
| `--discard` | 服务端停止后删除已保存的会话。 |
| `--if-idle` | 仅在服务端没有会话且没有其他已连接客户端时停止。 |
| `--state-dir DIR` | 在 `DIR` 下查找用于 `--discard` 的已保存会话。 |

### `rex server install [flags] [ssh://[USER@]HOST[:PORT]] [-- SERVER-FLAG...]`

在系统启动时自动启动服务端并保持运行。

在本地或远程安装 Rex 服务端。

本地安装目前仅支持使用 `systemd` 的 Linux 和 Windows 系统。远程安装目前仅支持目标为使用 `systemd` 的 Linux。其他系统请参阅[安装说明](/installation)。

在 Linux 上，这会启用 `rex.socket` unit 并启用账户 lingering（如果可能），使 Rex 在系统启动时自动运行。不需要 `root` 权限。如果传入 `--user`，服务端只会在你登录时启动并在你登出时停止（而不是在开机时启动）。

在 Windows 上，这会创建一个以你的账户运行的 Windows 服务，并在开机时启动。这需要管理员权限。命令会要求输入你的 Windows 密码，该密码保存在服务中，而不是 Rex 中。如果传入 `--user`，则不需要管理员权限，服务端会通过用户注册表项在你登录账户时启动。

多次运行此命令是安全的（如果需要修改配置，它可能会覆盖先前的配置）。在运行过软件包安装器之后运行此命令也是安全的。

使用 `ssh://` 端点时，该命令会在远程机器上安装配置服务端。每条待执行的命令都会先输出并要求确认。传入 `--yes` 可自动完成整个过程。

| 选项 | 说明 |
| --- | --- |
| `--user` | 改为在你登录时启动服务端并在登出时停止，而不是在开机时启动。 |
| `--json` | 以 JSON 格式输出命令执行的操作。 |
| `--package` | 通过 `ssh` 时，借助 `sudo` 为整台机器安装 Rex 软件包。 |
| `--label LABEL` | 通过 `ssh` 时，将该机器以标签 `LABEL` 添加到你的主机列表（默认为其主机名）。 |
| `--channel NAME` | 通过 `ssh` 时，从发布通道 `NAME` 安装：`stable`、`preview` 或 `snapshot`。 |
| `--yes` | 通过 `ssh` 时，对所有提示自动回答“是”。 |

### `rex server uninstall [ssh://[USER@]HOST[:PORT]]`

停止自动启动服务端。

撤销 `rex server install` 的更改。

在 Linux 上，这会禁用并停止 `rex.socket` 和 `rex.service`，并移除 `rex server install` 写入 `~/.config/systemd/user` 的副本。停止服务端会结束其会话中运行的所有程序。软件包安装的 unit 会保留在原处（已禁用）。如果 `~/.config/systemd/user` 中存在不是由 `rex` 写入的 `rex.service` 或 `rex.socket`（例如由 `home-manager` 模块生成的），则不会禁用或移除任何内容。

lingering 会保持开启状态，因为你的账户的其他服务可能需要它。如需关闭，请运行 `loginctl disable-linger`。

在 Windows 上，这会停止并删除 `rex server install` 创建的 Windows 服务，并结束其会话中运行的所有程序。它还会注销事件日志中的 `"Rex Server"` 来源，除非其他账户的服务仍在使用它。删除该服务需要“以管理员身份运行”的终端。你的账户会保留“作为服务登录”的权利，因为其他服务可能需要它。

它还会删除 `rex server install --user` 添加到 `HKCU\Software\Microsoft\Windows\CurrentVersion\Run` 中名为 `"Rex Server"` 的值，这一步不需要管理员权限。由该值启动的服务端及其会话会继续运行，请使用 `rex server stop` 停止它。

这里也接受 `--user` 选项，使两个命令拥有相同的参数；无论是否传入，`uninstall` 的行为都一致。

使用 `ssh://` 端点时，该命令会在询问确认后改为在该机器上运行 `rex server uninstall`。Rex 会继续安装在该机器上，且该机器仍保留在你的主机列表中。命令会说明如何分别移除它们。

| 选项 | 说明 |
| --- | --- |
| `--user` | 撤销 `rex server install --user`。 |
| `--json` | 以 JSON 格式输出命令执行的操作。 |
| `--yes` | 通过 `ssh` 时，对所有提示自动回答“是”。 |

### `rex config`

操作 Rex 的配置文件。

Rex 为每个账户读取一个配置文件 `init.lua`。它通过 `rex.bind` 绑定按键，通过 `rex.unbind` 解除绑定。

当设置了 `REX_CONFIG` 环境变量时使用该路径；否则使用账户配置目录下的 `rex/init.lua`，在 macOS 和 Linux 上为 `$XDG_CONFIG_HOME/rex` 或 `~/.config/rex`，在 Windows 上为 `%AppData%\rex`。

### `rex config check [PATH]`

加载配置文件并报告检查结果。不指定 `PATH` 时，使用账户自身的 `init.lua`。

报告内容包括：

  - 文件所在位置及是否存在   - 绑定和解绑了多少按键   - 使用了多少模式以及定义了多少操作   - 生效中的设置及其各自来源   - 生效中的程序恢复（Program Resume）信任规则   - 声明的区块插件   - 加载过程中的错误和警告

此命令仅负责加载文件，无法发现某些错误，例如绑定了本文件和客户端都不存在的操作，或解绑了尚未绑定的按键。这些取决于发起询问的客户端，需由 `rex keymap` 报告。

该文件由当前的 `rex` 二进制文件加载，因此会按本版本 Rex 已知的函数和字段进行检查。运行不同版本的服务端可能会以不同方式解析它。`rex keymap` 会改为询问运行中的服务端。

每条信任规则指定了一个 Rex 在重启后可以自行重新启动的命令。每条规则会显示其命令、受限的目录（如果有）、保留和丢弃的原命令参数数量，以及是否恢复未发送报告的程序。如果配置文件修改了规则的某一部分，该部分旁边会显示修改它的行号。未生效的规则列在最后，每条都附带将其排除的行号。

每个区块插件会显示其名称、程序路径、是否已禁用，以及声明它的行号。其参数、环境变量和设置会被省略，因为它们可能包含敏感机密。此命令不会启动任何插件。存在错误的条目会伴随警告被排除，服务端会保持该插件原有状态。

如果报告包含错误，退出状态码为 `1`。

| 选项 | 说明 |
| --- | --- |
| `--json` | 以 JSON 格式输出结果。 |

### `rex config reload`

让服务端重新读取配置文件，并通知所有已连接的客户端其按键绑定可能已发生变化。

输出中包含一个 `generation`（代次）计数，记录此服务端读取该文件的次数（包括失败的读取）。客户端会将其与上次看到的代次比较，以判断自己的键位映射是否已过期。

如果读取失败，服务端会保留上次成功读取时的按键绑定。服务端还会在后台启动、重启或停止文件中通过 `rex.plugin` 声明的区块插件，并在日志中说明变化。条目存在错误的插件会保持原有运行状态。此命令仅报告文件自身的问题；如需查找取决于客户端自身绑定的问题，请使用 `rex keymap`。

请在服务端本机上运行此命令。它使用服务端的本地套接字，远程调用者会被拒绝。

如果任何问题属于错误，退出状态码为 `1`。

| 选项 | 说明 |
| --- | --- |
| `--json` | 以 JSON 格式输出结果。 |

### `rex keymap`

显示服务端解析后的每个按键的作用。服务端会合并三层配置：首先是客户端自身设置中记录的快捷键，其次是配置文件中的绑定，最后是客户端内置的默认绑定。

不指定 `--request` 时，此命令不会发送自身的绑定或操作。此时输出仅包含配置文件的绑定，且引用操作的绑定不会对照任何客户端的操作列表进行校验。传入客户端自身的请求即可查看该客户端收到的键位映射。如果该请求设置了 `server_actions`，输出会列出客户端收到的相同操作。

绑定按每个按键栈的顶部优先列出，这也是客户端尝试匹配的顺序。模式中的绑定会按配置文件中的写法列出（例如 `resize/left`），仅在客户端激活该模式时生效。存在模式时，绑定列表后会附带一个模式表格。

带有区块类型的绑定仅在聚焦于该类型区块时生效。它优先于同一按键的其他任何绑定，因此这些绑定列在最前面。它们的按键是你实际键入的字符，因此 `G` 和 `g` 是不同的按键。不会列出区块的默认按键。

如果任何问题属于错误，退出状态码为 `1`。

| 选项 | 说明 |
| --- | --- |
| `--request FILE` | 发送 `FILE` 中的 `client.keymap` 请求（`"-"` 表示从 stdin 读取）。 |
| `--json` | 以 JSON 格式输出响应。 |

```sh
rex keymap
rex keymap --request client.json
rex keymap --json | jq '.bindings[] | select(.keys[0] == "cmd+d")'
```

### `rex login-server`

运行多账户登录服务端。

运行登录服务端，将每个调用者连接到其被允许使用的某个账户的 Rex 服务端。

登录服务端以 `root` 身份运行。它会识别每个调用者，通过账户文件选择操作系统账户，并为该账户启动或复用一个 Rex 服务端，然后将每个已接受的连接代理到所选服务端。

客户端通过 `https://ACCOUNT@host:port` 选择账户。tailnet 监听器会允许所有已识别的调用者进入，因为授权由账户文件控制。本地用户使用 `sudo` 请求其他账户。

发送 `SIGHUP` 可重新加载账户文件。重新加载会关闭已被撤销的连接，但不会停止各账户的服务端和会话。

| 选项 | 说明 |
| --- | --- |
| `--listen ENDPOINT` | 监听仅限 `root` 访问的 Unix `ENDPOINT`（默认：`unix://RUNTIME-ROOT/login-server.sock`）。 |
| `--extra-listen ENDPOINT` | 额外监听 `unix`、`http`、`tailnet` 或 `tailnet-serve` 类型的 `ENDPOINT`（可重复指定）。 |
| `--allow-anonymous` | 允许匿名调用者访问纯 TCP 监听器（每个连接都将获得完全访问权限）。 |
| `--tailscaled-socket PATH` | 使用位于 `PATH` 的 `tailscaled` LocalAPI 套接字（默认使用平台默认套接字）。 |
| `--accounts FILE` | 使用 HuJSON 文件 `FILE` 将调用者映射到账户（默认为 `/etc/rex/accounts.jsonc`，FreeBSD 上为 `/usr/local/etc/rex/accounts.jsonc`）。 |
| `--runtime-root DIR` | 将套接字和 `accounts/` 保存在 `DIR` 下（默认：`$REX_RUNTIME_DIR`，否则 `/run/rex`，FreeBSD 上为 `/var/run/rex`）。 |
| `--pam` | 打开 PAM 会话并执行 PAM 账户检查（默认为 `true`，`--pam=false` 使用基于 shadow 的检查且不创建登录会话）。 |
| `--pam-service NAME` | 使用服务名称 `NAME` 对应的 PAM 策略（默认 `rex-login-server`）。 |
| `--log-format FORMAT` | 以 `FORMAT` 格式写入服务端日志：`text` 或 `json`。默认为 `text`。 |

### `rex hosts`

列出并修改你连接的主机。

列出并修改你的主机（即你通过标签连接的其他 Rex 服务端）。

你的主节点（home）会保存你的主机列表，因此遵循同一主节点的每台设备都会看到相同的列表。无论主节点是什么，本机自身服务端的主机也始终计入其中。如果本机的主机与主节点的主机标签相同，则以本机的主机为准。

新主机添加到你的主节点。对主机的修改会发送到该主机所属的服务端。如果主节点暂时离线，修改会暂存在本机上，并在下次 `rex hosts` 连接到主节点时发送。在此之前，列表显示的是上次连上主节点时的主机列表。

如需使用某台主机，请将其标签传给 `--server`，例如 `rex -S studio session ls`。

不带子命令时，会列出你的主机。`--server` 选项和 `REX_SERVER` 不会改变此命令访问的服务端。

| 选项 | 说明 |
| --- | --- |
| `--json` | 以 JSON 格式输出主机列表。 |

### `rex hosts list`

列出你的主机。

列出你的主节点保存的主机（包括为其暂存的修改），以及本机自身服务端的主机。

`FROM` 表示主机来自哪台服务端；当主节点就是本机时会省略该列。`SOURCE` 表示声明主机的 `init.lua` 行号；对于通过 `rex hosts` 添加的主机显示为 `"stored"`；对于尚未发送到主节点的主机显示为 `"held"`。

已配对的服务端（通过 `rex pair` 添加的设备）会显示为 `"paired with this device"` 或 `"paired with another device"`。只有已与该服务端配对的设备才能使用它。列表下方还会显示本设备已配对但不在主机列表中的服务端。

如果主节点暂时离线，列表会显示上次连上它时的主机，并说明距今多久。警告信息会输出到标准错误。

| 选项 | 说明 |
| --- | --- |
| `--json` | 以 JSON 格式输出主机列表。 |

### `rex hosts add LABEL ENDPOINT...`

向你的主节点添加一台主机。

添加一个名为 `LABEL` 的主机，依次通过每个 `ENDPOINT` 进行连接。端点的格式与 `--server` 相同。

套接字路径（如 `unix:///tmp/rex.sock`）仅在存在该路径的设备上有效（例如 `ssh -L` 转发的本地端）。其他设备会跳过它并尝试下一个端点。

该主机保存到你的主节点，因此遵循你主节点的每台设备都能看到它。忽略大小写，你的其他主机不能具有相同的标签。

如果主节点暂时离线，该主机暂存在本机上并立即显示在列表中，并在下次 `rex hosts` 连上主节点时发送。

| 选项 | 说明 |
| --- | --- |
| `--icon NAME` | 在主机旁边显示图标 `NAME`。 |

### `rex hosts edit LABEL`

修改一台主机。

修改名为 `LABEL` 的主机（忽略大小写）。至少需要指定一个选项。`--endpoint` 会替换该主机的所有端点，且可以多次传入。

修改会发送到该主机所属的服务端（你的主节点或本机）。编辑在 `init.lua` 中声明的主机会存储一条替代该声明的记录；原配置文件中的那一行仍会保留，但不再起作用。

如果 `--endpoint` 移除了已配对服务端的 `pair://` 端点，本设备会与该服务端解除配对，效果与 `rex hosts remove` 相同。

如果该主机属于主节点且主节点暂时离线，修改会暂存在本机上，并在下次 `rex hosts` 连上主节点时发送。

| 选项 | 说明 |
| --- | --- |
| `--label NEW` | 将主机重命名为 `NEW`。 |
| `--endpoint ENDPOINT` | 通过 `ENDPOINT` 访问该主机（可重复指定，替换所有端点）。 |
| `--icon NAME` | 在主机旁边显示图标 `NAME`（传空值可移除）。 |

### `rex hosts remove LABEL`

移除一台主机。

从主机所属的服务端（你的主节点或本机）移除名为 `LABEL` 的主机（忽略大小写）。

移除在 `init.lua` 中声明的主机会将其隐藏；原配置文件中的那一行仍会保留，但不再起作用。

如果该主机是本设备已配对的服务端，本设备也会与其解除配对。在通过 `rex pair remove` 从服务端移除前，服务端仍会将本设备列为已配对。

`LABEL` 也可以是不在主机列表中的已配对服务端的名称或 `pair://` 端点（如 `rex hosts` 所示），此时本设备会与其解除配对。

如果该主机属于主节点且主节点暂时离线，移除操作会暂存在本机上，并在下次 `rex hosts` 连上主节点时发送。

### `rex hosts check [LABEL...]`

检查哪些主机可以从当前位置连通。

尝试连接你的每台主机，或仅连接名为 `LABEL` 的主机（忽略大小写）。所有主机同时发起测试，每台最多有 `--timeout` 的响应时间。

`STATUS` 为以下之一：

  `reachable`                Rex 服务端在 `ENDPOINT` 处作出了响应   `not reachable from here`  没有响应，但该主机可能在其他网络或设备上可用   `down`                     机器有响应，但不是 Rex 服务端

`DETAIL` 说明无法连通主机时的原因。对于可连通的主机，如果该地址当前指向的机器与你添加时不同，也会在此说明。

无论结果如何，检查命令本身都会成功退出。后续连接主机的命令会优先尝试最先响应的地址。

| 选项 | 说明 |
| --- | --- |
| `--json` | 以 JSON 格式输出结果。 |

### `rex whoami`

显示你的身份、服务端及 Rex 位置信息。

此命令输出用于回答“我是谁 / 我在哪里”的各类信息，例如服务端看到的你的身份、你所连接的服务端及连接机制、服务端的各种标识符，以及你在 Rex 中运行此命令所处的位置（会话、窗口、区块）等。

此命令对于获取 API 调用所需的正确 ID 以及确认你正与预期的服务端和上下文通信特别有用。使用 `--json` 选项可获取机器可读格式。

| 选项 | 说明 |
| --- | --- |
| `--json` | 以 JSON 格式输出身份、服务端及位置信息。 |

## 其他 {#other}

### `rex completion`

为 Rex 生成 shell 自动补全脚本。

### `rex completion bash`

生成 Bash 自动补全脚本。

打印 Bash 自动补全脚本。可使用 `source` &lt;(`rex completion bash`) 加载，或保存到 bash-completion 目录中。

### `rex completion zsh`

生成 Zsh 自动补全脚本。

打印 Zsh 自动补全脚本。可使用 `rex completion zsh` &gt; `"${fpath[1]}/_rex"` 安装。

### `rex completion fish`

生成 Fish 自动补全脚本。

打印 Fish 自动补全脚本。可使用 `rex completion fish` &gt; `~/.config/fish/completions/rex.fish` 安装。

### `rex completion powershell`

生成 PowerShell 自动补全脚本。

打印 PowerShell 自动补全脚本。将其添加到你的 PowerShell 配置文件中。

### `rex completion nu`

生成 Nushell 自动补全脚本。

打印 Nushell 自动补全脚本。将其添加到你的 `config.nu` 中。

### `rex terminfo`

设置并报告 Rex 的终端类型。

Rex 自带其 terminfo 条目 `xterm-rex`，用于描述其终端支持的能力。

只要当前账户已为此完成设置，终端就会声明使用该条目（除非 `REX_TERM` 指定了其他条目）。每个账户只需运行一次 `rex terminfo setup`，运行 `rex terminfo status` 可查看本机的判断结果。

### `rex terminfo status`

报告新终端将获得的 `TERM` 及原因。

报告新终端将获得的 `TERM`、做出该决定的检查依据，以及当本账户尚未设置时用于修复的命令。

服务端会在安全的情况下声明 `xterm-rex`，在其他所有地方保持 `xterm-256color`。在 `REX_TERM` 中指定条目可覆盖此行为并为所有终端赋予该名称，因此 `REX_TERM=xterm-256color` 可作为关闭开关。值 `"auto"` 表示采用服务端默认规则。

报告涵盖 terminfo 条目、`ssh` 客户端、两个守卫（guard）文件、已记录的主机，以及决定 `ssh` 实际发送内容的配置来源。

不会修改你的任何配置，也不会联系任何主机。唯一写入的文件是 Rex 守卫文件的临时副本，用于询问 `ssh` 该守卫单独会如何处理。

| 选项 | 说明 |
| --- | --- |
| `--json` | 以 JSON 格式输出报告。 |

### `rex terminfo setup`

安装 Rex 的 terminfo 条目和 `ssh` 守卫。

将 `xterm-rex` 安装到程序能够找到的位置，并配置 `ssh`，使其不会将该名称发送给没有该条目的主机。

此命令会将条目安装到 `~/.terminfo`，将守卫写入 Rex 的配置目录，并在 `~/.ssh/config` 顶部添加一行 `Include`。守卫是一段 `ssh` 配置，用于在连接没有该条目的主机时替换终端类型。随后命令会询问 `ssh` 它会向此类主机发送什么，并报告结果。

如果你的 `ssh` 配置已经包含了守卫（例如由 `home-manager` 使用 Rex 模块管理时），则会跳过守卫和 `Include` 行，因为它们没有额外作用。

该守卫需要 OpenSSH 7.8 或更高版本，因为更旧的 `ssh` 会拒绝包含该语法的任何配置。在旧版 `ssh` 上只会安装条目，命令会失败并说明原因。

使用 `--system` 时，条目会安装到 `/usr/share/terminfo`，守卫会安装到 `/etc/ssh/ssh_config.d/50-rex.conf`，使本机所有账户（包括 `root`）都拥有两者。这需要 `root` 权限，也是让通过 `sudo` 和 `su` 启动的程序找到该条目的方式。在 FreeBSD 上，由于 `/etc/ssh/ssh_config` 默认不读取其他文件，还会在该文件顶部添加一条指向守卫目录的 `Include` 行。

每个账户运行一次即可。重复运行是安全的。

有两个选项面向代表用户自动配置账户的程序：`--entry-only` 仅安装条目而不修改 `ssh` 配置，以便程序先征得同意再更改；`--json` 将本次运行的结果输出为一个 JSON 对象，而不是面向人类阅读的多行文本。

只有当条目和守卫同时就位时，终端才会使用该名称。`REX_TERM` 可改为指定其他条目。`rex terminfo status` 会报告本机的实际决策。

| 选项 | 说明 |
| --- | --- |
| `--entry-only` | 仅安装条目，供稍后添加守卫的程序使用（只有守卫也同时就位时才会声明使用该名称）。 |
| `--dry-run` | 报告将会进行的更改，但不实际写入任何内容。 |
| `--system` | 为本机所有账户安装条目和守卫。 |
| `--json` | 以 JSON 格式输出本次运行的结果。 |

### `rex terminfo remove`

移除 `ssh` 守卫，保留已安装的 terminfo 条目。

移除 Rex 的 `ssh` 守卫及使其生效的 `Include` 行，使 `ssh` 恢复为直接转发它收到的任何 `TERM`。

使用 `--system` 时，改为移除全机共享的守卫 `/etc/ssh/ssh_config.d/50-rex.conf`。在 FreeBSD 上，还会移除 `setup` 添加到 `/etc/ssh/ssh_config` 的 `Include` 行。这需要 `root` 权限。

在这两种情况下，terminfo 条目都会保留。已在 `TERM=xterm-rex` 下运行的 shell 中的程序仍需要它，因此没有命令会删除它。如需移除，请手动删除相应文件。

`--json` 会以与 `setup` 相同的结构将本次运行的结果输出为一个 JSON 对象，而不是人类可读的多行文本。

| 选项 | 说明 |
| --- | --- |
| `--dry-run` | 报告将会进行的更改，但不实际写入任何内容。 |
| `--system` | 移除本机所有账户共享的守卫。 |
| `--json` | 以 JSON 格式输出本次运行的结果。 |

### `rex terminfo show`

打印 terminfo 源码。

在另一台机器上编译它：`rex terminfo show` &#124; `tic -x -`

### `rex terminfo host`

在其他机器上安装 Rex 的 terminfo 条目。

在远程主机上安装 `xterm-rex` 并记录下来，使 `ssh` 不再向该主机通告 `xterm-256color`。

记录会作为整体并忽略大小写地与 `ssh` 解析后的目标进行比较，因此同一台机器可能会以多种拼写被记录。只有通过 `rex terminfo setup` 写入的当前账户守卫，才会放行已记录的主机。

### `rex terminfo host install DESTINATION [-- SSH_OPTIONS...]`

在远程主机上安装 Rex 的 terminfo 条目。

通过 `ssh` 在 `DESTINATION` 上安装 `xterm-rex` 并记录该主机，使 `ssh` 不再向其通告 `xterm-256color`。

条目源码会通过管道传给远程的 `tic`，由其编译到远程的 `~/.terminfo` 中。远程主机上的其他内容不会被改动，也不会启动交互式会话。`--` 后的选项会传递给 `ssh`，因此 `-- -p 2222` 和 `-- -J jump.example.com` 可正常使用。

条目安装在你登录的目标账户的主目录中，但记录是按主机保存的。该主机上的其他账户不会拥有该条目。如需撤销记录，请使用 `rex terminfo host forget`。

记录的是你输入的拼写，因为守卫正是按它进行比较。如果你的 `ssh` 配置通过 `HostName` 重写了目标名称，重写后的名称也会一并记录，因为在你的 `Host` 块之后引入的守卫看到的是重写后的名称。无论哪种情况，同一台机器的其他拼写在对其也执行安装之前仍会保持旧的终端类型。

### `rex terminfo host forget HOST`

忘记某台主机已拥有 Rex 的 terminfo 条目。

从主机文件中移除 `HOST`，使 `ssh` 恢复向其通告 `xterm-256color`。

当该主机上的条目已被删除，或你以没有该条目的账户连接到该主机时，请使用此命令。

`HOST` 为之前记录的拼写（不区分大小写）。运行 `rex terminfo host ls` 可查看它们。

### `rex terminfo host ls`

按添加顺序列出记录为拥有 Rex terminfo 条目的主机，每行一个。

每一行都会作为整体并忽略大小写地与 `ssh` 解析后的目标进行比较。同一台机器可以以多种拼写出现，每种拼写都是独立的记录。

| 选项 | 说明 |
| --- | --- |
| `--json` | 以 JSON 格式输出列表。 |

### `rex skill`

配置智能体以使用 Rex。

配置 Claude Code 和 Codex 等智能体以使用 Rex。

这会向每个智能体安装两样东西：一个教导智能体如何使用 Rex 的 skill（技能），以及一个 hook（如果该智能体支持），用于在每个会话启动时告知智能体其所处的 Rex 环境上下文。

两者的行为和内容都来自 `rex` CLI，因此更新 Rex 在大多数情况下会自动更新该 skill。

所有子命令都是幂等的，可以安全地多次运行。

### `rex skill status`

报告 Rex 的 skill 和 hook 是否已安装。

针对 Rex 识别的每个智能体，报告在本机上是否找到了该智能体，以及 Rex 的 skill 和 hook 是否已安装在其中。不会做出任何更改。

每一项会报告为以下状态之一：

  `current`      已安装且为最新   `outdated`     由旧版 Rex 安装，或此后被编辑过   `missing`      未安装   `foreign`      存在非 Rex 安装的同名文件   `unreadable`   无法读取该文件   `unsupported`  该智能体无法在此处放置该项

| 选项 | 说明 |
| --- | --- |
| `--project` | 报告当前仓库而非你的账户。 |
| `--json` | 以 JSON 格式打印报告。 |

### `rex skill setup`

向智能体安装 Rex 的 skill 和 hook。

向本机上找到的智能体（或通过 `--agent` 指定的智能体）安装 Rex 的 skill 和 hook。如果未找到任何智能体，则仅将 skill 安装到大多数智能体会读取的共享目录 `~/.agents/skills`。

skill 会安装到每个智能体的 skill 目录。部分智能体共用同一目录，只会写入一次。hook 会添加到每个智能体的设置文件中，文件的其余部分保持不变。部分智能体在运行新 hook 前会要求你批准，输出会说明操作方法。

每个智能体的文件会安装到其环境变量指定的配置目录（例如 Claude Code 的 `CLAUDE_CONFIG_DIR` 或 Codex 的 `CODEX_HOME`）；未设置变量时使用智能体的默认目录。如果某个智能体你使用多个配置目录，请分别为每个目录设置变量后运行一次 `setup`。重复运行 `setup` 是安全的，会自动更新旧版 Rex 安装的内容。

传入 `--session-naming` 可让智能体按其任务命名会话。首次安装默认关闭。再次运行 `setup` 且不带该选项时，每个智能体会保留原有的选择；如果已安装的智能体意见一致，新加入的智能体会跟随它们。传入 `--session-naming` 或 `--session-naming=false` 可同时为所有智能体设置。

如果已安装名为 `rex` 的 skill 且不是由 Rex 安装的，会保留它并报告冲突。使用 `--force` 可将其替换。

| 选项 | 说明 |
| --- | --- |
| `--agent AGENT` | 仅使用 `AGENT`，可选 `claude`、`codex`、`opencode`、`pi` 或 `agy`（可重复指定）。 |
| `--project` | 配置当前仓库而非你的账户。 |
| `--dry-run` | 报告将会进行的更改，但不实际修改任何内容。 |
| `--force` | 替换非 Rex 安装的名为 `rex` 的 skill。 |
| `--session-naming` | 指示智能体根据任务命名会话（省略则保留已安装的选择）。 |
| `--json` | 以 JSON 格式打印结果。 |

### `rex skill remove`

从智能体中移除 Rex 的 skill 和 hook。

从 Rex 识别的每个智能体（或通过 `--agent` 指定的智能体）中移除 Rex 的 skill 和 hook。不再安装的智能体也会被包含在内，确保不会遗留 Rex 安装的内容。

仅移除由 Rex 安装的文件和 hook，包括该智能体读取的其他目录中的旧版 skill 副本。其他 skill、hook 和设置会保持不变。

| 选项 | 说明 |
| --- | --- |
| `--agent AGENT` | 仅使用 `AGENT`，可选 `claude`、`codex`、`opencode`、`pi` 或 `agy`（可重复指定）。 |
| `--project` | 从当前仓库移除而非你的账户。 |
| `--dry-run` | 报告将会进行的更改，但不实际修改任何内容。 |
| `--json` | 以 JSON 格式打印结果。 |

### `rex skill show [AREA]`

打印 Rex 提供给智能体的 skill。

已安装该 skill 的智能体已经知道如何阅读它。未安装它的智能体可以运行此命令阅读相同的 skill。

不传领域时，打印目录（包含所有任务的规则，以及各领域及其覆盖的请求列表）。每个智能体都会阅读它。传入一个领域（如 `hosts`），仅打印该 skill 中对应的部分。可选领域包括 `run`、`blocks`、`clients`、`hosts`、`forward`、`files`、`api` 和 `events`。

| 选项 | 说明 |
| --- | --- |
| `--full` <span class="row-tags"><span class="api-tag channel">[Snapshot](/linux/installation#channels)</span></span> | 打印完整的 skill：先打印目录，再打印每个领域。 |

### `rex microphone`

向服务端机器的麦克风发送音频。

向服务端机器的麦克风 Rex Microphone 发送音频。

会话的麦克风区块会将其所有者的音频播放到 Rex Microphone，机器上的任何程序都可以从中录音。`send` 会接管该区块，实时播放音频，然后交还该区块。

音频格式为 16 kHz 单声道 16 位 PCM：可以是该格式的 WAV 文件，或通过 stdin 传入原始采样数据。

```sh
rex microphone status
say -o hello.wav --data-format=LEI16@16000 'hello there'
rex microphone send hello.wav
rex microphone send --wait hello.wav
sudo rex microphone install
rex microphone access
```

### `rex microphone status`

显示 Rex Microphone 是否就绪。

| 选项 | 说明 |
| --- | --- |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |

### `rex microphone send FILE`

将 WAV 文件（或使用 `-` 从 stdin 读取原始 PCM）播放到 Rex Microphone。

| 选项 | 说明 |
| --- | --- |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |
| `--wait` | 等待有程序从 Rex Microphone 开始录音后再播放。 |

### `rex microphone install`

在这台 Mac 上安装 Rex Microphone 驱动（需要 `sudo`）

将驱动从 Rex Server 的应用包复制到 `/Library/Audio/Plug-Ins/HAL` 并重启 Mac 的音频服务以加载它，这会让 Mac 的音频短暂中断。如果已安装了相同的驱动，则不执行任何操作。Rex for Mac 会通过你在“系统设置”中允许的 launch daemon 以 `root` 身份运行它。

| 选项 | 说明 |
| --- | --- |
| `--from string` | 安装 `PATH` 处的驱动包，而不是 Rex Server 应用包中的那个。 |

### `rex microphone access`

请求 Rex Server 使用麦克风的权限

当 Rex 终端中的程序首次录音时，macOS 会询问 Rex Server，程序会等待有人在 Mac 上应答。`access` 会改为立即请求并等待应答。请在 Mac 上运行它。它会打印 `granted` 或 `denied`，被拒绝时以状态码 `1` 退出。

### `rex speaker`

收听服务端机器扬声器上播放的声音。

收听服务端机器的扬声器 Rex Speaker。

会话的扬声器区块会将机器上程序播放到 Rex Speaker 的声音发送给其所有者（例如运行 Rex 的手机）。`record` 会接管该区块，将播放的声音保存为 WAV 文件，然后交还该区块。

在 Linux 上，只有当所有者正在收听时 Rex Speaker 才会成为默认输出。在 macOS 上，请在程序的设置中或“系统设置” &gt; “声音”中选择 Rex Speaker 作为输出。

```sh
rex speaker status
rex speaker record --duration 10s answer.wav
```

### `rex speaker status`

显示 Rex Speaker 是否就绪。

| 选项 | 说明 |
| --- | --- |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |

### `rex speaker record FILE`

将 Rex Speaker 上播放的声音保存为 WAV 文件。

| 选项 | 说明 |
| --- | --- |
| `--duration DURATION` | 录制时长 `DURATION`。默认为 `10s`。 |
| `-s, --session SESSION` | 使用会话 `SESSION`。 |

### `rex version`

打印版本信息。

输出当前 Rex 版本及其 API 版本。API 版本描述此客户端能够通信的 API 版本。如需检查服务端支持的 API 版本，请使用 `rex whoami`。

使用 `--json` 选项可获取机器可读格式的版本信息，其中会将版本号拆分为更易于脚本处理的子字段。

| 选项 | 说明 |
| --- | --- |
| `--json` | 以 JSON 格式输出版本信息。 |

## 全局选项 {#global-options}

所有命令都接受以下选项。

| 选项 | 说明 |
| --- | --- |
| `--autostart` | 启动缺失的本地服务端。默认为 `true`。 |
| `-C, --client CLIENT` | 作用于客户端 `CLIENT`，可指定标签或 ID。 |
| `--color WHEN` | 将颜色模式 `WHEN` 设置为 `auto`、`always` 或 `never`。默认为 `auto`。 |
| `-S, --server SERVER` | 连接到 `SERVER`，可为主机标签或服务端地址（带有端口的值始终视为地址）。 |
| `--timeout DURATION` | 将每个连接和非流式请求的超时时间限制为 `DURATION`。默认为 `10s`。 |
| `-v, --verbose count` | 增加诊断日志详细程度（可重复指定）。 |
