---
title: "CLI"
canonical_url: https://www.superlogical.com/rex/docs/automate/cli
---

# CLI

`rex` 是 Rex 的命令行界面（CLI）。

`rex` 既是 Rex 的管理工具，也是自动化的基础。作为管理工具，它可以创建会话、拆分窗格、列出并检查已连接的客户端等；作为自动化工具，它提供了完整且强大的 Lua 脚本接口。

Rex 会将 `rex` 添加到它打开的每个终端的 `PATH` 中，并设置好上下文，使 CLI 已经知道你当前位于哪个会话、正在查看哪个区块等信息。

如果找不到 `rex`，请参阅 [PATH](#path)。

打开终端试试看：

```sh
rex ls                 # 列出你的会话
rex session inspect    # 显示当前所在会话的详细信息
rex block inspect      # 显示当前正在输入的终端的详细信息
```

运行 `rex help` 查看所有命令，或运行 `rex help <command>` 查看某个命令的详细信息。

## 术语分类 {#taxonomy}

Rex 将工作组织为四类对象。每个命令都会作用于其中的一个或多个：

- **会话（session）** 是一组相关的工作，例如一个项目。无论是否有客户端正在查看，服务端都会让会话保持运行。
- **窗口（window）** 是会话中的一个标签页。它包含区块的布局。
- **区块（block）** 是窗口中的一个应用程序。目前指终端。
- **客户端（client）** 是连接到服务端的程序，例如应用程序本身。当你要请求应用程序本身执行某项操作（比如打开其命令面板）时，客户端就很重要。

每个对象都有一个永不改变且永不复用的 ID，例如 `block:01a10d99-0c06-7795-bf67-798ce4c36a33`。会话、窗口、区块和客户端还可以有标签（label），这是你可以自行选择并随时修改的名称。

## 命令目标 {#command-targets}

不带任何选项时，CLI 命令会根据其上下文进行操作。在 Rex 终端内部，上下文就是该终端自身的区块和会话，因此 `rex split` 会拆分你输入该命令的终端。Rex 通过它在每个终端中设置的两个环境变量来确定你所在的位置：

| 变量 | 保存内容 |
| --- | --- |
| `REX_BLOCK` | 该终端自身区块的 ID |
| `REX_SERVER` | 运行该终端的服务端地址 |

要在其他位置执行操作，请使用标志指定目标：

| 选项 | 选择对象 |
| --- | --- |
| `-s`, `--session` | 会话 |
| `-w`, `--window` | 会话中的窗口 |
| `-b`, `--block` | 区块 |
| `-C`, `--client` | 客户端。`REX_CLIENT` 可设置默认值。 |
| `-S`, `--server` | 服务端，通过 `rex hosts` 中的主机标签或地址指定。`REX_SERVER` 可设置默认值。 |

```sh
rex send -s build -w 2 'make test'   # 向 "build" 会话的窗口 2 输入内容
rex capture -b logs                  # 输出标签为 "logs" 的区块屏幕内容
rex -S studio ls                     # 列出标签为 "studio" 的主机上的会话
```

在任何接受会话参数的地方，你也可以传入区块的完整 ID。Rex 会使用包含该区块的会话，因此 `-s "$REX_BLOCK"` 始终表示你当前正在输入的终端所在的会话。

### 目标匹配规则 {#targets}

Rex 会按以下顺序尝试匹配会话、窗口、区块或客户端目标（例如 `-C`），并在找到第一种匹配项时停止：

1. 完整 ID，例如 `session:01a10cf3-2655-7e48-9b9c-43dd6612bef5`。
2. 不区分大小写的标签，例如 `build`。
3. 位置序号，从 1 开始计数。窗口按标签页顺序编号，因此 `-w 2` 表示第二个标签页。
4. ID 的末尾部分，至少四个字符，例如 `12bef5`。列表命令会输出这些短 ID。

如果某个目标匹配到多个对象，命令会在不做任何更改的情况下停止，列出所有匹配项，并以状态码 3 退出：

```
Error: session target "work" is ambiguous
  first   …001234
  second  …00abcd
```

服务端是例外。`-S` 只接受主机标签或地址，且带有端口的值始终会被视为地址。

标签在命令行交互中很方便，但它们可能会改变，而且两个对象可以共用同一个标签。在需要长期稳定运行的脚本中，请保存命令返回的 ID 并使用该 ID。

## 机器可读输出 {#machine-readable-output}

大多数命令会输出便于阅读的表格。传入 `--json` 可改用 JSON 格式输出，这种格式便于稳定解析，并且包含完整 ID：

```
$ rex ls --json
{
  "sessions": [
    {
      "session_id": "session:01a10cf3-2655-7e48-9b9c-43dd6612bef5",
      "label": "Research"
    },
    {
      "session_id": "session:01a10d97-414b-79ee-9988-4d96d804ef90",
      "label": "SL Website"
    }
  ]
}
```

退出状态码说明命令如何结束：

| 状态码 | 含义 |
| --- | --- |
| 0 | 命令执行成功 |
| 1 | 命令执行失败 |
| 2 | 命令行无效 |
| 3 | 目标未找到或存在歧义 |
| 4 | 无法连接到服务端 |
| 130 | 命令被中断 |

等待某个程序的命令（如 `rex wait` 和 `rex run --wait`）会改用该程序的退出状态码。

## PATH

当 Rex 打开终端时，它会将包含服务端 `rex` 可执行文件的目录放到 `PATH` 的最前面，同时将 `REX_BIN_DIR` 设置为同一目录。你的 shell 启动文件会在此之后运行。如果启动文件将 `PATH` 设置为固定列表，就会把 `rex` 遗漏；如果启动文件重新排序 `PATH`，则可能会把另一份不同版本的 `rex` 排在与你服务端匹配的那份之前。

要检查情况，请对比这两个变量：

```sh
echo "$REX_BIN_DIR"
echo "$PATH"
```

如果 `PATH` 不是以 `REX_BIN_DIR` 开头，请在你的 shell 启动文件末尾将其重新加回最前面。如果改为添加到 `PATH` 末尾，仍可能优先命中另一份 `rex`。

```sh
# ~/.zshrc 或 ~/.bashrc
if [ -n "$REX_BIN_DIR" ]; then
    export PATH="$REX_BIN_DIR:$PATH"
fi
```

```fish
# ~/.config/fish/config.fish
if set -q REX_BIN_DIR
    fish_add_path --path --prepend --move $REX_BIN_DIR
end
```

### Nix

NixOS 和 nix-darwin 每次启动 shell 时都会将 `PATH` 设置为固定列表。如果你的 `PATH` 包含 `/run/current-system/sw/bin`，即使你只是用 Nix 安装了 shell，这也会影响到你。请将相同的检查添加到系统配置中，使其在每个交互式 `bash` 和 `zsh` 中运行：

```nix
environment.interactiveShellInit = ''
  if [ -n "$REX_BIN_DIR" ]; then
    export PATH="$REX_BIN_DIR:$PATH"
  fi
'';
```

对于 `fish`，请将上面的 `fish` 示例放入 `programs.fish.interactiveShellInit`。如果使用 home-manager，请使用对应 shell 的初始化选项，例如 `programs.zsh.initContent`。不要将 `REX_BIN_DIR` 添加到 `home.sessionPath`——在 Rex 外部该变量为空，这会向 `PATH` 中添加一个空条目。
