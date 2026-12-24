---
title: "升级"
canonical_url: https://www.superlogical.com/rex/docs/linux/upgrading
---

# 升级

你可以使用最初安装 Rex 时的标准包管理器进行升级。如果你是使用 `install.sh` 脚本安装的，再次运行该脚本同样安全；它只是检测并调用你的包管理器。

在 Linux 上，`install.sh` 和标准包管理器会自动重启正在运行的服务端。在 FreeBSD 和 Windows 上，没有任何服务会自动重启；你必须手动重启服务端以切换至最新版本。详见 [FreeBSD](#freebsd) 和 [Windows](#windows)。

**升级会终止共享服务端上正在运行的所有程序。** 其会话会被恢复。登录服务端和个人服务端中的会话会继续保持运行。详见[哪些服务会重启](#what-restarts)。

## 升级软件包 {#upgrading-the-package}

| 安装方式         | 升级命令 |
| ---------------- | -------- |
| Debian、Ubuntu   | `sudo apt-get update && sudo apt-get install --only-upgrade rex` |
| Fedora、RHEL     | `sudo dnf upgrade --refresh rex` |
| openSUSE         | `sudo zypper update rex` |
| Arch Linux       | `sudo pacman -Syu` |
| Omarchy          | `omarchy update` |
| Alpine           | `apk update && apk add -u rex` |
| FreeBSD          | `pkg upgrade -r rex rex` |
| Nix profile      | `nix profile upgrade --regex '.*superlogical.*'` |
| 安装脚本         | 重新运行安装时使用的同一条命令。 |
| `--tarball`      | 携带 `--tarball` 参数重新运行安装脚本。 |
| `--user`         | 携带 `--user` 参数重新运行安装脚本。 |
| Amazon Linux 2   | 重新运行安装脚本。 |
| Windows          | 详见 [Windows](#windows)。 |

重新运行安装脚本时，请传入与安装时相同的 `--channel` 参数。否则脚本会将软件源切换到默认通道。

## 哪些服务会重启 {#what-restarts}

软件包只会重启当前正在运行的 Rex 服务，已停止的服务会保持停止状态。在没有运行 init 系统的容器中，软件包不会重启任何服务；FreeBSD 软件包同样如此。详见 [FreeBSD](#freebsd)。

软件包绝不会重启 `rex.socket` 或 `rex-login-server.socket`。由 socket 启动的服务端会像其他服务一样重启；尚未启动的服务端则会在第一个客户端连接时直接以新版本启动。如果新版本修改了 socket 单元文件，更改会在你停止 socket 及其对应的服务并重新启动 socket 后生效，或者在下次重启系统时生效。

| 服务端     | 升级时   | 会话     | 何时运行新版本 |
| ---------- | -------- | -------- | -------------- |
| 共享服务端 | 重启     | 已恢复   | 立即 |
| 登录服务端 | 重启     | 保持运行 | 立即 |
| 账户服务端 | 保持运行 | 保持运行 | 其会话结束时 |
| 个人服务端 | 保持运行 | 保持运行 | 其停止时 |

**重启共享服务端会终止其会话中的所有程序。** 这些会话会被[恢复](/features/session-restore)，每个窗格都会启动一个新的 Shell，只有支持恢复的程序才能回到原状态。请在无人运行任务时进行升级，或者先[锁定版本暂缓升级](#holding-an-upgrade)。

登录服务端为每个账户启动的服务端会继续运行启动时的旧版本。每个账户服务端会在最后一个会话结束且最后一个客户端断开约 10 秒后自动停止，下次连接时会以新版本重新启动。在运行 systemd-logind 的机器上，用户也可以以自己的身份在本机运行 `rex server stop` 来提前切换，但这会终止其会话。

由任意 `rex` 命令自动启动的个人服务端会在空闲时自行停止，因此会自动切换至新版本。而通过 `rex server start` 启动的个人服务端则会继续运行旧版本，直到你手动停止并重新启动它：

```sh
rex server stop
rex server start
```

## 查看版本 {#checking-the-version}

`rex version` 显示当前已安装的版本，`rex server status` 显示正在运行的服务端版本：

```sh
rex version
rex server status
```

如果 `rex version` 的第一行与 `rex server status` 中的 `version:` 行不一致，说明该服务端仍在运行旧版本。如果通过登录服务端连接，`rex server status` 显示的是你账户服务端的版本。

## 锁定版本暂缓升级 {#holding-an-upgrade}

如需在准备好之前让 Rex 保持在当前版本：

| 包管理器 | 锁定 | 解除 |
| -------- | ---- | ---- |
| apt      | `sudo apt-mark hold rex` | `sudo apt-mark unhold rex` |
| dnf      | `sudo dnf versionlock add rex` | `sudo dnf versionlock delete rex` |
| zypper   | `sudo zypper addlock rex` | `sudo zypper removelock rex` |
| pacman   | 在 `/etc/pacman.conf` 的 `[options]` 下添加 `IgnorePkg = rex` | 移除该行 |
| apk      | `apk add rex=VERSION` | `apk add -u rex` |
| pkg      | `pkg lock rex` | `pkg unlock rex` |

在 RHEL 及其衍生发行版上，`versionlock` 是一个插件，需通过 `sudo dnf install 'dnf-command(versionlock)'` 安装。Fedora 已内置该插件。

在 Alpine 上，`VERSION` 为完整版本号，例如 `0.1.0-r0`。`apk info -e -v rex` 可查看当前已安装的版本。

在 FreeBSD 上，用于签名 Rex 软件源的密钥随 `rex` 软件包一同分发，因此 `pkg lock rex` 也会一并锁定密钥。如果在锁定期间 Rex 更换了签名密钥，pkg 将不再信任该软件源，详情请参阅[签名密钥](#signing-keys)。

## 保留自定义修改 {#keeping-your-changes}

升级会保留你对以下文件的修改：

- 账户文件 `/etc/rex/accounts.jsonc`
- PAM 策略 `/etc/pam.d/rex-login-server`
- `rex.service`、`rex-login-server.service` 及其 socket 单元的 drop-in 配置
- Alpine 上的 `/etc/conf.d/rex` 和 `/etc/conf.d/rex-login-server`
- FreeBSD 上的 `/etc/rc.conf`

升级会替换服务单元文件本身，包括 `rex.service`、`rex-login-server.service`、`rex.socket`、`rex-login-server.socket`、`/etc/init.d` 中的脚本以及 FreeBSD 上 `/usr/local/etc/rc.d` 中的脚本。在 FreeBSD 上，升级也会替换 PAM 策略，详见 [FreeBSD](#freebsd)。请改为通过 drop-in 配置或 `/etc/conf.d` 进行自定义修改，具体方法请参阅[自定义服务](/linux/shared-server#customizing-the-service)。

如果你修改了某个配置文件，而新版本的 Rex 也修改了它，系统会保留你的版本，并将新文件保存在旁边：

| 包管理器    | 新文件后缀   | 说明 |
| ----------- | ------------ | ---- |
| apt         | `.dpkg-dist` | apt 会先询问。安装脚本不会询问。 |
| dnf、zypper | `.rpmnew`    | |
| apk         | `.apk-new`   | |
| pkg         | `.sample`    | 仅限账户文件。pkg 每次升级都会更新 `.sample`。 |

请对比两个文件，并将所需的更改合并过来。SSH 回退配置 `/etc/ssh/ssh_config.d/50-rex.conf` 在 dnf 和 zypper 上是个例外：升级会直接替换该文件，并将你的版本保存为 `.rpmsave`。

## 签名密钥 {#signing-keys}

Rex 软件包内置了用于签名 Rex 软件源的公钥，以便通过日常软件包更新获取新密钥。这使得 Superlogical 可以在正式使用新密钥签名发布之前提前很久分发它，从而以最小的影响完成常规密钥轮换。

**如果你不定期升级 Rex，可能会错过新的签名密钥。** 一旦发生这种情况，包管理器将不再信任我们的软件源：apt 会报 `NO_PUBKEY`，pacman 会提示密钥未知，apk 会报 `UNTRUSTED signature`，pkg 会报 `No trusted public keys found`。要解决此问题，请使用安装时的同一 `--channel` 重新运行安装脚本。它会保存当前密钥，然后升级 Rex。

在 RHEL 及其衍生发行版以及 openSUSE 上，无人值守更新无法自动接受新密钥。dnf-automatic 会因 `GPG check FAILED` 失败，`zypper -n` 会拒绝该软件源。请导入密钥以解决此问题：

```sh
sudo rpm --import https://pkgs.superlogical.com/rex/keys/rex.asc
```

在 Fedora 上，Rex 切换密钥后的第一次 dnf 命令会失败一次，提示 `Public key import failed`。重新运行一次即可。那里的 `dnf automatic` 会静默跳过 Rex 软件源而不报错，导致 Rex 停止升级，且 `rpm --import` 在此无效。请改为连续运行两次以下命令：

```sh
sudo dnf upgrade -y --refresh
```

请每次重新下载安装脚本后运行，而不要保留本地副本。

## 客户端与服务端版本 {#client-and-server-versions}

Rex for Mac 与服务端无需保持相同版本，任意一方都可以更新。较新的客户端无法使用旧版服务端尚不支持的功能。当需要新版本时，它会明确提示：

```
this server is too old for rex client ls; it needs Rex 0.1.0 or later
```

如果两者的版本差距过大导致完全无法协同工作，服务端会拒绝连接，提示信息末尾会显示 `update the server` 或 `update the client`。

## 切换通道与降级 {#switching-channels-and-downgrading}

从 snapshot [切换通道](/linux/installation#channels)到 preview 或 stable 会像平常一样升级 Rex。但切换回 snapshot 属于降级，因为 snapshot 版本号排在所有正式发布版本之前。降级不会自动发生，因此需要明确指定目标版本：

| 包管理器 | 列出可用版本 | 降级命令 |
| -------- | ------------ | -------- |
| apt      | `apt-cache madison rex` | `sudo apt-get install --allow-downgrades rex=VERSION` |
| dnf      | `dnf list --showduplicates rex` | `sudo dnf downgrade rex-VERSION` |
| zypper   | `zypper search -s -x rex` | `sudo zypper install --oldpackage rex-VERSION` |
| pacman   | 仅提供一个版本。详见 [Arch Linux](/linux/installation#arch-linux)。 | `sudo pacman -U URL` |
| apk      | `apk search -a -x rex` | `apk add rex=VERSION` |
| pkg      | 仅提供一个版本。详见 [FreeBSD](#freebsd)。 | 详见 [FreeBSD](#freebsd)。 |

降级会以与升级相同的方式重启服务。你的数据在降级过程中是安全的。如果某个版本的 Rex 遇到由更新格式写入的数据，它会拒绝使用而不是覆盖数据。

## 更改 Rex 的安装方式 {#changing-how-rex-is-installed}

一台机器上请只保留一份 Rex。`--tarball` 安装到 `/usr/local/bin` 的二进制文件在常规 `PATH` 中排在软件包安装的 `/usr/bin/rex` 之前，因此如果同时安装了两者，无论你升级哪一份，`rex` 命令及其启动的个人服务端都会运行 tarball 版本。查看 `PATH` 上的所有 `rex`：

```sh
which -a rex
```

如需从 `--tarball` 迁移至软件包，请先安装软件包，然后删除 tarball 二进制文件：

```sh
sudo rm /usr/local/bin/rex
```

如需从软件包迁移至 `--tarball` 或 Nix，请先卸载软件包：

| 包管理器 | 卸载命令 |
| -------- | -------- |
| apt      | `sudo apt-get remove rex` |
| dnf      | `sudo dnf remove rex` |
| zypper   | `sudo zypper remove rex` |
| pacman   | `sudo pacman -R rex` |
| apk      | `apk del rex` |
| pkg      | `pkg delete rex` |

卸载软件包会停止并禁用其服务和 socket，从而终止共享服务端上的所有会话。来自 AUR 的 `rex-bin` 不会自动执行此操作，因此请先自行停止并禁用它们。详见 [Arch Linux](/linux/installation#arch-linux)。

卸载软件包会保留 `/var/lib/rex` 和 `rex` 账户，因此重新安装软件包时会沿用共享服务端的数据。在 FreeBSD 上，它会保留 `/var/db/rex` 以及 `/etc/rc.conf` 中的设置。

如果安装脚本安装了密钥包（`rex-archive-keyring`、`rex-keyring` 或 `rex-keys`），卸载 `rex` 会保留该密钥包，以便包管理器仍能校验 Rex 软件源。如果该密钥包仅作为 `rex` 的依赖项安装，`apk del rex` 会一并卸载它，之后的 `apt autoremove` 也会将其移除。如需保留，请在卸载 `rex` 之前运行 `sudo apt-mark manual rex-archive-keyring` 或 `apk add rex-keys`。

在 FreeBSD 上，密钥包含在 `rex` 软件包自身中，因此卸载它会通过 `/usr/local/etc/pkg/repos/rex.conf` 中的 `enabled: no` 关闭 Rex 软件源。重新运行安装脚本即可重新启用。

安装脚本与其他安装标签页中的命令配置的是同一个软件源，因此可以在它们之间自由切换。在 Alpine 上，脚本会将软件源写入 `/etc/apk/repositories.d/rex.list`，而 **Alpine** 标签页会将其添加到 `/etc/apk/repositories`。请只保留其中一处。

## NixOS

更新 flake 中的 Rex 输入，然后切换配置：

```sh
nix flake update rex
sudo nixos-rebuild switch --flake .
```

当 Rex 版本变化时，`nixos-rebuild switch` 会像软件包升级一样重启 Rex 服务：共享服务端中的程序会被终止，账户服务端则会继续运行旧版本直到其会话结束。

`flake.lock` 会将 Rex 锁定在当前版本直到你主动更新它，因此无需其他操作即可暂缓升级。

## FreeBSD

pkg 无法自动重启服务，因此升级后，原本在运行的服务仍会保持旧版本。pkg 会在输出末尾列出需要重启的服务，安装脚本也会如此。请在准备好时逐个重启：

```sh
service rex restart
service rex-login-server restart
```

**重启 `rex` 会终止共享服务端上的所有程序**，这与 Linux 相同，其会话会被恢复。重启 `rex-login-server` 会保留各账户的服务端及其会话，它们将继续运行旧版本直到其会话结束。

升级会保留你对账户文件的修改，但会替换 `/usr/local/etc/pam.d` 中的 PAM 策略。如需修改策略，请改为编辑 `/etc/pam.d` 中的副本，详见[登录服务端](/linux/login-server#freebsd)。

pkg 不会通过普通的 `pkg install` 执行降级，请使用 `-f` 强制执行：

```sh
pkg install -f -r rex rex
```

软件源每次仅列出 Rex 的一个版本，即该通道上的最新版本。旧版软件包仍保留在通道目录中，因此如需回退到某个旧版本，请将其 URL 传给 `pkg add`，然后[锁定版本](#holding-an-upgrade)：

```sh
pkg delete rex
pkg add https://pkgs.superlogical.com/rex/freebsd/stable/amd64/rex-VERSION.pkg
pkg lock rex
```

`VERSION` 为完整版本号，例如 `1.0.0`。在 ARM64 上，请用 `aarch64` 代替 `amd64`。`pkg info rex` 可查看当前已安装的版本。

删除 `rex` 会关闭 Rex 软件源。当你准备好再次升级时，先运行 `pkg unlock rex`，再运行安装脚本以重新启用该软件源。

## Windows

使用与安装时相同的方式升级 Rex：

| 安装方式   | 升级方式 |
| ---------- | -------- |
| WinGet     | `winget upgrade --id Superlogical.RexServer --source rex` |
| 手动 MSI   | 下载新的 [MSI](/windows/installation#msi) 并运行。 |
| 手动 Zip   | 停止服务端，然后将新的 zip 解压覆盖到旧文件夹。 |

**使用 WinGet 升级前请先停止服务端。** WinGet 无法替换正在运行的服务端文件，升级会因 "Access is denied" 失败，导致 Rex 停留在旧版本。

在所有情况下，服务端都不会自动重启。如何重启服务端取决于它的启动方式，详见[服务端生命周期](/windows/running#server-lifetimes)：

| 启动方式                    | 切换至新版本的方法 |
| --------------------------- | ------------------ |
| 任意 `rex` 命令             | 无需操作。它会在空闲后自行停止，下次执行命令时会启动新版本。 |
| `rex server start`          | `rex server stop`，然后 `rex server start` |
| `rex server install --user` | `rex server stop`，然后 `rex server install --user`，或重新登录 |
| `rex server install`        | `rex server stop`，然后 `sc.exe start RexServer-<SID>` |

`sc.exe start` 需要以**管理员身份运行**的终端。详见[停止与重启](/windows/running#stopping-and-restarting)。

**警告！重启服务端会终止其会话中正在运行的所有程序。** 服务端会保存会话布局，但当前其中正在运行的程序暂时无法在重启后恢复。

### 锁定版本暂缓升级 {#holding-an-upgrade-1}

如需防止 WinGet 在你准备好之前升级 Rex，请将其固定（pin）：

```powershell
winget pin add --id Superlogical.RexServer --source rex
```

查看当前固定列表以及移除该固定项：

```powershell
winget pin list --source rex
winget pin remove --id Superlogical.RexServer --source rex
```

如果不加 `--source rex`，`winget pin list` 不会显示任何内容，因为该软件源为显式指定源。手动安装的 MSI 或 zip 绝不会自动升级，除非你自行安装新版本。
