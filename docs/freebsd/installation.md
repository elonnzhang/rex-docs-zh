---
title: "在 FreeBSD 上安装"
canonical_url: https://www.superlogical.com/rex/docs/freebsd/installation
---

# 在 FreeBSD 上安装

Rex 可以在 FreeBSD 上作为服务端运行，以便客户端将其作为远程主机访问。

从[服务端模式](/linux/server-modes)开始的其他服务端文档同样适用于 FreeBSD。凡是其中提到 Linux 命令或路径的地方，请改用[命令与路径](#commands-and-paths)中列出的对应项。

## 快速开始 {#quickstart}

本节介绍快速上手的推荐配置。该配置通过 SSH 从客户端连接到你自己的个人服务端，无需其他额外设置。建议你继续阅读后续章节以及[远程访问](/linux/remote-access#ssh)，以了解详细原理和其他访问方式。

1. 在 FreeBSD 机器上按照[安装](#install)中的步骤安装 Rex。

2. 确认你可以从客户端使用 SSH 密钥登录，并且 SSH 能够在该主机上访问 `rex`：

   ```sh
   ssh alice@build.example.com rex version
   ```

3. 从客户端连接：

   ```sh
   rex -S ssh://alice@build.example.com ls
   ```

   在 Rex for Mac 中，选择 **Add Remote Host…** 并输入 `ssh://alice@build.example.com`。

首次连接会启动你的个人服务端，并在你退出登录后继续保持运行，直到你手动停止它或机器重启。如果多人需要在同一台机器上使用 Rex，请参阅[服务端模式](/linux/server-modes)。

## 系统要求 {#system-requirements}

| 要求 | 支持范围 |
| --- | --- |
| 发行版本 | FreeBSD 14.0 或更高版本 |
| 架构 | 支持 SSE4.2 的 x86-64、ARM64 |
| 依赖项 | 无。Rex 仅依赖基础系统。 |
| 系统服务 | 用于共享服务端和登录服务端的 rc.d。`rex` 命令本身不依赖它们。 |
| 软件包 | 来自 Rex 仓库的 `.pkg` |

同一个软件包支持 FreeBSD 14 及所有后续版本。

## 安装 {#install}

::: code-group

```sh [Script]
fetch -o - https://pkgs.superlogical.com/rex/install.sh | sh
```

```sh [pkg]
umask 022
fetch -o /tmp/rex.rsa.pub https://pkgs.superlogical.com/rex/keys/hello@superlogical.com-33cd23a8.rsa.pub
mkdir -p /usr/local/etc/pkg/fingerprints/rex/trusted /usr/local/etc/pkg/fingerprints/rex/revoked
printf 'function: "sha256"\nfingerprint: "%s"\n' "$(sha256 -q /tmp/rex.rsa.pub)" > /usr/local/etc/pkg/fingerprints/rex/trusted/hello@superlogical.com-33cd23a8
mkdir -p /usr/local/etc/pkg/repos
printf 'rex: {\n  url: "https://pkgs.superlogical.com/rex/freebsd/stable/${ARCH}",\n  signature_type: "fingerprints",\n  fingerprints: "/usr/local/etc/pkg/fingerprints/rex",\n  enabled: yes\n}\n' > /usr/local/etc/pkg/repos/rex.conf
pkg update -r rex && pkg install -r rex rex
```

:::

<strong>安装脚本（<code>install.sh</code>）</strong>会将 Rex 仓库添加到 pkg 并安装 `rex` 软件包，之后 `pkg upgrade` 即可随其他软件包一并更新 Rex。它支持与 [Linux](/linux/installation#install) 相同的选项，例如 `--channel`、`--tarball` 和 `--dry-run`，请将其放在 `sh -s --` 之后传递。

FreeBSD 默认没有 `sudo`，因此请以 root 身份运行 **pkg** 标签页中的命令。第一条命令 `umask 022` 会确保无论 root 当前的 umask 是多少，新创建的文件都对所有用户可读。安装脚本同样需要 root 权限（或者使用已安装的 `sudo`）。

FreeBSD 默认也没有 `curl`，因此上述命令使用 FreeBSD 自带的 `fetch` 进行下载。

如果某个通道尚未提供 FreeBSD 软件包，脚本会像 `--tarball` 一样仅将 `rex` 二进制文件安装到 `/usr/local/bin`，不安装任何服务。等该通道有了软件包后，再次运行脚本即可切换为软件包安装。

pkg 通过 `/usr/local/etc/pkg/fingerprints/rex` 中的签名密钥指纹来信任 Rex 仓库。`rex` 软件包会在该目录中为每个 Rex 密钥安装对应的指纹文件，以便通过常规升级分发新密钥、完成密钥轮换。

FreeBSD 官方仓库中存在一个同名的无关软件包 `rex`，且版本号更高，因此 `pkg version` 会显示 Rex 已过时。请忽略该提示，并按[升级](/linux/upgrading#upgrading-the-package)所示使用 `pkg upgrade -r rex rex` 进行升级。

## 发布通道 {#channels}

FreeBSD 拥有与 Linux 相同的三个[发布通道](/linux/installation#channels)。如需切换，请修改 `/usr/local/etc/pkg/repos/rex.conf` 中 `url` 行的通道名称，然后更新仓库目录：

```sh
pkg update -r rex
```

从 snapshot 切换到 preview 或 stable 会升级 Rex；切回 snapshot 则属于降级，需要显式确认。详见[在 FreeBSD 上升级](/linux/upgrading#freebsd)。

## 软件包内容 {#package-contents}

`rex` 软件包会安装以下内容：

| 路径 | 说明 |
| --- | --- |
| `/usr/local/bin/rex` | 服务端与 CLI 合二为一的可执行文件 |
| `/usr/local/etc/rc.d/rex` | 以 `rex` 账户运行的单个共享服务端。默认未启用。 |
| `/usr/local/etc/rc.d/rex-login-server` | 登录后按账户启动一个服务端。默认未启用。 |
| `rex` 账户与组 | 锁定的系统账户，UID 为 729（或下一个空闲 ID），主目录位于 `/var/db/rex` |
| `/usr/local/etc/rex/accounts.jsonc` | 登录服务端的账户配置。默认为空，不放行任何用户。 |
| `/usr/local/etc/pam.d/rex-login-server` | 登录服务端的 PAM 策略 |
| `xterm-rex` terminfo | Rex 的终端类型定义，位于 `/usr/local/share/terminfo` |
| `/usr/local/etc/pkg/fingerprints/rex` | 在 `trusted` 目录中为每个签名密钥存放的指纹文件，以密钥命名 |

与 Linux 软件包不同，它不包含 SSH 回退配置，因为 FreeBSD 的 `/etc/ssh/ssh_config` 默认不会读取其他配置文件。详见 [Terminfo 与 SSH](#terminfo-and-ssh)。

移除软件包时也会一并移除指纹文件，从而关闭 Rex 仓库。再次运行安装脚本即可重新启用。

升级会保留你对账户文件的修改，但会替换 PAM 策略。详见[在 FreeBSD 上升级](/linux/upgrading#freebsd)。如需再次查看软件包的安装说明，请运行 `pkg info -D rex`。

## 命令与路径 {#commands-and-paths}

其他服务端文档中给出的是 systemd 命令。在 FreeBSD 上，请改用以下对应命令：

| systemd 命令 | FreeBSD 上的对应命令 |
| --- | --- |
| `sudo systemctl enable --now rex.service` | `sysrc rex_enable=YES`，然后 `service rex start` |
| `sudo systemctl enable --now rex-login-server.service` | `sysrc rex_login_server_enable=YES`，然后 `service rex-login-server start` |
| `sudo systemctl reload rex-login-server.service` | `service rex-login-server reload` |
| `sudo systemctl restart rex.service` | `service rex restart` |
| `sudo systemctl disable --now rex.service` | `service rex stop`，然后 `sysrc rex_enable=NO` |
| `sudo systemctl edit rex.service` | 使用 `sysrc` 设置 `rex_flags`。详见[设置](#settings)。 |
| `journalctl -u rex.service` | `grep ' rex\[' /var/log/messages` |
| `journalctl -u rex-login-server.service` | `grep ' rex-login-server\[' /var/log/messages` |
| `sudo usermod --append --groups rex alice` | `pw groupmod rex -m alice` |
| `sudo usermod --shell /bin/bash rex` | `pw usermod rex -s /bin/sh` |

FreeBSD 不支持 socket 激活，因此 `rex.socket` 和 `rex-login-server.socket` 在 FreeBSD 上没有对应形式。请直接使用服务。

文件存放位置也有所不同：

| Linux 路径 | FreeBSD 路径 |
| --- | --- |
| `/usr/bin/rex` | `/usr/local/bin/rex` |
| `/run/rex` | `/var/run/rex` |
| `/var/lib/rex` | `/var/db/rex` |
| `/etc/rex/accounts.jsonc` | `/usr/local/etc/rex/accounts.jsonc` |
| `/etc/pam.d/rex-login-server` | `/usr/local/etc/pam.d/rex-login-server` |
| `/etc/nologin` | `/var/run/nologin` |
| `/run/user/<uid>/rex` | `~/.local/state/rex/run` |

两个服务都会将日志写入 syslog，默认输出到 `/var/log/messages`。登录服务端为各账户启动的服务端则将日志写入 `/var/run/rex/accounts/<account>/server.log`。

如果服务端因任何原因退出，其服务会在 5 秒后自动重启它。只有 `service rex stop` 才会将其彻底停止。`service rex start` 在服务端进程创建完成后就会立即返回，此时距离它开始接受连接可能还需要片刻。

## 设置 {#settings}

这些服务从 `/etc/rc.conf` 读取设置。请使用 `sysrc` 修改，然后重启服务使其生效。升级会替换 rc.d 脚本，但绝不会修改 `/etc/rc.conf`。以下示例提高了共享服务端的会话上限：

```sh
sysrc rex_flags="--max-sessions 128"
service rex restart
```

| 设置项 | 默认值 | 作用 |
| --- | --- | --- |
| `rex_flags` | 无 | 传递给 `rex server run` 的额外选项 |
| `rex_umask` | `0007` | 服务端及其启动的所有程序的文件权限掩码 |
| `rex_user` | `rex` | 服务端运行所用的账户 |
| `rex_group` | `rex` | 允许使用该 socket 的用户组 |
| `rex_runtime_dir` | `/var/run/rex` | 存放 socket 的目录 |
| `rex_state_dir` | `/var/db/rex` | 服务端的数据目录 |
| `rex_login_server_flags` | 无 | 传递给 `rex login-server` 的额外选项 |
| `rex_login_server_accounts` | `/usr/local/etc/rex/accounts.jsonc` | 账户配置文件路径 |
| `rex_login_server_runtime_dir` | `/var/run/rex` | 登录服务端的 socket 以及各账户服务端目录所在位置 |

`rex_flags` 和 `rex_login_server_flags` 会在服务原有的命令行上追加选项。而 systemd drop-in 则是替换整条命令行，因此当其他文档中展示完整的 `ExecStart` 行时，只需将其新增的选项填入上述 flags 即可。每个 rc.d 脚本顶部的注释都对所有设置项进行了说明。

共享服务端也可以改用其他账户（而非 `rex`）运行。以下示例将其改为以 `alice` 运行：

```sh
sysrc rex_user=alice rex_group=alice
service rex restart
```

修改前由服务端写入的文件仍属于旧账户。下次启动时，服务会将这些文件的归属转移给新账户，并为每个更改的目录打印一行提示：

```
Giving the files in /var/run/rex to alice:alice.
Giving the files in /var/db/rex to alice:alice.
```

服务端会保留已保存的会话，且其中的程序现在将以 `alice` 身份运行。切回 `rex` 的操作方式相同。

## Terminfo 与 SSH {#terminfo-and-ssh}

Rex 终端中的程序会看到 `TERM=xterm-rex`，软件包会为所有账户安装该终端类型。ssh 会将 `TERM` 传递给其他主机，但其他主机通常不认识它。要让 ssh 为所有账户向这些主机发送 `xterm-256color`，请以 root 身份运行：

```sh
rex terminfo setup --system
```

FreeBSD 的 `/etc/ssh/ssh_config` 默认不读取其他文件，因此该命令还会向其中添加一行带标记的 `Include` 指令。执行 `rex terminfo remove --system` 可将该行移除。如果只想为当前账户配置，请运行 `rex terminfo setup`。
