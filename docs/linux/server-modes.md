---
title: "服务端模式"
canonical_url: https://www.superlogical.com/rex/docs/linux/server-modes
---

# 服务端模式

Rex 服务端的运行方式决定了它以哪个账户的身份运行，以及谁可以连接到它。**在 Windows 上只有个人服务端，详见[在 Windows 上运行](/windows/running)。**

**如果你只想从 Mac 访问某一台机器上的 Rex，请从快速入门开始。** 每篇快速入门都会配置一个通过 SSH 连接的个人服务端：[Linux](/linux/installation#quickstart)、[FreeBSD](/freebsd/installation#quickstart) 或 [Windows](/windows/running#quickstart)。

在 Linux 和 FreeBSD 上，有三种方式可以运行 Rex 服务端：

| 模式 | 适用对象 | 运行身份 | 启动方式 |
| --- | --- | --- | --- |
| 个人服务端 | 仅你自己 | 你的账户 | 任意 `rex` 命令，或 `rex server start` |
| 共享服务端 | 少数你信任、可共享同一账户的人 | `rex` | `rex.service`，或通过 `rex.socket` 按需启动 |
| 登录服务端 | 多个人，各自以自己的身份使用 | root，随后切换为各人的账户 | `rex-login-server.service`，或通过 `rex-login-server.socket` 按需启动 |

如果只有你一个人在这台机器上使用 Rex，请运行个人服务端。如果有几个人需要使用且可以共享一个账户，请使用共享服务端。如果你或其他人需要以各自独立的账户访问和登录，请使用登录服务端。

共享服务端和登录服务端不能同时运行。它们的服务和套接字都使用 `/run/rex`，因此启动其中一个的服务或套接字都会停止另一个的两个单元。在 Alpine 和 FreeBSD 上，当其中一个正在运行时，另一个会拒绝启动。个人服务端可以与这两者中的任意一个并存。使用登录服务端时，你的个人服务端就是登录服务端将你连接到的同一个服务端，因此本地 `rex` 命令和远程连接看到的是同一组会话。

默认情况下，所有模式都仅监听本机上的 Unix 套接字。如需从另一台计算机连接，请参阅[远程访问](/linux/remote-access)。

## 个人服务端 {#personal-server}

个人服务端以你自己的用户账户身份运行，不需要任何特殊设置或 root 权限。如果当前没有运行中的个人服务端，任意 `rex` 命令都会自动启动一个：

```sh
rex ls
```

自动启动的个人服务端会在其最后一个会话和最后一个连接关闭约 10 秒后自行停止。若要启动一个持续运行的服务端，你必须显式启动它：

```sh
rex server start
```

如果已经有服务端在运行（包括由其他 `rex` 命令自动启动的服务端），`rex server start` 不会执行任何操作，因此可以安全地多次调用。它的选项（例如 `--max-sessions`）仅在启动新服务端时生效。要更改这些选项，请先停止服务端，再重新启动。

| 命令 | 作用 |
| --- | --- |
| `rex server status` | 显示正在运行的服务端的状态。 |
| `rex server logs --follow` | 查看并持续跟踪由 `rex server start` 启动的服务端的日志。 |
| `rex server stop` | 停止服务端。这会结束其上的所有会话。 |

套接字位于 `$XDG_RUNTIME_DIR/rex`，通常是 `/run/user/<uid>/rex`。日志和其他状态文件位于 `~/.local/state/rex`，或者如果你设置了 `$XDG_STATE_HOME`，则位于 `$XDG_STATE_HOME/rex`。FreeBSD 没有 `/run/user`，因此在 FreeBSD 上套接字位于 `~/.local/state/rex/run`。没有 `/run/user` 的 Linux 机器（例如许多容器）也是如此。

只有当套接字位于该目录（或者如果你设置了 `REX_RUNTIME_DIR`，则位于该变量指定的目录）时，`rex` 命令才会自动启动服务端。如果通过 `-S` 指定了任何其他套接字（例如共享服务端的套接字），它不会启动任何东西，而是会提示如何在该位置启动服务端。若要在其他路径上运行你自己的服务端，请手动启动它。你的账户必须能够在该套接字所在的目录中创建文件：

```sh
rex -S PATH server start
```

若要阻止 `rex` 命令自动启动服务端，请设置 `REX_AUTOSTART=0`。

### 共享主目录 {#shared-home-directories}

即使用户的主目录在多台机器之间共享（例如通过 NFS），Rex 也可以作为个人服务端运行。Rex 会按机器 ID 对其本地状态进行区分，因此这一切通常会自动正常工作；本节将清楚说明其具体工作机制。

第一台使用 `~/.local/state/rex` 的机器会认领该目录，并像平常一样将状态保存在那里。这样对于普通非共享文件系统的用户来说，本地状态目录看起来保持“干净”。

之后访问同一状态目录的其他机器，会将其状态保存在以机器 ID 命名的子目录中：`~/.local/state/rex/machines/<key>`。每台机器都有各自独立的服务端、会话、主机 ID 和主机列表。你在 `~/.config/rex` 中的配置则保持共享。

Rex 通过 `/etc/machine-id` 确定机器 ID；在 FreeBSD 上则通过 `kern.hostuuid`。

如果某台机器的 ID 发生了变化（例如重装系统后），它会被视为一台新机器，并以没有会话的空状态启动。如果它原本是第一台机器，可以夺回旧的状态。删除认领标记文件，然后停止其服务端，这样下一次运行 `rex` 命令时就会使用旧状态启动服务端：

```sh
rm ~/.local/state/rex/machine-owner
rex server stop
rex ls
```

## 共享服务端 {#shared-server}

共享服务端是一个以 `rex` 系统账户身份运行的单个服务端。`rex` 组的成员可以连接到它，他们启动的每个程序都会以 `rex` 身份运行。这是让多个人同时使用 Rex 最简单的方式。

**访问共享服务端即相当于访问 `rex` 账户。** 组内的任何人都可以查看其上的每一个会话并向其中输入内容。请只添加你愿意将此账户托付给的人。

将每个人添加到该组，然后立即启动服务并设置为开机自启：

```sh
sudo usermod --append --groups rex alice
sudo systemctl enable --now rex.service
```

用户组的变更会在该用户下次登录时生效。该服务端将其数据保存在 `/var/lib/rex`；在 FreeBSD 上为 `/var/db/rex`。在 Alpine 上，使用对应的 [OpenRC 命令](/linux/installation#alpine)完成这两个步骤；在 FreeBSD 上，使用 [FreeBSD 命令](/freebsd/installation#commands-and-paths)。

若希望服务端仅在有人首次连接时才启动，请启用 `rex.socket` 而非 `rex.service`。详见[按需启动](/linux/shared-server#starting-on-demand)。

升级软件包会重启该服务，这会自动终止其上运行的所有程序。它的会话会被[恢复](/features/session-restore)。详见[升级](/linux/upgrading)。

在为其他人配置共享服务端之前，请先阅读[共享服务端](/linux/shared-server)。该文档介绍了如何授予访问权限、配置服务端，以及如何在修改服务时避免变更在升级后丢失。

## 登录服务端 {#login-server}

登录服务端会为每个人提供一个以各自账户身份运行的服务端，拥有各自的文件和权限。它以 root 身份运行。当有人连接时，它会识别连接者身份，检查 `/etc/rex/accounts.jsonc` 以确认其可以使用哪些账户，然后将连接转交给以该账户运行的服务端。如有需要，它会自动启动该服务端。

登录服务端最接近 SSH：一个 root 服务，允许每个人以自己的账户身份进入。与 SSH 不同的是，它没有密码或密钥。**它仅根据连接方式来识别用户**，例如套接字另一端的本地账户，或他们的 Tailscale 登录身份。任何能以这种方式连接到它的人，都可以使用为他们列出的所有账户。

当登录服务端停止、重启或升级时，每个账户各自的服务端都会继续运行，因此会话在这三种情况下都会保留。升级后，每个账户的服务端会继续运行旧版本，直到其上的会话全部结束。

随软件包附带的账户文件默认为空，默认不允许任何人登录。请先添加至少一个账户，然后立即启动服务并设置为开机自启：

```sh
sudo $EDITOR /etc/rex/accounts.jsonc
sudo systemctl enable --now rex-login-server.service
```

在 Alpine 上，请改用 [OpenRC 命令](/linux/installation#alpine)。在 FreeBSD 上，请使用 [FreeBSD 命令](/freebsd/installation#commands-and-paths)，并编辑 `/usr/local/etc/rex/accounts.jsonc`。

若希望登录服务端仅在有人首次连接时才启动，请启用 `rex-login-server.socket` 而非 `rex-login-server.service`。详见[按需启动](/linux/login-server#starting-on-demand)。

修改账户文件后，请重载配置。这不会断开任何现有连接：

```sh
sudo systemctl reload rex-login-server.service
```

在 Alpine 上，请运行 `rc-service rex-login-server reload`。在 FreeBSD 上，请运行 `service rex-login-server reload`。

在添加账户之前，请先阅读[登录服务端](/linux/login-server)。该文档介绍了账户文件、用户在连接时如何选择账户，以及登录服务端用于检查账户的 PAM 策略。

## 在服务之间切换 {#switching-between-the-services}

启动其中一个服务端会停止另一个，但也请同时禁用旧服务端的服务和套接字单元，以免它们在下次开机时重新启动：

```sh
sudo systemctl disable --now rex.service rex.socket
sudo systemctl enable --now rex-login-server.service
```

若要按需启动新服务端，请改为启用其套接字单元，例如 `rex-login-server.socket`。要切换回去，请对调单元名称：禁用 `rex-login-server.service` 和 `rex-login-server.socket`，然后启用 `rex.service` 或 `rex.socket`。

在 Alpine 上，当其中一个服务正在运行时，启动另一个服务会失败，因此请先停止旧服务：

```sh
rc-service rex stop
rc-update del rex
rc-update add rex-login-server
rc-service rex-login-server start
```

在 FreeBSD 上也是如此。请先停止并禁用旧服务：

```sh
service rex stop
sysrc rex_enable=NO
sysrc rex_login_server_enable=YES
service rex-login-server start
```

从共享服务端切换会结束其上的所有会话。

从登录服务端切换时，各个账户的服务端会继续运行。在没有 systemd-logind 的机器上，或者对于使用 `--pam=false` 运行的登录服务端，这些服务端会把套接字保留在 `/run/rex/accounts` 中；只要该目录存在，`rex.service` 和 `rex.socket` 就会拒绝启动。确认不再有人需要这些会话后，清除该目录并启动共享服务端：

```sh
sudo rm -rf /run/rex
sudo systemctl start rex.service
```

若要按需启动共享服务端，请改为启动 `rex.socket`。一次被拒绝的启动仍可能停止登录服务端的单元，因此如果你决定放弃切换，请重新启动登录服务端的服务或套接字单元。

Alpine 没有 systemd-logind，因此在 Alpine 上，各个账户的服务端始终将套接字保存在 `/run/rex/accounts` 中。请以相同方式清除该目录，然后运行 `rc-service rex start`。

FreeBSD 也没有 systemd-logind，并且会在重启后保留 `/var/run`，因此在 FreeBSD 上，仅当 `/var/run/rex/accounts` 中存在套接字时，`rex` 服务才会拒绝启动。使用 `rm -rf /var/run/rex` 以同样的方式清除它，然后运行 `service rex start`。
