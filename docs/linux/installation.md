---
title: "在 Linux 上安装"
canonical_url: https://www.superlogical.com/rex/docs/linux/installation
---

# 在 Linux 上安装

Rex 可以在 Linux 上作为服务端运行，以便客户端将其作为远程主机访问。

## 快速开始 {#quickstart}

本节介绍快速上手的推荐配置。该配置通过 SSH 从客户端连接到你自己的个人服务端，无需其他额外设置。建议你继续阅读后续章节以及[远程访问](/linux/remote-access#ssh)，以了解详细原理和其他访问方式。

1. 在 Linux 机器上按照[安装](#install)中的步骤安装 Rex。

2. 配置个人服务端开机自启，并在你退出登录后保持运行。此操作无需 `sudo`，请使用你计划连接的用户账户运行：

   ```sh
   rex server install
   ```

   如果系统没有 systemd（例如 Alpine），请跳过此步骤。此时由首次连接启动的服务端会一直运行到机器重启。

3. 确认你可以从客户端使用 SSH 密钥登录，并且 SSH 能够在该主机上找到 `rex`：

   ```sh
   ssh alice@build.example.com rex version
   ```

4. 从客户端连接：

   ```sh
   rex -S ssh://alice@build.example.com ls
   ```

   在 Rex for Mac 中，选择 **Add Remote Host…** 并输入 `ssh://alice@build.example.com`。

如果多人需要在同一台机器上使用 Rex，请参阅[服务端模式](/linux/server-modes)。

## 系统要求 {#system-requirements}

| 要求 | 支持范围 |
| --- | --- |
| 架构 | 支持 SSE4.2 的 x86-64、ARM64 |
| C 标准库 | glibc 2.26 或更高版本（Amazon Linux 2、Ubuntu 18.04、Debian 10、RHEL 8 或更新版本），或 Alpine 3.21 及更高版本上的 musl |
| Init 系统 | 用于共享服务端和登录服务端的 systemd，或 Alpine 上的 OpenRC。`rex` 命令本身不依赖这两者。 |
| 软件包 | `.deb`（Debian、Ubuntu）、`.rpm`（Fedora、RHEL 及其衍生发行版、openSUSE）、`.pkg.tar.zst`（Arch Linux 及其衍生发行版）、`.apk`（Alpine）、Nix |

Alpine 软件包包含的是 Rex 的 musl 构建版本。由于 Rex 会在运行时加载 PAM，它是动态链接而非静态链接。在其他发行版（包括其他使用 musl 的发行版）上，可以使用 `--tarball` 仅安装二进制文件，在 musl 系统上它会自动选择 musl 构建版本。

## 安装 {#install}

::: code-group

```sh [Script]
curl -fsSL https://pkgs.superlogical.com/rex/install.sh | sh
```

```sh [Debian]
sudo apt-get update; sudo apt-get install -y ca-certificates curl &&
sudo install -d -m 0755 /usr/share/keyrings &&
sudo curl -fsSL https://pkgs.superlogical.com/rex/keys/rex-archive-keyring.gpg -o /usr/share/keyrings/rex-archive-keyring.gpg &&
printf 'Types: deb\nURIs: https://pkgs.superlogical.com/rex/apt\nSuites: stable\nComponents: main\nSigned-By: /usr/share/keyrings/rex-archive-keyring.gpg\n' | sudo tee /etc/apt/sources.list.d/rex.sources >/dev/null &&
printf '%s\n' 'Package: rex' 'Pin: origin pkgs.superlogical.com' 'Pin-Priority: 1001' '' 'Package: rex' 'Pin: release *' 'Pin-Priority: -1' | sudo tee /etc/apt/preferences.d/rex >/dev/null &&
sudo chmod 0644 /usr/share/keyrings/rex-archive-keyring.gpg /etc/apt/sources.list.d/rex.sources /etc/apt/preferences.d/rex &&
sudo apt-get update && sudo apt-get install --allow-downgrades rex
```

```sh [Fedora]
printf '[rex]\nname=Rex (stable)\nbaseurl=https://pkgs.superlogical.com/rex/rpm/stable/$basearch\nenabled=1\ngpgcheck=1\nrepo_gpgcheck=1\ngpgkey=https://pkgs.superlogical.com/rex/keys/rex.asc\n' | sudo install -m 0644 /dev/stdin /etc/yum.repos.d/rex.repo
sudo dnf install rex
```

```sh [openSUSE]
sudo rpm --import https://pkgs.superlogical.com/rex/keys/rex.asc
printf '[rex]\nname=Rex (stable)\nenabled=1\nautorefresh=1\nbaseurl=https://pkgs.superlogical.com/rex/rpm/stable/%s\ntype=rpm-md\ngpgcheck=1\ngpgkey=https://pkgs.superlogical.com/rex/keys/rex.asc\n' "$(uname -m)" | sudo install -m 0644 /dev/stdin /etc/zypp/repos.d/rex.repo
sudo zypper install rex
```

```sh [Arch Linux]
curl -fsSL -o /tmp/rex.asc https://pkgs.superlogical.com/rex/keys/rex.asc
sudo pacman-key --add /tmp/rex.asc
sudo pacman-key --lsign-key E28636AC71905C6DDE40C1EDFAA6B80F641307A7
printf '[rex]\nSigLevel = Required DatabaseRequired\nServer = https://pkgs.superlogical.com/rex/arch/stable/$arch\n' | sudo install -m 0644 /dev/stdin /etc/pacman.d/rex.conf
grep -qxF 'Include = /etc/pacman.d/rex.conf' /etc/pacman.conf || echo 'Include = /etc/pacman.d/rex.conf' | sudo tee -a /etc/pacman.conf >/dev/null
sudo pacman -Syu rex
```

```sh [Alpine]
wget -O /etc/apk/keys/hello@superlogical.com-33cd23a8.rsa.pub https://pkgs.superlogical.com/rex/keys/hello@superlogical.com-33cd23a8.rsa.pub
echo "https://pkgs.superlogical.com/rex/apk/stable" >> /etc/apk/repositories
apk update && apk add rex
```

```sh [Nix]
nix profile add https://pkgs.superlogical.com/rex/nix/stable.tar.gz
```

:::

<strong>安装脚本（<code>install.sh</code>）</strong>是一个便捷脚本，它会将 Rex 仓库添加到 apt、dnf、zypper、pacman 或 apk 并安装 `rex` 软件包，后续更新会随系统常规更新一并到达。再次运行该脚本即可升级 Rex，详见[升级](/linux/upgrading)。如果想先预览它会执行哪些操作，可以在 `sh` 后加上 `-s -- --dry-run`。在 NixOS 以及其他没有 Rex 仓库的发行版上，它会说明可用选项并退出。

如果系统没有 `curl`（例如新安装的 Ubuntu Desktop），可以使用 `wget` 运行该脚本：

```sh
wget -qO- https://pkgs.superlogical.com/rex/install.sh | sh
```

| 选项 | 作用 |
| --- | --- |
| `--channel NAME` | 从 `stable`、`preview` 或 `snapshot` 通道安装。 |
| `--tarball` | 仅将 `rex` 二进制文件安装到 `/usr/local/bin`，不安装任何服务。需要 glibc 2.26 及以上版本，或 musl（会安装 musl 构建版本）。再次运行脚本即可更新。 |
| `--user` | 无需 sudo，仅将 `rex` 二进制文件安装到 `~/.local/bin`。在带 systemd 的 Linux 上，它随后会自动为你运行 `rex server install`。再次带 `--user` 运行脚本即可更新。 |
| `--dry-run` | 打印每条将要执行的命令，但不实际运行。 |

在 `sh -s --` 之后传递选项。例如，仅安装二进制文件且不安装任何服务：

```sh
curl -fsSL https://pkgs.superlogical.com/rex/install.sh | sh -s -- --tarball
```

要执行无需 sudo 的用户级安装，请使用 `--user` 参数：

```sh
curl -fsSL https://pkgs.superlogical.com/rex/install.sh | sh -s -- --user
```

该脚本会将 `rex` 放到 `~/.local/bin`，如果该目录尚未加入你的 `PATH`，脚本会给出提示。Rex 客户端通过 SSH 连接时也会在该目录中查找 `rex`。

## 发布通道 {#channels}

Rex 在三个通道上发布版本：

| 通道 | 内容 |
| --- | --- |
| `stable` | 已打标签的正式发布版本 |
| `preview` | 下一版本的带标签预览版 |
| `snapshot` | 高频发布、可能不稳定的构建版本 |

以上安装命令默认使用 `stable`。

要稍后切换通道，请修改仓库文件中的通道名称：`/etc/apt/sources.list.d/rex.sources` 中的 `Suites:`、`/etc/yum.repos.d/rex.repo` 或 zypper 仓库中的 `name` 与 `baseurl` 行，或者 `/etc/pacman.d/rex.conf` 中的 `Server` 行。在 Alpine 上，如果仓库是由安装脚本配置的，请修改 `/etc/apk/repositories.d/rex.list`；如果是手动添加的，请修改 `/etc/apk/repositories` 中的 Rex 行，然后运行 `apk update`。

从 snapshot 切换到 preview 或 stable 会升级 Rex；从其他通道切回 snapshot 则属于降级，需要显式确认。详见[切换通道与降级](/linux/upgrading#switching-channels-and-downgrading)。

## 软件包内容 {#package-contents}

`rex` 软件包会安装以下内容：

| 路径 | 说明 |
| --- | --- |
| `/usr/bin/rex` | 服务端与 CLI 合二为一的可执行文件 |
| `rex.service` | 以 `rex` 账户运行的单个共享服务端。默认未启用。 |
| `rex.socket` | 在客户端首次连接时启动 `rex.service`。默认未启用。 |
| `rex-login-server.service` | 登录后按账户启动一个服务端。默认未启用。 |
| `rex-login-server.socket` | 在客户端首次连接时启动 `rex-login-server.service`。默认未启用。 |
| `rex` 账户与组 | 锁定的系统账户，主目录位于 `/var/lib/rex` |
| `/etc/rex/accounts.jsonc` | 登录服务端的账户配置。默认为空，不放行任何用户。 |
| `/etc/pam.d/rex-login-server` | 针对当前发行版的登录服务端 PAM 策略 |
| `xterm-rex` terminfo | Rex 的终端类型定义 |
| `/etc/ssh/ssh_config.d/50-rex.conf` | 当从 Rex 通过 SSH 连接到不识别 `xterm-rex` 的主机时，回退为 `xterm-256color` |

要运行服务端，请启用上述四个单元之一。每个 socket 单元都会在客户端首次连接时启动对应的服务，而不是在开机时立即启动。可参考[服务端模式](/linux/server-modes)进行选择。

在 Alpine 上，`/etc/init.d/rex` 和 `/etc/init.d/rex-login-server` 这两个 OpenRC 脚本取代了上述两个服务。软件包不会提供 `/etc/conf.d/rex` 或 `/etc/conf.d/rex-login-server`，因此你对服务的自定义修改应写入这两个文件。

在 Arch 上，软件包通过 `/usr/lib/sysusers.d/rex.conf` 创建 `rex` 账户，并通过 `/usr/lib/tmpfiles.d/rex.conf` 创建其主目录。

升级会保留你对账户文件和 PAM 策略的修改。详见[保留自定义修改](/linux/upgrading#keeping-your-changes)。

### 签名密钥 {#signing-keys}

`rex` 软件包还依赖一个用于存放 Rex 仓库公钥签名密钥的软件包，以便通过正常升级分发新密钥、完成常规密钥轮换：

| 包管理器 | 密钥包 | 密钥存放位置 |
| --- | --- | --- |
| apt | `rex-archive-keyring` | `/usr/share/keyrings/rex-archive-keyring.gpg` |
| pacman | `rex-keyring` | pacman 的密钥环 |
| apk | `rex-keys` | `/etc/apk/keys` |

dnf 和 zypper 没有独立的密钥包。仓库文件在 `gpgkey` 行中指定了 `https://pkgs.superlogical.com/rex/keys/rex.asc`，它们会在首次需要时自动从该地址下载新密钥。

在 Debian 和 Ubuntu 上，旧版本安装会保留 `/etc/apt/keyrings/rex-archive-keyring.gpg`，它是指向打包密钥环的符号链接。

### SSH 回退机制 {#the-ssh-fallback}

`50-rex.conf` 使用 ssh 的 `SetEnv` 关键字设置 `TERM`，因此实际行为取决于你的 OpenSSH 版本：

| OpenSSH | 实际行为 |
| --- | --- |
| 8.7 或更高版本 | ssh 会向不识别 `xterm-rex` 的主机发送 `xterm-256color`。 |
| 7.8 至 8.6 | ssh 会读取回退配置，但仍会发送 `xterm-rex`。RHEL 8 使用的是 8.0。 |
| 低于 7.8 | ssh 会拒绝任何包含该回退配置的文件，导致所有 ssh 命令失败。Amazon Linux 2 为 7.4，Ubuntu 18.04 为 7.6。 |

`rex terminfo setup`（无论是否带 `--system`）都会先检查 OpenSSH 版本。在低于 7.8 的 ssh 上，它会安装 terminfo 条目、跳过回退配置、说明原因，并以状态码 1 退出。软件包在安装时无法检查版本，因此会在所有系统上安装 `50-rex.conf`。这在 Ubuntu 18.04 上之所以安全，仅因为它的 ssh 不会读取该文件，详见 [Debian 与 Ubuntu](#debian-and-ubuntu)。

要检查 ssh 是否仍能正常解析其配置，请运行：

```sh
ssh -G example.com >/dev/null && echo ok
```

## Debian 与 Ubuntu {#debian-and-ubuntu}

Debian 和 Ubuntu 自带一个同名的无关软件包 `rex`：（R)?ex，一个 Perl 自动化框架。安装脚本和 **Debian** 标签页会将 Rex 仓库的优先级钉选在它之上，因此 apt 会安装 Rex，并在已安装 (R)?ex 时将其替换。该钉选规则还会防止自动更新将 Rex 替换回 (R)?ex。

如果 `rex -v` 输出的是 `(R)?ex`，说明你机器上已有的 apt 优先级配置高于该钉选规则。请运行 `apt-cache policy rex` 查看是哪条规则生效，修复后再次运行安装脚本。

在 Ubuntu 18.04 上，`/etc/ssh/ssh_config` 没有 `Include` 行，因此 ssh 不会读取 `/etc/ssh/ssh_config.d/50-rex.conf`。它的 OpenSSH 7.6 版本过旧，无法支持 [SSH 回退机制](#the-ssh-fallback)。**不要在 Ubuntu 18.04 上为 `/etc/ssh/ssh_config.d` 添加 `Include` 行。** 这会导致该机器上所有账户的 ssh 都无法使用。

## Fedora

Fedora 将同一个无关工具 (R)?ex 打包为 `Rex`。这两个软件包都会占用 `/usr/bin/rex`，因此在安装 Rex 之前请先运行 `sudo dnf remove Rex` 将其移除。

## Amazon Linux 2

Amazon Linux 2 已于 2026-06-30 停止支持，其 rpm 和 systemd 版本过旧，无法使用 Rex 软件包。因此，安装脚本会在该系统上像 `--tarball` 一样仅将 `rex` 二进制文件安装到 `/usr/local/bin`，并打印相应提示。**Fedora** 标签页不适用于 Amazon Linux 2，请使用安装脚本。Amazon Linux 2023 则与 Fedora 一样使用 Rex 仓库。

该环境没有系统服务，也没有登录服务端。要为当前账户启动一个[个人服务端](/linux/server-modes#personal-server)，请运行：

```sh
rex server start
```

要更新 Rex，请再次运行安装脚本。已经在运行的服务端会继续使用旧版本，直到它停止。

如果之前运行安装脚本时留下了 `/etc/yum.repos.d/rex.repo`，脚本会自动将其删除。它的 OpenSSH 7.4 版本过旧，无法支持 [SSH 回退机制](#the-ssh-fallback)，因此 `rex terminfo setup` 只会安装 terminfo 条目。

## Arch Linux

在 Arch 上，安装软件包也会同时升级系统，因为 pacman 不支持部分升级。因此 **Arch Linux** 标签页和安装脚本都会运行 `pacman -Syu`。安装脚本还会传递 `--needed`，所以在 Rex 已是最新时再次运行不会重新安装 Rex，也不会重启它的服务。

在 `/etc/os-release` 中设置了 `ID_LIKE=arch` 的衍生发行版（例如 Manjaro、EndeavourOS、CachyOS 和 Garuda）使用相同的安装方式。SteamOS 不支持，因为其根文件系统是只读的。Omarchy 需要做一个小调整，详见 [Omarchy](#omarchy)。

仓库在同一时间只列出每个通道的最新版本，但旧版本软件包仍保留在对应通道的目录中。如需回退到某个旧版本，可将其 URL 传给 `pacman -U`：

```sh
sudo pacman -U https://pkgs.superlogical.com/rex/arch/stable/x86_64/rex-VERSION-1-x86_64.pkg.tar.zst
```

如果你之前从 AUR 安装了 `rex-bin`，请先运行 `sudo pacman -R rex-bin` 将其移除。它与 `rex` 存在冲突，安装脚本会在此之前停下等待。与 `rex` 不同，移除 `rex-bin` 不会停止或禁用 Rex 的 systemd 单元，因此请先停止并禁用你启用过的所有单元：

```sh
sudo systemctl disable --now rex.service rex.socket \
  rex-login-server.service rex-login-server.socket
```

### Omarchy

Omarchy 只允许通过 `omarchy update` 升级系统，并会以一条 "Woah partner" 提示取消 `pacman -Syu`。安装脚本已经处理了这一情况：在 Omarchy 上，它会安装 Rex 而不升级其他软件包，此后 `omarchy update` 会持续保持 Rex 为最新。

如需手动安装，请执行 **Arch Linux** 标签页中除最后一行 `sudo pacman -Syu rex` 以外的所有命令，然后运行：

```sh
omarchy update
sudo pacman -S --needed rex
```

`omarchy refresh pacman` 和 `omarchy channel set` 会替换 `/etc/pacman.conf`，从而移除 Rex 仓库。Rex 仍会保持已安装状态，但会停止接收更新，直到你再次运行安装脚本。

## Alpine

Alpine 默认没有 `sudo`，因此请以 root 身份运行这些页面中的命令。Alpine 使用 OpenRC 而非 systemd。凡是文档中给出 `systemctl` 命令的地方，请改用对应的 OpenRC 形式：

| systemd 命令 | Alpine 上的对应命令 |
| --- | --- |
| `sudo systemctl enable --now rex.service` | `rc-update add rex`，然后 `rc-service rex start` |
| `sudo systemctl enable --now rex-login-server.service` | `rc-update add rex-login-server`，然后 `rc-service rex-login-server start` |
| `sudo systemctl reload rex-login-server.service` | `rc-service rex-login-server reload` |
| `sudo systemctl disable --now rex.service` | `rc-service rex stop`，然后 `rc-update del rex` |
| `sudo systemctl edit rex.service` | 在 `/etc/conf.d/rex` 中设置 `command_args` |
| `journalctl -u rex.service -f` | `tail -f /var/log/rex/server.log` |
| `journalctl -u rex-login-server.service` | `cat /var/log/rex-login-server.log` |
| `sudo usermod --append --groups rex alice` | `addgroup alice rex` |

OpenRC 不支持 socket 激活，因此 `rex.socket` 和 `rex-login-server.socket` 在 Alpine 上没有对应形式。请直接使用服务。

`/etc/conf.d/rex` 是 OpenRC 在执行服务脚本之前读取的 shell 脚本，因此在其中设置的 `command_args` 会替换服务端的命令行参数。[共享服务端](/linux/shared-server)和[远程访问](/linux/remote-access)说明了应在其中填写什么内容。

这些服务依赖 OpenRC。完整的 Alpine 安装通常自带 OpenRC，但容器镜像往往没有。如需安装，请运行 `apk add openrc`。

在 musl 上，`who` 和 `last` 不会列出 Rex 会话，因为 musl 不维护 utmp 或 wtmp。`lastlog` 则会正常记录登录信息。

## Nix 与 NixOS {#nix-and-nixos}

Rex 为每个通道都提供了 flake，地址为 `https://pkgs.superlogical.com/rex/nix/<channel>.tar.gz`。它直接打包官方发布的二进制文件，而不是从源码构建 Rex，支持 x86-64 和 ARM64 Linux。**Nix** 标签页会将其安装到你的 profile 中。较旧版本的 Nix 中，`nix profile add` 的旧名称是 `nix profile install`。

如需在不安装的情况下试用 Rex：

```sh
nix run https://pkgs.superlogical.com/rex/nix/stable.tar.gz -- --help
```

通道 URL 始终提供该通道的最新版本，但 `flake.lock` 会记录具体版本号，因此在新版本发布后原有锁定依然有效。要更新到最新版本，请运行 `nix flake update rex`。

### NixOS 模块 {#the-nixos-module}

在 NixOS 上，将该 flake 添加为 input 并导入 `rex.nixosModules.default`。该模块会以与发行版软件包相同的两种模式之一将 Rex 作为 systemd 服务运行：

- `services.rex.enable` 以 `rex` 账户在 `/run/rex/server.sock` 上运行单个共享服务端。`rex` 组的成员可以连接。
- `services.rex.loginServer.enable` 运行一个 root 进程，负责识别每个调用方、将其映射到本地账户，并以该账户身份为每个账户运行一个服务端。它监听 `/run/rex/login-server.sock`。

这两种模式不能同时开启。无论选择哪种模式，模块都会为所有用户安装 `rex`，将 Rex 的终端类型放在服务能够找到的位置，并将 SSH 回退配置添加到 `/etc/ssh/ssh_config`。

`services.rex.socketActivation` 和 `services.rex.loginServer.socketActivation` 分别通过 `rex.socket` 或 `rex-login-server.socket`，在客户端首次连接时启动服务端，而不是开机即启动。两者都需要启用各自模式的 `enable`，并且 `services.rex.socketActivation` 还需要使用 Unix `socketPath`。模块会确保 socket 单元与服务端命令行保持一致。当启用 `tailscaleServe.enable` 时，socket 单元还会托管 Serve socket，因此通过 Tailscale Serve 的请求也会触发启动服务端。

与发行版软件包提供的服务不同，该模块的服务强依赖各自的 socket，因此仅停止 `rex.socket` 也会一并停止服务端。开启或关闭上述任一选项后，下一次执行 `nixos-rebuild switch` 会重启正在运行的服务端，从而终止共享服务端上的所有会话。

一个仅供单人使用的共享服务端配置示例：

```nix
{
  inputs.rex.url = "https://pkgs.superlogical.com/rex/nix/stable.tar.gz";

  outputs = { nixpkgs, rex, ... }: {
    nixosConfigurations.myhost = nixpkgs.lib.nixosSystem {
      system = "x86_64-linux";
      modules = [
        rex.nixosModules.default
        {
          services.rex.enable = true;
          users.users.alice = {
            isNormalUser = true;
            extraGroups = [ "rex" ];
          };
        }
      ];
    };
  };
}
```

一个允许 Alice 通过 Tailscale Serve 使用自己账户的登录服务端配置。模块会将账户写入 `/etc/rex/accounts.jsonc`，但不会创建这些系统账户：

```nix
{
  services.tailscale.enable = true;
  users.users.alice.isNormalUser = true;

  services.rex.loginServer = {
    enable = true;
    accounts.alice.principals = [ "tailscale:alice@example.com" ];
    tailscaleServe.enable = true;
  };
}
```

该主机必须已登录 Tailscale，且对应 tailnet 已启用 HTTPS。修改账户配置后会重新加载登录服务端，而不会中断现有会话；不再被允许访问的账户连接会被关闭。

### home-manager 模块 {#the-home-manager-module}

home-manager 模块为你的个人账户配置 Rex。它不仅适用于 NixOS，也适用于任何安装了 Nix 和 systemd 的 Linux 发行版（例如 Fedora 或 Amazon Linux 2023）。将该 flake 添加为 input 并导入 `rex.homeManagerModules.default`；它同时以 `rex.homeModules.default` 导出，以兼容部分配置约定。

一个在会话之间保持运行的个人服务端配置示例：

```nix
{
  inputs.rex.url = "https://pkgs.superlogical.com/rex/nix/stable.tar.gz";

  outputs = { home-manager, nixpkgs, rex, ... }: {
    homeConfigurations.alice = home-manager.lib.homeManagerConfiguration {
      pkgs = nixpkgs.legacyPackages.x86_64-linux;
      modules = [
        rex.homeManagerModules.default
        {
          home.username = "alice";
          home.homeDirectory = "/home/alice";
          home.stateVersion = "26.05";

          programs.rex.enable = true;
          services.rex.enable = true;

          # home-manager writes ~/.ssh/config only when this is on, and
          # programs.rex adds the SSH fallback to it.
          programs.ssh.enable = true;
        }
      ];
    };
  };
}
```

该模块包含两部分：

| 选项 | 作用 |
| --- | --- |
| `programs.rex.enable` | 安装 `rex`，将 `xterm-rex` terminfo 条目写入 `~/.terminfo`，并向 `~/.ssh/config` 添加 SSH 回退配置。`programs.rex.config` 用于写入 `~/.config/rex/init.lua`。 |
| `services.rex.enable` | 以你的账户身份在名为 `rex` 的 systemd 用户服务中运行[个人服务端](/linux/server-modes#personal-server)。同时会自动启用 `programs.rex`。 |

SSH 回退配置需要开启 `programs.ssh.enable = true`。如果未开启，模块会打印警告，你可以改为手动运行一次 `rex terminfo setup`。在已启用该模块的情况下运行 `rex terminfo setup` 也是安全的：它会检测到 home-manager 已经包含的保护规则，不会修改你的 ssh 配置，并且 `rex terminfo status` 会报告该规则已生效。

与 `rex terminfo setup` 不同，该模块不会检查你的 OpenSSH 版本。在低于 7.8 的 ssh 上，请设置 `programs.rex.sshGuard = false`，因为 [SSH 回退机制](#the-ssh-fallback)会导致该版本上的所有 ssh 命令失败。

该服务与所有 `rex` 命令使用同一个 socket，因此 `rex ls`、`rex server status` 和 `rex server stop` 都会连接到它。如果服务异常退出，systemd 会自动重启它；但在执行 `rex server stop` 后不会重启。要重新启动它，请运行 `systemctl --user start rex`。该命令会在服务端开始接受连接后返回，因此紧随其后执行的 `rex` 命令可以立即工作。其日志可通过 `journalctl --user -u rex` 查看。

默认情况下，该服务在你登录时启动，并在退出登录时停止（这会终止所有会话）。每次执行 `home-manager switch` 时都会对此发出警告。要使其开机自启并在退出登录后保持运行，请执行一次以下命令：

```sh
loginctl enable-linger
```

对于远程访问，`services.rex.tailscale.enable` 会启用[内置 Tailscale](/linux/remote-access#built-in-tailscale)。`authKeyFile` 需要 systemd 250 或更高版本（Fedora 36、Amazon Linux 2023）。其他选项（如 `extraListen`、`blockDirs` 和 `maxSessions`）在随 flake 提供的 `home-manager-module.nix` 中有详细说明。

在 macOS 上，请仅启用 `programs.rex`。由于 macOS 上由 Rex 应用负责运行服务端，启用 `services.rex` 会导致构建报错退出。

[共享服务端](/linux/shared-server)和[登录服务端](/linux/login-server)需要 root 权限，因此无法通过 home-manager 运行。请改用 NixOS 模块或发行版软件包。
