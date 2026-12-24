---
title: "隐私与遥测"
canonical_url: https://www.superlogical.com/rex/docs/security/privacy
---

# 隐私与遥测

**Rex 不收集遥测数据。** 它没有使用分析，没有自带的崩溃报告，也没有账号或授权验证。

本页列出了 Rex 各个部分会发起的每一个网络连接、发起时机以及发送的内容。[网络端点](#network-endpoints)一节列出了 Rex 可能连接的所有主机和端口及其触发条件。你在 Rex 内部运行的程序不在此列——它们会自行建立连接，不在我们的控制范围内。

本页内容为手动维护。如果其中有任何错误，请运用[汉隆的剃刀](https://en.wikipedia.org/wiki/Hanlon%27s_razor)：假设这是疏忽而非恶意，并告知我们以便修正。

## Rex for Mac {#rex-for-mac}

### 更新检查 {#update-checks}

Rex for Mac 大约每天检查一次新版本（在 Snapshot 通道上为每小时一次），方式是从 `blob.superlogical.com` 下载经过签名的发布源。仅当距离上次检查已超过相应间隔时，才会在启动时执行检查。更新检查无法关闭。

每次检查仅发送任何普通 Web 请求都会包含的信息：

- 你的 IP 地址。
- 包含应用名称与版本、Sparkle 版本及 `(macOS)` 的 User-Agent。

它不会发送账号信息、设备标识符、系统配置信息，也不会发送任何与你如何使用 Rex 相关的数据。

<span id="release-notes"></span>Rex 仅在你打开某版本的发布说明时，才会从 `blob.superlogical.com` 获取该说明。该请求仅包含产品名称和版本号。

### 本地服务端 {#the-local-server}

Rex for Mac 会在你的 Mac 上运行一个 Rex 服务端，并通过 Unix 套接字与其通信，因此该流量绝不会离开你的设备。应用启动该服务端时不启用任何网络监听器或 Tailscale。

### 远程服务端 {#remote-servers}

Rex for Mac 仅连接你手动添加的服务端。在移除之前，它会保持与这些服务端的连接，并在启动时自动重新连接。它不会在你的网络中扫描或查找服务端。

## Rex for iOS {#rex-for-ios}

Rex for iOS 本身不收集遥测数据。Apple 会为所有应用收集部分数据，并且仅在你允许的情况下才会与 Superlogical 共享。

### 崩溃报告与分析 {#crash-reports-and-analytics}

如果在**设置 > 隐私与安全性 > 分析与改进**中开启了**与 App 开发者共享（Share With App Developers）**，Apple 会向我们发送：

- 崩溃报告，包含设备型号、iOS 版本、应用版本以及崩溃发生在 Rex 代码中的位置。
- 诊断信息，例如卡顿、启动缓慢以及电池或磁盘占用过高等情况。
- App Store 分析数据，例如会话数和活跃设备数。此类数据与其他用户的数据汇总在一起，无法识别单个用户。

这些数据不包含任何额外的特定于应用的元数据，例如你的服务端列表、名称、会话布局、终端内容等。它仅包含所有 App Store 应用都会报告的通用应用数据。如果关闭**与 App 开发者共享**，Apple 不会向我们发送上述任何数据。

无论此设置如何，Apple 始终会报告 Rex 的下载次数，这对所有应用都是如此。

如果你使用的是 TestFlight 构建版本（Preview 发布），无论**与 App 开发者共享**设置如何，TestFlight 都会向我们发送崩溃报告以及你提交的所有反馈。这是 TestFlight 的要求。

### 更新 {#updates}

Rex for iOS 从不自行检查更新。它通过 App Store 或 TestFlight 更新。仅当你打开<strong>新功能（What's New）</strong>时，它才会获取[发布说明](#release-notes)。

### Tailscale {#tailscale}

Rex for iOS 自带[内置 Tailscale](/reference/ios-settings#tailscale)，在你于 **Settings > Tailscale** 中登录之前处于关闭状态。开启后，它会像任何 Tailscale 设备一样连接到 Tailscale 的服务器（或你选择的控制服务器）以及你 tailnet 上的其他设备。

仅当你开启[向 Tailscale 发送日志（Send Logs to Tailscale）](/reference/ios-settings#setting-tailscale-send-logs-to-tailscale)时，它才会将日志发送给 Tailscale。启用了网络流日志的 tailnet 需要此选项。Superlogical 看不到这些日志。

### 远程服务端 {#remote-servers-1}

与 Rex for Mac 一样，Rex for iOS 仅连接你手动添加的服务端。它不会在你的网络中扫描或查找服务端。

## Rex for Windows {#rex-for-windows}

Rex for Windows 仍处于测试阶段，因此仅提供 Preview 和 Snapshot 版本。它建立的网络连接类型与 Rex for Mac 相同。

### 更新 {#updates-1}

Rex for Windows 大约每天检查一次新版本（在 Snapshot 通道上为每小时一次），方式是从 `blob.superlogical.com` 下载经过签名的发布源。仅当距离上次检查已超过相应间隔时，才会在启动时执行检查。

每次检查会发送你的 IP 地址，以及包含应用名称、版本和 `(Windows)` 的 User-Agent。

<span id="server-versions"></span>与 Rex for Mac 一样，仅当你在 **Settings > Server** 中选择了服务端通道时，它才会向 `blob.superlogical.com` 查询该通道；并且仅当你打开[发布说明](#release-notes)时才会获取相应内容。

### 本地服务端 {#the-local-server-1}

Rex for Windows 会在你的 PC 上运行一个 Rex 服务端，并通过仅允许你当前账号打开的命名管道与其通信。应用启动该服务端时不启用任何网络监听器或 Tailscale。

### 远程服务端 {#remote-servers-2}

Rex for Windows 仅连接你手动添加的服务端。在移除之前，它会保持与这些服务端的连接，并在启动时自动重新连接。

## Rex 服务端（所有平台） {#rex-server-all-platforms}

在默认设置下，Rex 服务端和 `rex` CLI 不会发起任何出站连接。

### 更新 {#updates-2}

服务端从不自行检查更新。

在 Linux 和 FreeBSD 上，你的系统包管理器会从 `pkgs.superlogical.com` 将其与你的其他软件包一同更新。安装脚本从 `pkgs.superlogical.com` 和 `blob.superlogical.com` 下载文件。

使用 Nix 时，你的 flake 会在你更新它时从 `pkgs.superlogical.com` 和 `blob.superlogical.com` 拉取 Rex。

在 Windows 上，WinGet 会在 `pkgs.superlogical.com` 检查 Rex 的 WinGet 源并从 `blob.superlogical.com` 下载，但仅当 `winget` 命令通过 `--source rex` 显式指定该源时才会发生。

这些请求仅发送包管理器或 Nix 常规会发送的信息，例如你的 IP 地址及其 User-Agent。

`winget list` 和 `winget upgrade` 通常会向每个源发送你 PC 上已安装程序的产品代码、名称和发布者。Rex 的 WinGet 源将这些字段声明为不支持，因此 WinGet 会在搜索时略过这些字段，该源永远不会得知你还安装了哪些其他软件。它仅根据 Rex 发布版本列表返回结果，并且不会记录收到的搜索请求。

### 远程服务端 {#remote-servers-3}

仅当你通过 `--server`、`REX_SERVER`、`rex home` 或 `rex hosts` 显式指定时，CLI 才会连接到其他服务端。

### 通过 SSH 安装 {#installing-over-ssh}

`rex server install ssh://HOST` 会先在你的本机从 `pkgs.superlogical.com` 下载安装脚本，然后通过 SSH 在 `HOST` 上运行它。随后，`HOST` 会像常规使用安装脚本一样下载 Rex。

### 配对 {#pairing}

配对是 Rex 中的一项功能，允许客户端或服务端从任意网络连接到另一台 Rex 服务端，无需 VPN、开放端口或任何账号。

配对基于 Tailscale 的 [Tailcat](https://tailscale.com/tailcat) 系统构建，无需注册任何账号。它利用全球中继服务器建立初始连接；如果之后能够建立直连，连接会自动切换为直连。

两端之间的流量经过端到端加密。中继主机可以看到双方的 IP 地址、公钥以及发送的字节数，但无法看到发送的具体内容。

Superlogical 目前与 Tailscale 达成协议，使用其全球中继集群。中继由 Tailscale 拥有和管理，但配对不需要也不使用 Tailscale 账号，不会加入任何 tailnet，且 Tailscale 无法读取通过中继的任何流量。

仅当服务端所有者请求配对设备时，服务端才会启动配对。在存在打开的配对链接或已有已配对设备期间，服务端会：

- 在启动时以及之后大约每小时从 `relays.superlogical.com` 获取一次中继列表。每次请求会发送你的 IP 地址和包含 Rex 版本的 User-Agent（例如 `rex/1.0.2`）。
- 保持与列表中两个中继服务器的连接。首次选择中继时，它会测量哪些中继距离最近。
- 在条件允许时通过 UDP 与已配对设备直连，并尝试通过 UPnP、NAT-PMP 或 PCP 请求路由器开放端口。

与服务端配对或连接到已配对服务端的设备，也会从其一侧通过自身的 Rex 服务端执行相同的操作。在没有任何已配对设备且没有打开的配对链接时，服务端不会建立任何此类连接。

### 内置 Tailscale {#built-in-tailscale}

[内置 Tailscale](/linux/remote-access#built-in-tailscale) 在你启用之前处于关闭状态。启用后，服务端会运行自身的 Tailscale 设备，并像任何其他 Tailscale 设备一样连接到：

- Tailscale 的协调服务器（或你选择的控制服务器），用于登录并加入你的 tailnet。该设备会告知服务器自己是一个 Rex 服务端及其版本号。
- Tailscale 的中继服务器以及你 tailnet 上的其他设备。
- 你的路由器，用于通过 UPnP、NAT-PMP 或 PCP 开放端口。
- Let's Encrypt，用于获取服务端的 HTTPS 证书。

与 Tailscale 官方应用默认行为一样，该 Tailscale 设备也会将其日志和客户端指标上传至 Tailscale。这些是 Tailscale 关于连接本身的日志，而非你的终端内容。如果你的 tailnet 管理员开启了网络流日志，这些日志也会发送至 Tailscale。[Tailscale 隐私政策](https://tailscale.com/privacy-policy)适用于此类数据。这些数据均不会发送给 Superlogical。

### 本机 Tailscale {#your-machines-tailscale}

使用 Tailscale Serve 或 tailnet 地址时，Rex 仅通过本机套接字向已安装的 Tailscale 询问当前连接者的身份，不会自行发起任何网络连接。

## 网络端点 {#network-endpoints}

以下是 Rex 会连接的所有主机。每个连接都是出站连接，且在单机上使用 Rex 无需其中任何一个主机。

| 主机 | 端口 | 使用方 | 时机 | 如何关闭 |
| ---- | ---- | ------ | ---- | -------- |
| `blob.superlogical.com` | TCP 443 | Rex for Mac | [更新检查](#update-checks)，大约每天一次 | 无法关闭 |
| `blob.superlogical.com` | TCP 443 | Rex for Windows | [更新检查](#rex-for-windows)，大约每天一次 | **Automatically Check for Updates** |
| `blob.superlogical.com` | TCP 443 | Rex for Mac 和 Windows | 下载更新，或从[服务端通道](#server-versions)下载服务端 | 手动下载更新，并保留 Bundled 服务端 |
| `blob.superlogical.com` | TCP 443 | Rex for Mac、iOS 和 Windows | [发布说明](#release-notes)，仅在打开时 | 不打开即可 |
| `blob.superlogical.com` | TCP 443 | 安装脚本、Nix、WinGet | 安装或更新 Rex | 从软件源安装 |
| `pkgs.superlogical.com` | TCP 443 | 包管理器、安装脚本、Nix、WinGet | 安装或更新 Rex | 移除 Rex 软件源 |
| `pkgs.superlogical.com` | TCP 443 | `rex` CLI | [`rex server install ssh://HOST`](#installing-over-ssh) | 不运行该命令 |
| `dl.superlogical.com` | TCP 443 | 所有使用 `blob.superlogical.com` 或 `pkgs.superlogical.com` 的组件 | 当上述两个主机将请求重定向至此域名时 | 关闭触发重定向的来源 |
| `relays.superlogical.com` | TCP 443 | Rex 服务端 | [配对](#pairing)开启期间，大约每小时一次 | [设备策略](#with-a-device-policy) |
| 中继列表中的各个主机 | TCP 443、UDP 3478 | Rex 服务端 | [配对](#pairing)开启期间 | [设备策略](#with-a-device-policy) |
| 对端已配对设备 | UDP，任意端口 | Rex 服务端 | [配对](#pairing)开启且直连可行时 | [设备策略](#with-a-device-policy) |
| 你的路由器 | UDP 5351、UDP 1900 | Rex 服务端 | 配对或内置 Tailscale 开启期间 | [设备策略](#with-a-device-policy) |
| [Tailscale 服务器](https://tailscale.com/kb/1082/firewall-ports) | 参见 Tailscale 官方列表 | Rex 服务端、Rex for iOS | [内置 Tailscale](#built-in-tailscale) 开启期间 | 默认关闭，不开启即可 |
| `acme-v02.api.letsencrypt.org` | TCP 443 | Rex 服务端 | 内置 Tailscale 开启期间，用于获取 HTTPS 证书 | 默认关闭，不开启即可 |
| [Apple 服务器](https://support.apple.com/en-us/101555) | 参见 Apple 官方列表 | Rex for iOS | App Store 与 TestFlight 更新，以及[崩溃报告](#crash-reports-and-analytics) | 参见 [Rex for iOS](#rex-for-ios) |
| 你添加的服务端 | 你指定的端口 | 所有 Rex 应用、`rex` CLI | 服务端仍在你的列表中，或在命令中指定时 | 移除该服务端 |

**请按 DNS 域名放行 Superlogical 的主机。** 其背后的 IP 地址可能随时变动而不另行通知。`blob.superlogical.com` 和 `pkgs.superlogical.com` 会将大多数请求（包括更新源和下载）重定向至 `dl.superlogical.com`，因此请同时放行这三个域名。

**中继主机列在中继列表中。** Rex 从 [`https://relays.superlogical.com/v1/relays.json`](https://relays.superlogical.com/v1/relays.json) 读取该列表。除非条目指定了 `port` 或 `stun_port`，否则每个条目的 `host` 均表示一个使用 TCP 443 和 UDP 3478 的中继。该列表无需发布新版 Rex 即可将中继切换至其他主机，因此在更新防火墙规则时请一并核查。

列表中的中继为 Tailscale 的中继（例如 `derp1f.tailscale.com`）。Tailscale 可能会在不另行通知的情况下重命名或替换这些节点，因此请放行 TCP 443 和 UDP 3478 上的 `*.tailscale.com`，而非逐个列举主机名。屏蔽 `tailscale.com` 的网络会同时阻止配对功能。

对于内置 Tailscale 和 Apple 服务，请参照表格中链接的各自官方列表。它们可能会在不通知我们的情况下更改。

<span id="with-a-device-policy"></span>

### 设备策略 {#device-policy}

[设备策略](/server/device-policy)可以为一台设备上的所有 Rex 服务端关闭相关端点，包括 Rex for Mac 或 Rex for Windows 内置的服务端：

| 策略键 | 阻止内容 |
| ------ | -------- |
| `allow_tailscale: false` | 内置 Tailscale 所使用的 Tailscale 服务器、Let's Encrypt 及路由器访问。不会阻止配对（尽管配对中继同样由 Tailscale 托管） |
| `allow_pairing: false` | 服务端配对所使用的 `relays.superlogical.com`、列表中的中继、对端已配对设备及路由器访问 |
| `allow_remote_access: false` | 以上全部 |

正在运行的服务端会在策略关闭相关功能后约一分钟内停止这些连接。请参阅[更改策略](/server/device-policy#changing-the-policy)。

**设备策略不会阻止表格中的其余条目。** 更新检查、发布说明、包管理器、你添加的服务端以及 Rex for iOS 仍会照常工作。
