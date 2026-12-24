---
title: "在 Windows 上运行"
canonical_url: https://www.superlogical.com/rex/docs/windows/running
---

# 在 Windows 上运行

在 Windows 上，每个 Rex 服务端只能以单个账户身份登录：即安装该 Windows 服务的账户。[服务端模式](/linux/server-modes)、[共享服务端](/linux/shared-server)和[登录服务端](/linux/login-server)仅适用于 Linux 和 FreeBSD，不适用于 Windows。

如需在你管理的 PC 上禁用 Rex 的远程功能，请参阅[设备策略](/server/device-policy#windows)。

## 快速开始 {#quickstart}

本节介绍快速上手的推荐配置，特意省略了许多工作原理的细节。建议你详细阅读后续章节以全面了解。

1. 按照[在 Windows 上安装](/windows/installation#winget-msi)中的说明使用 WinGet 安装 Rex。

2. 使用**以管理员身份运行**打开终端，安装并启动 Microsoft 的 OpenSSH Server：

   ```powershell
   Add-WindowsCapability -Online -Name OpenSSH.Server~~~~0.0.1.0
   Set-Service sshd -StartupType Automatic
   Start-Service sshd
   ```

3. 在同一个终端中，添加你的公钥（例如 `~/.ssh/id_ed25519.pub` 的内容）。对于管理员账户，sshd 会从以下文件读取公钥，并且仅在只有管理员可修改该文件时才会信任它：

   ```powershell
   Add-Content C:\ProgramData\ssh\administrators_authorized_keys "ssh-ed25519 AAAA... alice@mac"
   icacls.exe C:\ProgramData\ssh\administrators_authorized_keys /inheritance:r /grant Administrators:F /grant SYSTEM:F
   ```

   对于标准账户，请改为将公钥添加到 `~\.ssh\authorized_keys`。

4. 在你的 Mac 上连接到该 PC（其中 `pc` 为其主机名或地址）：

   ```sh
   rex -S ssh://alice@pc ls
   ```

   在 Rex for Mac 中，选择 **Add Remote Host…** 并输入 `ssh://alice@pc`。

首次连接会启动你的服务端，并在你停止它之前持续运行。Windows 默认仅在设置为“专用”的网络上允许 SSH 入站连接。如需了解 Tailscale 及其他连接方式，请参阅[远程访问](/linux/remote-access#windows)。

## 服务端生命周期 {#server-lifetimes}

服务端的启动或安装方式决定了它会保持运行多长时间：

| 启动方式 | 启动时机 | 持续运行至 | 需要管理员权限 |
| --- | --- | --- | --- |
| 任意 `rex` 命令 | 运行该命令时 | 最后一个客户端断开后约 10 秒 | 否 |
| `ssh://` 连接 | 连接建立时 | 你手动停止它 | 否 |
| `rex server start` | 立即 | 你手动停止它或注销 | 否 |
| `rex server install --user` | 每次登录时 | 你注销时 | 否 |
| `rex server install` | 开机时，作为 Windows 服务 | 关机前（无论是否已登录） | 是 |

如果你只在 PC 前本地使用 Rex，让 `rex` 命令自动启动服务端即可。

如果你需要远程连接到 Rex，请使用 `rex server install` 将其配置为开机自启。如果无法获取管理员权限，则使用 `rex server install --user` 配置为登录时启动。

## 由 CLI 触发的服务端 {#cli-triggered-servers}

如果当前没有运行中的服务端，任意 `rex` 命令都会自动启动一个：

```powershell
rex ls
```

自动启动的服务端会在最后一个会话和最后一个连接关闭约 10 秒后自行退出。如果要启动一个在你停止或注销之前持续运行的服务端，请显式启动它：

```powershell
rex server start
```

`rex server status`、`rex server logs` 和 `rex server stop` 的用法与 Linux 上相同。详见[个人服务端](/linux/server-modes#personal-server)。

服务端监听命名管道 `\\.\pipe\rex-<SID>`，其中 `<SID>` 是你账户的安全标识符。如果设置了 `REX_RUNTIME_DIR`，管道名称会附带一个后缀，以便不同运行时目录的服务端互不冲突。

要禁止 `rex` 命令自动启动服务端，请设置 `REX_AUTOSTART=0`。

## 开机自启 {#starting-at-boot}

`rex server install` 会创建一个 Windows 服务，使服务端在开机时启动，并在无人登录的情况下保持运行。请在使用**以管理员身份运行**打开的终端中执行：

```powershell
rex server install
```

该服务以你自己的账户身份运行，而不是 LocalSystem。该命令在执行每项更改之前都会先打印说明：

- 创建服务 `RexServer-<SID>`，在“服务”控制台中显示为 "Rex Server (PC\alice)"。启动类型设为**自动（延迟启动）**，运行命令为 `"<path to rex.exe>" server run` 并附带你的[服务端参数](#server-flags)。
- 授予你的账户“作为服务登录”的权限。
- 将 "Rex Server" 注册为事件日志来源。
- 如果之前添加过[登录自启项](#starting-at-sign-in)，将其删除。

如果此时已有服务端在运行且没有任何会话或客户端在使用它，命令会将其停止并启动 Windows 服务取而代之。如果服务端仍有会话或客户端，它会继续运行，Windows 服务则会在下次开机时启动。命令会明确提示发生了哪种情况。

重复运行该命令是安全的，且会保留已有的服务端参数。当你移动 `rex.exe` 的位置后（例如在 WinGet zip 版与 MSI 版之间切换时），请重新运行该命令，以便服务指向新的路径。

## 登录时启动 {#starting-at-sign-in}

`rex server install --user` 会配置服务端在你每次登录 Windows 时启动，且无需管理员权限：

```powershell
rex server install --user
```

它会在 `HKCU\Software\Microsoft\Windows\CurrentVersion\Run` 下添加一个名为 "Rex Server" 的键值，用于运行 `rex server start` 并附带你的[服务端参数](#server-flags)。如果当前没有服务端在运行，它还会立即启动一个。该服务端会在你注销时停止。

重复运行该命令是安全的，且会保留已有的服务端参数。

该自启项会显示在任务管理器的**启动**标签页以及系统设置的**应用 > 启动**中。如果你在那里将其禁用，Windows 会跳过启动它；此时重新运行命令会给出提示，而不会擅自将其重新启用。

登录自启项和 Windows 服务不能同时用于启动服务端。当 Windows 服务已存在时，`rex server install --user` 会执行失败。请先按[移除服务](#removing-the-service)所示删除服务。

## 服务端参数 {#server-flags}

`rex server tailscale on` 及其他对运行中服务端的更改仅在停止前有效。要让服务端在每次启动时都带上指定参数，请将参数放在 `--` 之后：

```powershell
rex server install -- --tailscale
rex server install --user -- --extra-listen tailnet://:7297
```

Windows 服务会将这些参数传给 `server run`，登录自启项则会将它们传给 `server start`。使用 `--user` 时，命令立即启动的服务端也会获得这些参数。`rex server run --help` 和 `rex server start --help` 列出了各自支持的参数。

再次运行该命令时，`--` 的行为如下：

| 命令 | 服务端参数 |
| --- | --- |
| `rex server install` | 保留已设置的参数 |
| `rex server install -- --tailscale` | 替换为新的参数 |
| `rex server install --` | 移除所有参数 |

`--user` 的行为与此相同。从 `--user` 迁移到 Windows 服务时，登录自启项的参数会被自动继承到服务中。

该命令在做出任何修改之前都会先校验参数，并拒绝服务端本身不支持的参数。它还会拒绝以下不适用于由 Windows 启动的服务端的参数：

| 参数 | 原因 |
| --- | --- |
| `--listen` | `rex` 命令通过命名管道查找服务端。如需添加监听端点，请使用 `--extra-listen`。 |
| `--exit-empty` | 服务会在空闲后自行退出，而 Windows 在下次开机前不会再次启动它。 |
| `--tailscale-auth-key-file -` | Windows 不会向服务端提供标准输入。请改为指定文件路径。 |

已在运行的服务端会继续使用旧参数，直到重启为止。详见[停止与重启](#stopping-and-restarting)。`rex server start` 不会读取登录自启项中的参数，因此如需用新参数重启由登录自启项启动的服务端，请先停止它，然后重新运行 `rex server install --user` 或重新登录。

## 管理员权限 {#administrator-rights}

<strong>由 Windows 服务启动的服务端会在没有管理员权限的情况下运行，即使你的账户本身是管理员账户也是如此。</strong>该服务会使用降权后的令牌副本启动服务端，因此其中的每个终端、区块插件以及 `rex.exec` 程序都会像普通登录后一样运行。

由 `rex server start` 或任意 `rex` 命令启动的服务端也会获得同样的降权令牌，即使是在**以管理员身份运行**的终端或管理员的 `ssh` 会话中发起也是如此。如果 Windows 无法创建降权令牌，服务端启动将会失败。

<strong>在以管理员身份运行的终端中直接执行 <code>rex server run</code> 则会保留完整管理员权限。</strong>在这种场景下，我们默认你是明确需要管理员权限的。

## 日志 {#logs}

无论服务端是如何启动的（包括通过 Windows 服务启动），都可以用 `rex server logs` 查看其日志：

```powershell
rex server logs --follow
```

日志文件位于 `%LocalAppData%\rex\servers`。在增长超过 50MiB 之前，Rex 会自动清空它。

Windows 服务还会将事件写入事件查看器的“应用程序”日志，来源为 "Rex Server"：

| 事件 ID | 级别 | 含义 |
| --- | --- | --- |
| 1 | 信息 | 服务正在启动 |
| 2 | 信息 | 服务正在运行 |
| 3 | 信息 | Windows 请求停止服务 |
| 4 | 信息 | 服务已停止 |
| 5 | 错误 | 服务异常停止，事件中会说明原因 |

## 停止与重启 {#stopping-and-restarting}

无论服务端是如何启动的，都可以用 `rex server stop` 将其停止。这会终止其会话中正在运行的所有程序。服务端会保存会话布局，重启后 `rex ls` 会重新列出这些会话：

```powershell
rex server stop
```

如果服务端是由 Windows 服务启动的，停止后服务会保持停止状态，直到下次开机或你手动再次启动它。要启停该服务，请在使用**以管理员身份运行**打开的终端中执行：

```powershell
sc.exe start RexServer-<SID>
sc.exe stop RexServer-<SID>
```

也可以通过“服务”控制台操作，查找 "Rex Server (PC\alice)"。停止服务时，Windows 会给服务端 15 秒时间保存会话并退出，超时后强制结束进程。

在服务处于停止状态期间，任意 `rex` 命令仍可能会自行启动一个服务端，这会导致 `sc.exe start` 在该服务端停止之前失败。如果想防止这种情况发生，请设置 `REX_AUTOSTART=0`。

## 移除服务 {#removing-the-service}

`rex server uninstall` 会停止 Windows 服务（这会终止其会话中正在运行的所有程序），然后将其删除。请在使用**以管理员身份运行**打开的终端中执行：

```powershell
rex server uninstall
```

它还会注销事件日志中的 "Rex Server" 来源（除非其他账户的服务仍在使用它），并删除[登录自启项](#starting-at-sign-in)。

一旦存在 Windows 服务，即使只是想删除登录自启项，该命令也需要管理员权限。如果不存在服务，则不需要管理员权限，且由登录自启项启动的服务端会继续运行；可使用 `rex server stop` 将其停止。

你的账户会保留“作为服务登录”的权限，因为其他服务可能仍需要它。如需移除，请打开本地安全策略（`secpol.msc`），进入**本地策略 > 用户权限分配 > 作为服务登录**。

## 终端与 Shell {#terminals-and-shells}

每个终端都会运行服务端 `PATH` 中最先找到的 `pwsh.exe` 或 `powershell.exe`；如果两者都不存在，则回退到 `%ComSpec%`。目前没有设置项可以更改默认 Shell。如需运行其他 Shell，请将其作为命令传入：

```powershell
rex new -- cmd.exe
```

由 `rex` 命令、`rex server start` 或登录自启项启动的服务端，只会向终端传递白名单中的环境变量：常见的 Windows 变量（如 `USERPROFILE`、`APPDATA` 和 `ProgramFiles`）、常用工具链变量（如 `JAVA_HOME` 和 `GOPATH`），以及 `PATH`、`REX_*`、`XDG_*`、`LC_*` 和代理变量。如需传递其他变量，请使用 `--env` 启动服务端：

```powershell
rex server start --env NAME --env OTHER=value
```

`--env` 仅在启动新服务端时生效。要更改它，请先停止服务端再重新启动。如需在每次登录时保留该设置，请将其作为[服务端参数](#server-flags)传给登录自启项：

```powershell
rex server install --user -- --env NAME
```

由 Windows 服务启动的服务端会继承服务启动时 Windows 的系统环境变量和用户环境变量。你在系统设置中新增的变量，会在服务重启后生效。Windows 服务会拒绝 `--env`，因为只有 `rex server start` 支持该参数。

终端的 `TERM` 被设为 `xterm-256color`，Windows 上不支持 `rex terminfo setup`。关闭终端会立即终止其中的所有进程。

服务端重启后，终端可以恢复此前在 PowerShell、`cmd.exe`、nushell 或 Git Bash 中运行的程序。详见[会话恢复](/features/session-restore#programs-that-resume)。

## Windows 上不可用的功能 {#not-available-on-windows}

Rex 的以下部分依赖 Unix 系统：

| 功能 | 在 Windows 上的情况 |
| --- | --- |
| 共享服务端与登录服务端 | 每个账户运行各自的服务端 |
| 通过 socket 激活按需启动 | 任意 `rex` 命令都会启动服务端 |
| `--socket-mode` | 只有你的账户可以打开命名管道 |
| `tailnet-serve://` 与 `login-server://` 监听器 | 使用 `rex server install -- --tailscale` 启用 Rex 自带的 Tailscale 节点 |
| 搭配用户态 `tailscaled` 的 `tailnet://` | 使用带有常规网络适配器的 `tailscaled` |
| `rex terminfo setup` | 终端保持 `TERM=xterm-256color` |
| 通过 `rex server install ssh://` 安装到 Windows PC | 请先在该 PC 上安装 Rex，然后通过 [`ssh://` 端点](/linux/remote-access#ssh-with-windows)连接 |
| 通过 `SIGHUP` 重新打开日志 | 使用 `rex server logs`，日志上限为 50MiB |
