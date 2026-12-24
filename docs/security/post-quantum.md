---
title: "后量子密码学 (PQC)"
canonical_url: https://www.superlogical.com/rex/docs/security/post-quantum
---

# 后量子密码学 (PQC)

2026 年 12 月，NSA、CISA 和美国国家网络总监办公室发布了一份关于影响部分现有密码学近期进展的[联合声明](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities)，NSA 同时发布了一份[安全建议](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF)，敦促各方加快向后量子密码学迁移。

随后，多家支撑互联网基础设施的公司也纷纷表态。[Amazon、Anthropic、Apple、Google、OpenAI 等公司](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography)发布了联合声明以支持美国政府的指导方针。Google [将其后量子迁移截止日期提前](https://blog.google/innovation-and-ai/technology/safety-security/post-quantum-cryptography-statement/)到了 2029 年，这与 [Cloudflare](https://blog.cloudflare.com/post-quantum-roadmap/) 的目标年份一致。

这引发了人们对各类软件系统中后量子密码学现状的广泛关注。Superlogical 和 Rex 处于关键的安全位置，因此我们致力于全力支持这一过渡。

本页说明了 Rex 在哪些地方已经采用了后量子密码学、哪些地方尚未支持，以及你可以如何应对现存差距。内容涵盖 Rex 建立的各类连接、软件包和应用的签名、如何自行验证 Rex 的签名密钥，以及其余部分的路线图。

## 连接 {#connections}

| 连接 | 密钥交换 | 后量子支持 |
| ---- | -------- | ---------- |
| Rex 的 TLS 连接 | X25519MLKEM768 | 是 |
| Superlogical 域名 | X25519MLKEM768 | 是 |
| 配对使用的 DERP 中继 | X25519MLKEM768 | 是 |
| 内置 Tailscale，设备之间 | 带 ML-KEM-768 的 WireGuard | 是（需对端支持） |
| 内置 Tailscale，至 Tailscale 服务器 | X25519 | 否 |
| 配对隧道 | 带预共享密钥的 WireGuard | 是 |
| `ssh://` 远程连接 | 取决于系统 `ssh` 的选择 | 取决于你的 `ssh` |
| Rex for iOS 的 SSH 客户端 | 仅传统算法 | 否 |

目前尚未具备后量子就绪能力的连接属于上游依赖问题：

- 内置 Tailscale 与 Tailscale 协调服务器之间的连接使用 X25519。协调服务器负责设备登录并向其通告对端信息，但你的终端流量从不经过该服务器。经由 Tailscale 中继服务器转发的流量仍受你设备之间的 WireGuard 握手保护。
- Rex for iOS 的 SSH 客户端目前仅提供传统密钥交换，因为它所基于的 `swift-nio-ssh` 库尚未实现后量子密钥交换。请参阅 [Rex for iOS](#rex-for-ios)。

`ssh://` 远程连接取决于你本机的 `ssh`。请参阅 [SSH](#ssh)。

### TLS {#tls}

Rex 服务端的 HTTPS 监听器、客户端与服务端之间的 WebSocket 连接、通过 tailnet 建立的连接以及[登录服务端](/linux/login-server)全部使用 TLS。Rex 基于 Go 构建，默认提供混合模式 X25519MLKEM768 密钥交换。

`pkgs.superlogical.com`、`blob.superlogical.com`、`dl.superlogical.com` 和 `relays.superlogical.com` 同样会与任何支持该算法的客户端协商 X25519MLKEM768。配对所用的中继服务器（即 Tailscale 的中继服务器）亦是如此。

### 内置 Tailscale {#built-in-tailscale}

[内置 Tailscale](/linux/remote-access#built-in-tailscale) 会与其他支持的设备使用混合模式 ML-KEM-768 WireGuard 握手。较旧的 Tailscale 设备则会回退至传统握手。

## SSH {#ssh}

`ssh://` 远程连接会通过子进程调用系统自带的 `ssh`，并使用你自己的配置，因此其后量子就绪程度取决于你的配置。OpenSSH 10.0 及更高版本在与支持的主机连接时默认使用后量子算法 `mlkem768x25519-sha256`。不过下方记录了两个重要例外。

要查看某台主机实际使用的密钥交换算法，请运行：

```sh
ssh -v build.example.com true 2>&1 | grep 'kex: algorithm'
```

### macOS {#macos}

**在 macOS 上，`ssh://` 远程连接可能不会使用后量子密钥交换。** Apple 的 `ssh` 会读取 `/etc/ssh/crypto.conf`，该文件将传统算法 `ecdh-sha2-nistp256` 排在首位。由于每台服务器都支持该算法，即使服务器支持后量子算法，macOS 也会优先选择它。

请运行上方命令检查你的主机实际使用了什么算法。如果你需要从 Mac 使用后量子 SSH，请在修改前先了解你所用 macOS 版本的 `ssh` 配置方式，或咨询负责管理该 Mac 的人员。

以上行为已在 macOS 27.2.1 上验证。

### Windows {#windows}

在 Windows 上，`ssh://` 远程连接不会使用后量子密钥交换。Windows 内置的 OpenSSH 版本为 9.5，不包含 ML-KEM 或任何其他后量子算法。

请运行上方命令检查你的主机实际使用了什么算法。如果你需要从 Windows 使用后量子 SSH，请在修改前先了解如何为你的 Windows 版本安装更新版本的 OpenSSH，或咨询负责管理该 PC 的人员。

以上行为已在 Windows 11 26H2（内部版本 26300.10248）上验证。

### Rex for iOS {#rex-for-ios}

Rex for iOS 内置了独立的 SSH 客户端，目前尚未支持后量子密钥交换，正在等待其依赖的 SSH 库提供支持。请参阅[路线图](#roadmap)。

## 签名 {#signatures}

Rex 应用目前的签名均为传统签名算法。

由于 Rex 支持的包管理器目前都无法验证第三方仓库的后量子签名，因此 Rex 自身的软件包密钥采用 RSA-4096。它们未使用 2026 年 12 月安全建议中被质疑的 256 位椭圆曲线算法。

| 签名对象 | 签名方式 | 密钥 |
| -------- | -------- | ---- |
| apt、rpm 和 pacman 软件包 | OpenPGP | RSA-4096 |
| Alpine 软件包和 FreeBSD 目录 | apk 和 pkg 自身的 RSA 签名（基于 SHA-256） | RSA-4096 |
| Rex for Windows | Authenticode，通过 Azure Artifact Signing | Microsoft 托管 |
| Rex for Mac 与 macOS 服务端二进制文件 | Developer ID 与公证（Notarization） | Apple 托管 |
| Rex for Mac 更新 | Sparkle 的 Ed25519 签名，并配合代码签名校验 | Ed25519 |

后三项将在 Microsoft、Apple 和 Sparkle 提供支持后迁移至后量子签名。

## 验证密钥 {#verifying-the-keys}

你可以将系统信任的 Rex 密钥与下方的指纹进行比对。如[软件包内容](/linux/installation#package-contents)所述，Rex 的软件包会在以下位置保持这些密钥为最新：

| 软件包格式 | 密钥存放位置 |
| ---------- | ------------ |
| apt | `/usr/share/keyrings/rex-archive-keyring.gpg`，来自 `rex-archive-keyring` |
| dnf、yum 和 zypper | rpm 密钥环，来自 `https://pkgs.superlogical.com/rex/keys/rex.asc` |
| pacman | pacman 密钥环，来自 `rex-keyring` |
| Alpine | `/etc/apk/keys/hello@superlogical.com-33cd23a8.rsa.pub`，来自 `rex-keys` |
| FreeBSD | `/usr/local/etc/pkg/fingerprints/rex/trusted/hello@superlogical.com-33cd23a8`，来自 `rex` |

### OpenPGP {#openpgp}

apt、rpm 和 pacman 共用同一个 OpenPGP 密钥。其主密钥仅用于认证签名子密钥，不会存放在构建 Rex 的机器上；由子密钥负责为软件包签名。

| 密钥 | 指纹 |
| ---- | ---- |
| 主密钥 | `E28636AC71905C6DDE40C1EDFAA6B80F641307A7` |
| 签名子密钥 | `E032B88AE0C279B9EA9BDF27C00363666EE29BCE` |

在 Debian 和 Ubuntu 上：

```sh
gpg --show-keys /usr/share/keyrings/rex-archive-keyring.gpg
```

在 Arch 上：

```sh
sudo pacman-key --finger E28636AC71905C6DDE40C1EDFAA6B80F641307A7
```

对于 rpm，或者在安装任何内容之前提前检查密钥：

```sh
curl -fsSL https://pkgs.superlogical.com/rex/keys/rex.asc | gpg --show-keys
```

上述命令的输出均应显示这两个指纹，且两个密钥的算法均为 `rsa4096`。

### Alpine 与 FreeBSD {#alpine-and-freebsd}

Alpine 和 FreeBSD 共用同一个 RSA-4096 密钥。FreeBSD 通过密钥文件的 SHA-256 摘要来信任它：

```
6dfabd3946c5385afc3bb49bf983c88ab5a9149fdbeb8a5e9d3c950ec01bdfec
```

在 Alpine 上：

```sh
sha256sum /etc/apk/keys/hello@superlogical.com-33cd23a8.rsa.pub
```

在 FreeBSD 上，`fingerprint` 行应与该值一致：

```sh
cat /usr/local/etc/pkg/fingerprints/rex/trusted/hello@superlogical.com-33cd23a8
```

## 路线图 {#roadmap}

截至 2026 年 12 月，各部分的进展如下。我们会随着各项工作的推进更新此表。

| 项目 | 说明 | 状态 |
| ---- | ---- | ---- |
| [TLS](#tls) | 为 Rex 建立的每一个 TLS 连接启用后量子密钥交换。 | 已完成 |
| [内置 Tailscale](#built-in-tailscale) | Tailscale 设备之间启用后量子 WireGuard。 | 已完成 |
| [配对](/security/privacy#pairing) | 在每条配对隧道的握手中加入预共享密钥。 | 已完成 |
| [SHA-256 Alpine 签名](#signatures) | Alpine 软件包改用 SHA-256 签名以替代 SHA-1。 | 已完成 |
| [密钥更新包](/linux/upgrading#signing-keys) | 在系统上自动保持 Rex 签名密钥最新的软件包，使更换密钥无需重新运行安装脚本。 | 已完成 |
| 后量子签名密钥 | 与 RSA 密钥并行安装一把后量子签名密钥。 | 计划中 |
| 后量子 rpm 签名 | 同时使用新密钥对 rpm 软件包签名。 | 计划中，待新密钥广泛安装后实施 |
| 其他后量子软件包签名 | 使用新密钥对 apt、pacman、Alpine 和 FreeBSD 软件包签名。 | 等待各包管理器支持 |
| [Rex for iOS 的后量子 SSH](#rex-for-ios) | 为 Rex for iOS 的 SSH 客户端加入后量子密钥交换。 | 等待 `swift-nio-ssh` 支持 |
| 后量子代码签名 | 为 Rex for Windows 和 Rex for Mac 提供后量子签名。 | 等待 Microsoft 和 Apple 支持 |
