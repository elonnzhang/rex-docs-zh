---
title: "远程访问"
canonical_url: https://www.superlogical.com/rex/docs/linux/remote-access
---

# 远程访问

本页介绍如何在安装并运行 Rex 服务端后远程访问它。在 Linux 或 FreeBSD 上，Rex 服务端默认仅监听本机上的 Unix 套接字。在 Windows 上，它默认仅监听只有账户所有者才能打开的命名管道。

要从另一台机器上的客户端连接到你的服务端，你必须指定一个网络监听器或通过 SSH 访问它。本页将介绍每一种方式及其细节。

**目前 Rex 仅根据连接方式来信任调用方**，因此除非网络层告知身份，否则它无法核实对方是谁。这就是服务端默认只在本地监听，以及下方每个监听器都对放行对象格外谨慎的原因。这是一个短期限制。我们计划引入完整的身份验证和授权系统，包括支持现有的 SSH 密钥。

在此之前，我们推荐使用 [SSH](#ssh)。大多数机器已经运行了 SSH，它直接使用你已有的密钥，而且服务端能看到你的 SSH 登录身份——Rex 正是据此决定谁可以进入。除了 sshd 之外，不需要任何其他程序在网络上监听。

| 监听器 | 所需条件 | 适用模式 | 识别调用方身份 |
| --- | --- | --- | --- |
| SSH | 机器的 SSH 访问权限 | 个人服务端和共享服务端 | 是 |
| 内置 Tailscale | 一个 Tailscale 账户 | 个人服务端和共享服务端 | 是 |
| Tailscale Serve | 机器上运行着 Tailscale | 共享服务端和登录服务端 | 是 |
| Tailnet 地址 | 机器上运行着 Tailscale | 共享服务端和登录服务端 | 是 |
| 明文 HTTP | `--allow-anonymous` | 所有模式 | 否 |
| 其他 VPN | `--allow-anonymous` | 所有模式 | 否 |

组织可以通过[设备策略](/server/device-policy)禁用 Tailscale 等监听器。

## SSH

几乎所有联网机器都已经安装了 SSH，你可以使用现有的 SSH 凭据连接到 Rex。这是远程访问 Rex 推荐的起步方式。

你可以使用 `ssh://` 地址通过 SSH 连接到服务端。如果系统上有 `ssh`，Rex 会直接调用你自己的系统 `ssh`，因此它会使用你的密钥、agent、配置文件等。

```sh
rex -S ssh://alice@build.example.com ls
rex hosts add build ssh://alice@build.example.com
```

地址格式为 `ssh://[USER@]HOST[:PORT][/SOCKET]`。如果不指定套接字，Rex 会查找该 SSH 用户的个人服务端；如果没有运行中的服务端，则会自动启动一个。如果目标机器上设置了 `REX_AUTOSTART=0`，Rex 不会通过 SSH 自动启动你的服务端。

在 Linux 上，退出登录时你的个人服务端的套接字会被移除，**这会终止你所有正在运行的会话。** 请运行 `loginctl enable-linger` 启用 linger 以防止这种情况发生。

为了让 SSH 方式正常工作，`rex` 必须位于 SSH 连接的 `PATH` 中，或者位于 `~/.local/bin`（因为我们的非特权用户安装会放到那里，所以我们会显式检查该目录）。

## 内置 Tailscale {#built-in-tailscale}

使用 `--tailscale` 时，服务端会使用 Rex 内置的 Tailscale 作为一台独立设备加入你的 tailnet。机器本身无需安装 Tailscale。

```sh
rex server start --tailscale
```

首次启动时，服务端需要登录 Tailscale。登录链接会显示在 `rex server status` 和服务端日志中。若要在没有浏览器的情况下登录，请使用 `--tailscale-auth-key-file FILE` 传入一次性授权密钥，或使用 `-` 从标准输入读取。服务端会保存其登录状态，因此只需要使用一次该密钥。

除非你通过 `--tailscale-hostname` 指定其他名称，否则该设备的名称为 `rex`。其地址为 `https://rex.<tailnet>.ts.net`。你的 tailnet 必须启用 MagicDNS 和 HTTPS 证书。

若要将其注册为带标签的设备，请添加 `--tailscale-advertise-tag tag:NAME`。带标签的设备没有所有者，因此还需要同时加上 `--tailscale-allow-tailnet-members`。详见[谁可以连接](#who-can-connect)。

在 Windows 上，你必须在 `rex server install` 的 `--` 之后指定这些选项。Windows 服务没有标准输入，因此请以文件形式提供授权密钥：

```powershell
rex server install -- --tailscale --tailscale-auth-key-file C:\Users\alice\ts-key.txt
```

## Tailscale Serve

如果机器上已经在运行 Tailscale，Tailscale Serve 可以将 HTTPS 连接转发到 Rex 监听的套接字上。这是访问共享服务端或登录服务端的常见方式。

运行 `sudo systemctl edit rex.service`（或 `rex-login-server.service`），并将该套接字添加到命令行中。升级软件包会保留此文件。对于共享服务端：

```ini
[Unit]
After=tailscaled.service
Requires=tailscaled.service

[Service]
ExecStart=
ExecStart=/usr/bin/rex server run --listen /run/rex/server.sock \
  --state-dir /var/lib/rex --socket-mode 0660 --log-format text \
  --extra-listen tailnet-serve:///run/rex/serve.sock
```

对于登录服务端，命令行如下：

```ini
ExecStart=
ExecStart=/usr/bin/rex login-server --listen unix:///run/rex/login-server.sock \
  --accounts /etc/rex/accounts.jsonc --runtime-root /run/rex --log-format text \
  --pam-service rex-login-server --extra-listen tailnet-serve:///run/rex/serve.sock
```

在 Alpine 上，请将 `/etc/conf.d/rex`（或 `/etc/conf.d/rex-login-server`）中的 `command_args` 设为相同的命令行，但去掉 `/usr/bin/rex`。`rc_need` 取代了 `After=` 和 `Requires=`。对于共享服务端：

```sh
command_args="server run --listen /run/rex/server.sock \
  --state-dir /var/lib/rex --socket-mode 0660 --log-format text \
  --extra-listen tailnet-serve:///run/rex/serve.sock"
rc_need="tailscale"
```

在 FreeBSD 上，将该套接字添加到 `rex_flags`（或 `rex_login_server_flags`），然后重启服务。其套接字位于 `/var/run/rex`：

```sh
sysrc rex_flags="--extra-listen tailnet-serve:///var/run/rex/serve.sock"
service rex restart
```

然后将 Tailscale Serve 指向该套接字：

```sh
sudo tailscale serve --bg --https=443 unix:/run/rex/serve.sock
```

在 FreeBSD 上，该地址为 `unix:/var/run/rex/serve.sock`。

访问地址是机器自己的 tailnet 名称，例如 `https://build.<tailnet>.ts.net`。

Tailscale Serve 不会告知 Rex 带标签设备的身份，因此像 CI runner 这样的带标签设备无法通过这种方式连接。请改用 Tailnet 地址来为它们提供服务。

**用于 Serve 套接字的协议前缀必须使用 `tailnet-serve://`，绝不能使用 `unix://`。** 如果使用 `unix://`，服务端启动时不会报错，但会把来自 tailnet 的每一个调用方都视为运行 tailscaled 的账户（通常是 root）。

### 套接字激活的服务端 {#socket-activated-servers}

启用 `rex.socket` 或 `rex-login-server.socket` 时，上述 drop-in 配置依然可以直接生效，但服务端只有在已经运行后才会创建 Serve 套接字，因此通过 Tailscale Serve 发起的请求无法触发它启动。若要允许这样做，请将 Serve 套接字也添加到套接字单元中。运行 `sudo systemctl edit rex.socket`（或 `rex-login-server.socket`）并添加：

```ini
[Socket]
ListenStream=/run/rex/serve.sock
```

保留服务单元 drop-in 中的 `--extra-listen` 选项。然后先停止这两个单元，再重新启动套接字单元，以便 systemd 创建新套接字：

```sh
sudo systemctl stop rex.socket rex.service
sudo systemctl start rex.socket
```

对于登录服务端，对应的单元是 `rex-login-server.socket` 和 `rex-login-server.service`。Serve 套接字会继承套接字单元的权限模式，并且 Tailscale Serve 仍然可以访问它，因为 tailscaled 通常以 root 身份运行。详见[自定义套接字](/linux/shared-server#customizing-the-socket)。

## Tailnet 地址 {#tailnet-address}

服务端还可以直接监听机器的 tailnet 地址，并使用机器自身的 Tailscale 来识别调用方。按上文 Serve 套接字的相同方式，将以下选项添加到服务端的命令行中：

```sh
--extra-listen tailnet://:7297
```

端口是必填项。该连接是经 Tailscale 加密的明文 HTTP，地址为 `http://build.<tailnet>.ts.net:7297`。

## 谁可以连接 {#who-can-connect}

**连接到服务端的调用方可以执行该服务端能执行的一切操作**，包括以其运行账户的身份启动程序。请谨慎控制访问权限。

对于个人服务端或共享服务端，默认情况下仅允许拥有该机器（或对于内置 Tailscale 而言，拥有该 Rex 设备）的 Tailscale 用户进入。若要允许其他人进入：

| 监听器 | 选项 | 放行对象 |
| --- | --- | --- |
| 内置 Tailscale | `--tailscale-allow-tailnet-members` | tailnet 中你的 ACL 所允许的任何人 |
| Serve 或 Tailnet 地址 | `--tailnet-allow-identified` | 任何 Tailscale 能够识别身份的人 |

带标签的机器或设备没有所有者，因此它必须使用上述选项之一才能让任何人进入。

登录服务端有所不同。它会放行所有 Tailscale 能够识别身份的人，因为由其[账户文件](/linux/login-server#accounts-file)决定每个人可以使用哪些账户。

要查看当前有哪些客户端连接到服务端，请在其上运行 `rex client ls`。其中的 `principal` 列会显示每个客户端的身份。

## 明文 HTTP {#plain-http}

明文 HTTP 监听器无法区分不同的调用方，因此除非你同时传入 `--allow-anonymous`，否则 Rex 会拒绝启用它：

```sh
rex server start --extra-listen :7297 --allow-anonymous
```

**此时每一个连接都拥有完整权限。** 请仅在你完全掌控的网络中这样做。登录服务端只会允许此类调用方使用其 principals 中包含 `anonymous` 的账户，并且永远不允许使用 root。

再次强调，在开放网络上这样做**极其危险**，你通常不应该这么做。提供此选项是为了让你能够将它与限制访问来源的网络配合使用，例如[你自己的 VPN](#vpns)。

## VPN {#vpns}

你可以使用任何网络设备或自定义 VPN，例如 WireGuard、ZeroTier、NetBird 等。为此，请直接监听对应的网络设备地址：

```sh
rex server start \
  --extra-listen http://10.0.0.5:7297 --allow-anonymous
```

请使用 VPN 地址本身。不带主机的地址（例如 `:7297`）会监听机器上的所有地址，包括其他网络上的地址。

**所有能访问到该地址的人都拥有完整权限。** Rex 无法区分调用方身份，因此每个调用方都可以执行服务端能做的一切操作，包括以其账户身份启动程序。在私有 VPN 上，这意味着 VPN 上的所有人以及这台机器上的所有账户。如果你的 VPN 支持访问规则，请使用这些规则来限制哪些设备可以访问此端口。登录服务端会按[明文 HTTP](#plain-http) 中所述限制这些调用方。

该监听器依赖 VPN 处于已连接状态。如果服务端无法监听某个地址，它会完全无法启动，甚至连其 Unix 套接字也不会启动。因此请像 [Tailscale Serve](#tailscale-serve) 中那样将这些选项写入服务的命令行中，而不要依赖 `rex server start`（它不会保存选项，也不会修改已经在运行的服务端）。systemd 和 FreeBSD 会每 5 秒重试一次，因此服务端会在 VPN 连接后很快启动。

要连接时，请在同样连入该 VPN 的设备上将 `http://10.0.0.5:7297` 添加为主机。有些设备一次只能运行一个 VPN，因此开启另一个 VPN（包括 Tailscale）会导致 Rex 断开连接。

## 将服务端添加到客户端 {#adding-the-server-to-a-client}

在 Rex for Mac 中，选择 **Add Remote Host…** 并输入服务端的地址。

在命令行中，通过 `-S` 传递地址，或者将其保存为主机后使用标签名：

```sh
rex -S https://build.example.ts.net ls
rex hosts add build https://build.example.ts.net
rex -S build ls
```

对于裸主机名（例如 `build.example.ts.net`），会依次尝试 443 端口的 HTTPS、7297 端口的 HTTPS，最后是 7297 端口的 HTTP。

若要以特定账户连接到登录服务端，请将账户名放在主机名前面，例如 `https://root@build.example.ts.net`。详见[选择账户](/linux/login-server#choosing-an-account)。

**注意：目前的 `rex hosts` 仅限 CLI 使用。** 它不会同步到图形客户端或跨机器同步。这一点将在未来改进。

## NixOS

NixOS 模块为每种监听器都提供了对应的选项：

| 选项 | 配置内容 |
| --- | --- |
| `services.rex.tailscale.enable` | 内置 Tailscale，配套有 `hostname`、`authKeyFile` 和 `advertiseTags` |
| `services.rex.tailscaleServe.enable` | 共享服务端的 Tailscale Serve |
| `services.rex.loginServer.tailscaleServe.enable` | 登录服务端的 Tailscale Serve |
| `services.rex.allowAnonymous` | 共享服务端的明文 HTTP；`openFirewall` 会开放其 `port` |
| `services.rex.loginServer.allowAnonymous` | 登录服务端的明文 HTTP 监听器 |

启用 `socketActivation` 后，模块的套接字单元也会托管 Serve 套接字，因此通过 Tailscale Serve 发来的请求同样可以启动服务端。

若要为这台机器上的所有 Rex 禁用这些监听器，请设置 `programs.rex.devicePolicy`。详见[设备策略](/server/device-policy#nixos)。

## Windows

在 Windows 上，每种监听器的支持情况如下：

| 监听器 | 在 Windows 上 |
| --- | --- |
| SSH | 可用，需配合微软的 OpenSSH Server。详见[在 Windows 上使用 SSH](#ssh-with-windows) |
| 内置 Tailscale | 可用，使用 `--tailscale` |
| Tailscale Serve | 不支持（会被拒绝），`login-server://` 也是如此 |
| Tailnet 地址 | 可通过采用正常网络适配器的 `tailscaled` 使用；不支持用户态（userspace）`tailscaled` |
| 明文 HTTP | 可用，需使用 `--extra-listen` 和 `--allow-anonymous` |
| 其他 VPN | 可用，需使用 `--extra-listen` 和 `--allow-anonymous` |

若要让服务端每次启动时都保留监听器设置，请在 `rex server install` 的 `--` 之后传入这些选项（无论是否使用 `--user`）：

```powershell
rex server install -- --tailscale
rex server install -- --extra-listen http://10.0.0.5:7297 --allow-anonymous
```

`rex server start` 也接受相同的选项，但仅在服务端停止前有效。详见[服务端参数](/windows/running#server-flags)。

### 在 Windows 上使用 SSH {#ssh-with-windows}

[SSH](#ssh) 需要安装并配置微软的 OpenSSH Server。请在通过**以管理员身份运行**打开的终端中执行：

```powershell
Add-WindowsCapability -Online -Name OpenSSH.Server~~~~0.0.1.0
Set-Service sshd -StartupType Automatic
Start-Service sshd
```

其防火墙规则默认仅在网络设置为“专用”时才允许 SSH 进入。对于管理员账户，sshd 会从 `C:\ProgramData\ssh\administrators_authorized_keys` 读取密钥，而不是从 `~\.ssh\authorized_keys`。

### 防火墙 {#the-firewall}

你启动的服务端首次监听 TCP 端口时，Windows 安全中心会弹窗询问是否允许公用和专用网络访问此应用（Rex Server）。请选择**允许**。

**点击“取消”会导致该端口被阻止。** 弹窗一出现，Windows 就会添加名为 `Rex Server` 的阻止规则，点击取消会保留这些规则。后续启动不会再次询问，连接则会超时。要撤销此操作，请前往 **Windows 安全中心 > 防火墙和网络保护 > 允许应用通过防火墙** 并允许 Rex Server，或者在通过**以管理员身份运行**启动的终端中删除这些规则：

```powershell
Remove-NetFirewallRule -DisplayName "Rex Server"
```

**Windows 服务需要手动配置。** 由于可能没有人登录来查看弹窗，Windows 会直接阻止其端口，且不会添加任何规则。请在通过**以管理员身份运行**启动的终端中提前允许 `rex.exe`：

```powershell
New-NetFirewallRule -DisplayName "Rex Server" -Direction Inbound `
  -Program "C:\Program Files\Rex Server\rex.exe" -Action Allow
```

对于 WinGet zip 版，请使用 `(Get-Command rex).Source` 输出的路径。针对同一路径的阻止规则优先级高于此允许规则，因此请先删除已有的阻止规则。

每条规则都只针对 `rex.exe` 的某一个路径。切换到其他 WinGet 渠道，或在 WinGet zip 版与 MSI 版之间切换，都会改变 `rex.exe` 的路径，因此你需要重新添加允许规则。MSI 版本升级会保留其安装目录，也会保留对应的规则。
