---
title: "恢复规则"
canonical_url: https://www.superlogical.com/rex/docs/customize/resume-rules
---

# 恢复规则

恢复规则决定 Rex 在恢复会话时可以自动恢复哪些程序。每条规则都是[配置文件](/customize/config)中的一项设置，通过 `rex.set` 配置：

```lua
-- 仅在 ~/code 下的项目中恢复 Claude Code
rex.set("resume.trust.claude.dir", "~/code")

-- 永不恢复 Codex
rex.set("resume.trust.codex", false)
```

[会话恢复](/features/session-restore)说明了恢复会还原哪些内容以及何时会触发恢复。

## Rex 如何决策 {#how-rex-decides}

Rex 会在以下两种情况下恢复程序：

1. 程序支持[程序恢复协议](/build/program-resume)，并且已定义信任规则来允许恢复它。
2. 正在运行的程序匹配某条 `detect` 规则。参见[检测程序](#detecting-programs)。这使任何程序都能被恢复，而无需依赖程序本身直接支持该功能。

每条规则包含三个部分：

| 部分 | 说明 |
| --- | --- |
| `command` | 恢复命令的开头部分，例如 `claude --resume <uuid>`。 |
| `flags` | 程序启动时可能使用的各个标志，以及恢复程序时是否保留这些标志。 |
| `dir` | 允许在哪些目录中恢复该程序。 |

Rex 不会直接信任程序的上报内容。它会将程序发送的上报内容与你的规则进行交叉校验，并以你的规则为准。

对于定义了 `flags` 的规则，Rex 会过滤重启时运行的命令。Rex 接收上报的命令，然后从命令行中丢弃任何不允许的标志。示例：

```
started as  claude --dangerously-skip-permissions --model opus -c "fix the tests"
resumed as  claude --resume 015d3962-... --dangerously-skip-permissions --model opus
```

Rex 还会执行多项内部检查。例如，进程本身必须是该命令所启动的程序。比如，`claude` 和 `/opt/homebrew/bin/claude` 都算作 `claude`，通过 npm 安装的 Claude Code 所运行的 `node /opt/homebrew/bin/claude` 也是如此。

在 shell 以外的其他程序（例如沙盒）下运行的程序不会被信任。单独恢复该命令会导致丢弃沙盒环境。这条规则有一个例外：重启自身的程序（例如 Gemini CLI 会这样做），但该规则在总体上仍然适用。

## 内置规则 {#built-in-rules}

| 规则 | 命令 | 标志 |
| --- | --- | --- |
| `claude` | `claude --resume <uuid>` | 保留 44 个，丢弃 12 个 |
| `codex` | `codex resume <uuid>` | 无 |
| `copilot` | `copilot --resume <uuid>` | 保留 57 个，丢弃 10 个 |
| `crush` | `crush --session <uuid>` | 保留 8 个，丢弃 6 个 |
| `gemini` | `gemini --resume <uuid>` | 保留 20 个，丢弃 8 个 |
| `opencode` | `opencode --session <id>` | 无 |
| `pi` | `pi --session <uuid>` | 无 |

`claude` 规则会保留决定会话形态的标志，例如 `--model`、`--permission-mode` 和 `--dangerously-skip-permissions`。它会丢弃用于选择会话或启动任务的标志，例如 `--continue`，因为 `--resume` 已经承担了该职责。使用 `--print` 启动的 Claude Code，或使用规则中未列出的任何标志启动的 Claude Code，都不会被恢复。

`copilot`、`crush` 和 `gemini` 规则以相同的方式对标志进行分类。它们各自会保留用于跳过权限提示的标志（例如 `--yolo`），这样原本跳过权限提示的会话在恢复后仍会保持跳过。

没有 `flags` 的规则只信任其命令本身，不接受命令后面的任何内容。

[会话恢复](/features/session-restore#programs-that-resume)列出了目前会上报状态的代理程序。

### 关闭内置规则 {#turning-off-the-built-in-rules}

```lua
rex.set("resume.defaults", false)
```

这会排除所有内置规则，包括你在配置文件中修改了部分内容的内置规则。Rex 会针对每一项此类修改发出警告，因为你可能预期它会生效。你在配置文件中完整设置的规则会被保留，即使它与某条内置规则同名。

### 修改内置规则 {#changing-a-built-in-rule}

你可以像配置自定义规则一样修改任何内置规则：通过 `rex.set`，并使用 `resume.trust.<program>` 作为名称。

使用 `false` 移除一条规则：

```lua
rex.set("resume.trust.codex", false)
```

将规则限制在单个目录或目录列表中。在这些目录的子目录中启动的程序同样计入：

```lua
rex.set("resume.trust.claude.dir", "~/code")
rex.set("resume.trust.claude.dir", { "~/code", "/srv/work" })
```

`~` 表示运行 Rex 服务的用户的主目录。

在 Windows 上，目录忽略 A 到 Z 的大小写，`/` 与 `\` 等价，`~\code` 和 `~/code` 均可使用。目录必须以盘符开头（例如 `C:\`），或以共享路径开头（例如 `\\server\share`）。在 macOS 和 Linux 上，目录必须与磁盘上的大小写完全一致，即使所在卷不区分大小写。

使用 `flags.` 下的键来修改单个标志。标志名是 `flags.` 后面的全部内容：

```lua
-- 不要恢复关闭了权限检查的 Claude Code
rex.set("resume.trust.claude.flags.--dangerously-skip-permissions", false)
```

`false` 会将该标志从规则中移除，因此使用该标志启动的程序完全不会被恢复。`"refuse"` 含义相同。`"keep"` 和 `"drop"` 用于设置恢复时是否保留该标志。

```lua
-- 恢复 Claude Code 时重新开启权限检查
rex.set("resume.trust.claude.flags.--dangerously-skip-permissions", "drop")
```

这同样适用于接受值的标志。`"keep"` 或 `"drop"` 只改变恢复时是否保留该标志，规则仍然知道该标志需要多少个值：

```lua
-- 恢复 Claude Code 时不带启动时的 --model 参数
rex.set("resume.trust.claude.flags.--model", "drop")
```

由于 Rex 根据规则构建恢复命令，即使程序上报了该标志，被设为丢弃的标志也不会被保留。

如果要替换某条内置规则，请设置整条规则。内置规则中的任何内容都不会被保留：

```lua
rex.set("resume.trust.claude", {
  command = { "claude", "--resume", rex.match.uuid },
  flags = {
    ["--model"] = { "keep", values = 1 },
    ["--continue"] = "drop",
  },
})
```

这些调用按顺序生效，因此在 `claude.dir` 之后设置整条规则也会替换掉该 `dir`。

## 添加规则 {#adding-a-rule}

在 `resume.trust` 下使用新名称添加规则：

```lua
rex.set("resume.trust.lazygit", {
  command = { "lazygit" },
  dir = "~/code",
})
```

`command` 是一个列表。它的第一个元素是程序名或绝对路径。对于拥有多个名称的程序，第一个元素可以是名称列表：

```lua
rex.set("resume.trust.cursor", {
  command = { { "agent", "cursor-agent" }, "--resume", rex.match.uuid },
})
```

程序可能会上报其绝对路径而非程序名（例如 `/opt/homebrew/bin/codex resume <uuid>`），以便重启时运行它自己的可执行文件。指定了该路径本身的规则会优先被匹配。如果没有这样的规则，按名称指定该程序的规则（例如内置的 `codex` 规则）也会信任该上报，只要该路径指向正在运行的程序或其启动器（例如 npm 的 node 脚本）。仅以正确名称结尾的路径（例如 `/tmp/x/codex`）会得到 `program_differs`。相对路径（例如 `./codex`）永远不会按名称匹配。

在 Windows 上，程序名忽略大小写以及 `PATHEXT` 中的扩展名，因此 `C:\Tools\Codex.EXE` 会被视作 `codex`，且路径必须以盘符开头。

后面的每个元素可以是以下之一：

| 元素 | 匹配内容 |
| --- | --- |
| `"--resume"` | 该精确字符串。 |
| `{ "--resume", "-r" }` | 其中任意一个字符串。 |
| `rex.match.uuid` | 一个 UUID，例如 `015d3962-6f9e-45c3-92bc-c7cef5068215`。 |
| `rex.match.id` | 1 到 128 个字母、数字和下划线。 |
| `rex.match.name` | 一个名称，例如 `my-proj`、`1234.tty.host` 或 `deploy/web`。 |
| `rex.match.under(dir)` | 位于 `dir` 内部（但不包括 `dir` 本身）的绝对路径。 |

`rex.match.under` 会将路径作为文本进行比较，因此包含 `..` 的路径永远不会匹配。在 Rex 即将恢复程序之前，它会在解析符号链接后再次检查路径。

`flags` 是一个以标志名为键的表。不接受值的标志可以设置为以下三个词之一：

| 值 | 说明 |
| --- | --- |
| `"keep"` | 恢复程序时保留该标志。 |
| `"drop"` | 恢复程序时省略该标志。 |
| `"refuse"` | 使用该标志启动的程序不会被恢复。`false` 含义相同。 |

接受值的标志是一个表，用于说明需要多少个值：

```lua
flags = {
  ["--verbose"] = "keep",
  ["--continue"] = "drop",
  ["--model"] = { "keep", values = 1 },
  ["--debug"] = { "keep", values = "optional" },
  ["--add-dir"] = { "keep", values = "many" },
}
```

| `values` | 接受的参数 |
| --- | --- |
| `"none"` | 无值，与只写动作词相同。 |
| `1` | 下一个参数，即使它以 `-` 开头。 |
| `"optional"` | 下一个参数，除非它以 `-` 开头。 |
| `"many"` | 直到下一个以 `-` 开头的参数之前的所有参数。 |

该表也可以用 `action` 字段来指定动作词，例如 `{ action = "keep", values = "many" }`。

`--name=value` 会在同一个参数中为长标志提供值。任何既不是标志也不是标志值的参数（例如提示词）都不会被保留，单独的 `--` 之后的所有内容也不会被保留。

没有 `flags` 的规则只信任其命令本身且不接受后面的任何内容，也从不读取程序启动时的命令行。定义了 `flags` 的规则更为严格：如果程序启动时使用了规则中未列出的标志，则不会被恢复。

`flags` 不需要列出规则自身命令中的标志。当恢复程序的命令行以规则命令开头（例如 `x --resume <uuid>`）时，Rex 会在读取标志之前跳过这一部分。但如果该程序还可以通过其他方式使用该标志启动（例如打开会话选择器的裸 `--resume`），请仍然在 `flags` 中列出它。

`dir` 是单个目录或目录列表，与内置规则相同。省略 `dir` 或设为 `dir = false` 时，程序可以在任意目录中恢复。

### 排除子命令 {#excluding-subcommands}

有些子命令意味着程序在终端中没有可恢复的会话。例如，`crush run "fix the tests"` 会运行一次提示后直接退出。可以将这些词列在 `except` 中：

```lua
rex.set("resume.trust.crush.except", { "run", "server" })
```

如果程序启动时的第一个普通参数是这些词之一，则不会被恢复。第一个普通参数是指第一个既不是 `flags` 中的标志也不是该标志值的参数。对于 `crush` 规则（其中 `-y` 不接受值，`-c` 接受一个值）：

| 启动命令 | 是否恢复 |
| --- | --- |
| `crush run "fix the tests"` | 否 |
| `crush -y run "fix the tests"` | 否 |
| `crush -c run` | 是，因为 `run` 是 `-c` 的值 |
| `crush "run the tests"` | 是，因为提示词不是单词 `run` |
| `crush -- run` | 是，因为 `run` 位于 `--` 之后 |

单词按原样精确匹配，区分大小写。单个单词（例如 `except = "run"`）会被视作单元素列表，`false` 会清空列表：

```lua
rex.set("resume.trust.crush.except", false)
```

带有 `except` 的规则也必须同时包含 `flags`（哪怕是 `flags = {}`），因为只有 `flags` 能指明哪些参数是标志的值。单词不能为空、不能以 `-` 开头，也不能包含空格。对于具有相同含义的标志（例如 `--print`），请将其从 `flags` 中省略，或设置为 `"refuse"`。

### ID 前的固定文本 {#fixed-text-before-an-id}

有些程序会在 ID 前面加上固定文本。Amp 使用 `T-` 后跟一个 UUID 来命名线程。Rex 没有内置 Amp 规则，但你可以使用 `prefix` 选项编写一条：

```lua
rex.set("resume.trust.amp", {
  command = { "amp", "threads", "continue", rex.match.uuid { prefix = "T-" } },
})
```

`rex.match.uuid`、`rex.match.id` 和 `rex.match.name` 都接受 `prefix`。前缀必须精确匹配且区分大小写，参数的其余部分必须符合该匹配器的规则。

## 检测程序 {#detecting-programs}

Rex 也可以恢复不支持程序恢复协议的程序，例如本文档撰写时的 `ssh`、`htop` 或 `tail`。

```lua
rex.set("resume.trust.ssh", {
  command = { "ssh", rex.match.any },
  flags = { ["-A"] = "keep", ["-p"] = { "keep", values = 1 } },
  detect = true,
})
```

配置此规则后，曾经运行过 `ssh -A devbox` 的终端在重启后会再次运行它。退出该程序后，你会回到同一目录下的 shell 中。

### 匹配命令行 {#matching-a-command-line}

命令行必须逐词匹配规则的 `command`。只有规则列出的标志可以出现在这些词的前面、中间或后面。程序恢复时会按你输入时的顺序保留这些标志，并移除规则要求丢弃的标志。

| 规则写法 | 匹配 | 不匹配 |
| --- | --- | --- |
| `{ "ssh", { "devbox", "build1" } }` | `ssh devbox`、`ssh build1` | `ssh prod`、`ssh devbox ls`、`ssh -A devbox` |
| 上述 `ssh` 规则 | `ssh devbox`、`ssh -p 2200 -A devbox` | `ssh devbox ls`、`ssh -v devbox`、`ssh -p2200 devbox` |
| `{ "htop" }` | `htop` | `htop -d 10` |
| `{ "nvim", rex.match.under("~/code") }` | 在 `~/code/rex` 中的 `nvim main.go` | 在 `~` 中的 `nvim main.go`、在 `~/code/rex` 中的 `nvim ../../.ssh/id_ed25519` |

在这里，没有 `flags` 的规则不允许任何标志。这与主动上报的程序不同——对于主动上报的程序，没有 `flags` 的规则从不读取程序启动时的命令行。如果要允许某个标志，请将其列出。

`rex.match.any` 匹配任意一个非空且不以 `-` 开头的参数。它只能在带有 `detect` 的规则中使用，因为主动上报的程序可能会在那个位置填入任何内容。

**将运行器与 `rex.match.any` 搭配使用等同于“运行任意命令”。** 例如 `{ "npx", rex.match.any }` 会将 `npx` 及其运行的任何内容一并恢复，且 Rex 会在重启后不经询问直接执行。对于 `npx` 或 `docker exec` 等运行器，请改为明确写出你要匹配的具体词语。

在 `detect` 规则中，`rex.match.under(dir)` 还会匹配相对于程序工作目录的路径，例如上表中的 `main.go`。程序恢复时会使用你原本输入的路径。`dir` 请填写真实路径，而不是经由符号链接的路径，例如在 macOS 上请写 `/private/tmp` 而非 `/tmp`。

### Rex 何时检测程序 {#when-rex-detects-a-program}

Rex 只查看每个终端的前台程序。后台作业永远不会被检测。

- 在其他程序下运行的程序（例如 `sudo htop`）不会被恢复，这与主动上报的程序相同。
- 主动上报自身的程序总是优先于检测。
- 被检测到的程序在恢复后会被再次检测，因此它在每次重启后都会重新出现。关闭 `detect` 或移除规则会立即停止这一行为。
- 程序会以规则中为它指定的名称恢复，例如 `ssh` 而非 `/usr/bin/ssh`。重启时会运行该名称在程序启动时的 `PATH` 中找到的文件，与主动上报的程序相同。参见[重启后的可执行文件路径](/features/session-restore#restarted-executable-path)。

只有命令行会被恢复。以下内容永远不会恢复：

- 为该程序设置的环境变量，例如 `env X=1 htop`。程序恢复时不会带有该变量。
- 程序运行所在的开发 shell，例如 `nix develop -c`。
- `sudo`，因为在其下运行的程序根本不会被恢复。

### 选择要运行的命令 {#choosing-what-to-run}

有些程序在进程列表中的样子与启动它们的命令不同。npm 会把自己的命令行改成单个参数 `npm run dev`，macOS 上 Xcode 的 `python3` 运行时进程名为 `Python`。对于这些情况，`command` 说明进程看起来是什么样，`run` 说明 Rex 改为启动什么命令：

```lua
rex.set("resume.trust.dev", {
  command = { "npm run dev" },
  run     = { "npm", "run", "dev" },
  dir     = "~/code",
  detect  = true,
})

rex.set("resume.trust.django", {
  command = { "Python", "manage.py", "runserver" },
  run     = { "python3", "manage.py", "runserver" },
  detect  = true,
})
```

`run` 需要同时设置 `detect = true`。它是一个固定词列表，第一个元素是程序名，且不能包含匹配器。原命令行中的任何内容都不会追加到它后面，即使是规则设为保留的标志也不会。命令行末尾的空参数会被忽略，因此第一条规则可以匹配 npm 的 `"npm run dev" "" "" ""`。

要查看应该填写什么，请先运行该程序，然后在另一个终端中查询它所在终端的前台进程：

```sh
rex block call -b <block> process
```

`foreground.argv0` 是程序命令行的第一个参数，`foreground.name` 是它运行的可执行文件名。对于 `npm run dev`，`argv0` 是 `"npm run dev"`，`name` 是 `node`。对于 Xcode 的 `python3`，两者都以 `Python` 结尾。

修改 `run` 或关闭 `detect` 会阻止已保存的程序再次恢复。

## 禁用程序恢复 {#disabling-program-resumption}

禁用内置规则，并移除所有自定义规则：

```lua
rex.set("resume.defaults", false)
```

使用 `rex config check` 进行验证：

```
$ rex config check
...
resume rules: 0
  not in force:
    claude, codex, copilot, crush, gemini, opencode and pi off because resume.defaults is false at init.lua:1
```

会话仍然会被恢复。每个终端都会在之前保存的目录中启动一个普通 shell，而不是先前在那里运行的程序。目前无法通过配置禁用这一行为。

禁用恢复时，程序上报仍然被允许并会继续保存。如果你禁用恢复、运行一些程序，然后再重新启用恢复，这些程序会在下一次重启时恢复。

## 示例：Neovim 会话 {#example-neovim-sessions}

Neovim 不会自行上报恢复命令，因此本示例包含两部分。在 Neovim 的配置中，每次保存会话时上报 `nvim -S <file>`：

```lua
-- ~/.config/nvim/init.lua
local token = vim.env.OSC7577_TOKEN
vim.env.OSC7577_TOKEN = nil

vim.api.nvim_create_autocmd("SessionWritePost", {
  callback = function()
    if not token then return end
    local argv = { "nvim", "-S", vim.v.this_session }
    for i, arg in ipairs(argv) do argv[i] = vim.base64.encode(arg) end
    -- 当前进程是 Neovim 服务端。终端运行的是它的父进程（TUI）。
    local body = ("pid=%d:time=%d:argv=%s"):format(
      vim.uv.os_getppid(), os.time(), table.concat(argv, ","))
    local mac = vim.fn.sha256(body .. ":" .. token)
    io.stderr:write("\27]7577;", body, ":mac=", mac, "\27\\")
  end,
})
```

在 Rex 的配置中，信任该目录中会话文件的这一命令：

```lua
rex.set("resume.trust.nvim", {
  command = { "nvim", "-S", rex.match.under("~/.local/state/nvim/sessions") },
})
```

`-S` 会将会话文件作为脚本运行，因此如果规则信任任意路径，就会允许执行任意文件。`rex.match.under` 将其限制在这一个目录内。

使用 `:mksession ~/.local/state/nvim/sessions/work.vim` 将会话保存在那里，Rex 就会用该文件恢复 Neovim。保存在其他任何位置的会话都不会被恢复。

像[协议页面](/build/program-resume)上那种为另一个程序代为上报并随即启动该程序的包装脚本，无法通过规则获得信任。它的上报以包装脚本开头，而 Rex 找到的实际进程是它启动的那个程序。

## 调试 {#debugging}

`rex config check` 会列出正在生效的规则、你的配置文件修改过的部分，以及未生效的规则。对于以下配置：

```lua
rex.set("resume.trust.codex", false)
rex.set("resume.trust.claude.dir", "~/code")
rex.set("resume.trust.claude.flags.--dangerously-skip-permissions", false)
rex.set("resume.trust.nvim", {
  command = { "nvim", "-S", rex.match.under("~/.local/state/nvim/sessions") },
})
```

```
$ rex config check
...
resume rules: 7
  claude (built in)
    command: claude --resume <uuid>
    dir: ~/code (init.lua:2)
    except: mcp, ultrareview, attach, agents
    flags: 43 kept, 12 dropped
      --dangerously-skip-permissions removed (init.lua:3)
  copilot (built in)
    command: copilot --resume <uuid>
    except: init, workflow
    flags: 57 kept, 10 dropped
  crush (built in)
    command: crush --session <uuid>
    except: run, server
    flags: 8 kept, 6 dropped
  gemini (built in)
    command: gemini --resume <uuid>
    flags: 20 kept, 8 dropped
  nvim (init.lua:4)
    command: nvim -S <path under ~/.local/state/nvim/sessions>
  opencode (built in)
    command: opencode --session <id>
  pi (built in)
    command: pi --session <uuid>
  not in force:
    codex removed at init.lua:1
```

存在错误的规则会被排除，并在出错行给出警告，其余规则仍会生效。如果修改某条内置规则时出错，整条内置规则都会被排除。以下第 3 行将 `"keep"` 拼写错了：

```lua
rex.set("resume.trust.codex", false)
rex.set("resume.trust.claude.dir", "~/code")
rex.set("resume.trust.claude.flags.--dangerously-skip-permissions", "keeep")
```

```
$ rex config check
...
resume rules: 5
  copilot (built in)
    command: copilot --resume <uuid>
    except: init, workflow
    flags: 57 kept, 10 dropped
  crush (built in)
    command: crush --session <uuid>
    except: run, server
    flags: 8 kept, 6 dropped
  gemini (built in)
    command: gemini --resume <uuid>
    flags: 20 kept, 8 dropped
  opencode (built in)
    command: opencode --session <id>
  pi (built in)
    command: pi --session <uuid>
  not in force:
    claude left out for a mistake, see the warning for init.lua:3
    codex removed at init.lua:1
warning init.lua:3: setting: resume.trust.claude: flags: "--dangerously-skip-permissions": unknown action "keeep" (did you mean "keep"?), so this rule is ignored
```

每条警告都会指出行号、规则名称以及具体错误。以下是常见错误：

| 你的写法 | Rex 的提示 |
| --- | --- |
| `rex.set("resume.trust.claude.dirs", "~/code")` | `unknown member "dirs" (did you mean "dir"?)` |
| `{ cmd = { "x" } }` | `unknown member "cmd" (did you mean "command"?)` |
| `["--model"] = { "keep", value = 1 }` | `unknown member "value" (did you mean "values"?)` |
| `["--model"] = { "keep", values = "1" }` | `unknown values "1" (did you mean the number 1, without quotes?)` |
| `["--model"] = { "keep", values = 0 }` | `unknown values 0 (did you mean "none"?)` |
| `rex.set("resume.trust.my.tool", { ... })` | `a rule's name can't have a dot in it, so resume.trust.my.tool sets the member "tool" of a rule named "my", and this rule is ignored. Name the rule my-tool or my_tool` |
| `rex.match.uuid("T-")` | `rex.match.uuid takes one table of options, such as { prefix = "T-" }` |

如果不小心替换了 Rex 内置的整条规则或整个 `flags` 表，也会收到一条提示你应如何编写的警告：

```lua
rex.set("resume.trust.claude", { dir = "~/code" })
rex.set("resume.trust.copilot.flags", { ["--model"] = { "keep", values = 1 } })
```

```
$ rex config check
...
warning init.lua:1: setting: resume.trust.claude: command is missing, so this rule is ignored. This line sets the whole rule, which replaces the rule Rex ships. To change one part of it, set resume.trust.claude.flags.<flag> or resume.trust.claude.dir instead
warning init.lua:2: setting: resume.trust.copilot.flags replaces the 67 flags of the rule Rex ships, so the rule lists only 1 flag, and a launch line with any other flag is not trusted. To change one flag and keep the rest, set resume.trust.copilot.flags.<flag> instead
```

将程序写成相对于主目录或当前目录的路径（例如 `~/bin/x` 或 `./x`）永远不会匹配，因为程序上报的是其名称或完整路径。Rex 会就此发出警告并说明正确写法：

```
warning init.lua:1: setting: resume.trust.x: command element 1: "~/bin/x" starts with ~, which stands for the home directory only in dir and in rex.match.under, so this rule never matches. Write the program's name, "x", or its full path, "/Users/you/bin/x"
```

`rex config reload` 会立即将新规则应用到正在运行的终端。如果重载失败，上一次成功加载的规则会继续生效。如果自服务端启动以来从未成功加载过配置，则在成功加载之前不会恢复任何程序。

要查看某个终端里的程序为何不被信任，请列出该终端的记录：

```sh
rex block call -b "$REX_BLOCK" program_resume_records
```

不被信任的记录包含一个 `untrusted_reason` 字段：

| 原因 | 说明 |
| --- | --- |
| `no_rule` | 没有规则指定该命令。位于 `rex.match.under` 目录之外的路径也会产生此原因。 |
| `program_differs` | 进程不是该命令所启动的程序，或者命令开头的路径指向了另一个文件。 |
| `program_not_found` | 程序启动时的 `PATH` 中没有任何绝对路径条目包含该程序。 |
| `program_in_dir` | `PATH` 为该程序找到的所有文件都位于它当前运行的目录内，且其中没有一个是正在运行的程序本身。参见[重启后的可执行文件路径](/features/session-restore#restarted-executable-path)。 |
| `wrapped` | 进程在 shell 或自身以外的其他程序（例如沙盒）下运行。 |
| `flag_not_listed` | 程序启动时使用了规则中未列出的标志。 |
| `flag_value` | 标志的值不符合规则要求，例如为不接受值的标志提供了值。 |
| `word_excepted` | 程序启动时使用了规则在 `except` 中列出的子命令，例如 `crush run` 中的 `run`。 |
| `flags_differ` | 对于没有 `flags` 的规则，命令后面还带了其他参数；或者已保存的命令带有规则现在要求丢弃的标志。 |
| `extra_argument` | 被检测程序的命令行包含规则未指定的参数，例如 `ssh devbox ls` 中的 `ls`。 |
| `dir_not_allowed` | 程序将在规则允许的目录之外被恢复。 |
| `launch_unreadable` | Rex 无法读取该程序的命令行。 |
| `config_incomplete` | `init.lua` 在执行结束前失败，且之前没有成功加载过的配置。 |

由 `detect` 规则找到的记录包含 `"source":"detected"`。没有任何 `detect` 规则指定的程序不会产生记录。当某条规则指定了该程序但不信任其命令行时，记录会被列出并附带原因，且其 `command` 仅包含程序名称：

```json
{"records":[{"owner":{"pid":62353,"name":"sleep"},"program":"sleep","cwd":"/Users/you/code","reported_at":"2026-11-27T19:29:38Z","source":"detected","untrusted_reason":"extra_argument","command":["sleep"]}]}
```

在 `rex config check` 中，带有 `detect` 的规则会有一行 `detect:`。对于有 `flags` 的规则，它会显示 `resumes without a report`；对于没有 `flags` 的规则，则会显示 `resumes without a report, if started with no flags`。
