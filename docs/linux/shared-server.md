---
title: "共享服务端"
canonical_url: https://www.superlogical.com/rex/docs/linux/shared-server
---

# 共享服务端

共享服务端是一个以 `rex` 系统账户身份运行、名为 `rex.service` 的 Rex 服务端。`rex` 组的成员可以连接到它，他们启动的每个程序都会以 `rex` 身份运行。对于少数可以共享同一账户的人来说，这是最简单的[服务端模式](/linux/server-modes)。

**共享服务端仅适用于 Linux 和 FreeBSD。** 在 Windows 上，请参阅[在 Windows 上运行](/windows/running)。

**如果这台机器上只有你一个人使用 Rex，则不需要共享服务端。** 请改用 [Linux](/linux/installation#quickstart) 或 [FreeBSD](/freebsd/installation#quickstart) 的快速入门，它会配置一个通过 SSH 连接的个人服务端。

**访问共享服务端即相当于访问 `rex` 账户。** 组内的任何人都可以查看其上的每一个会话、向其中输入内容，并以 `rex` 身份启动程序。请只添加你愿意将此账户托付给的人。如果人们需要各自独立的文件和权限，请改用[登录服务端](/linux/login-server)。

## 启动服务端 {#starting-the-server}

软件包创建 `rex` 账户时将其 Shell 设为 `nologin`，而 Rex 会使用账户的 Shell 来启动每个终端。请先为该账户设置一个真正的 Shell，否则共享服务端上的每个终端都会在启动后立即退出：

```sh
sudo usermod --shell /bin/bash rex
```

Alpine 默认既没有 `usermod` 也没有 bash。请通过 `shadow` 包安装 `usermod`，并使用 `/bin/sh`：

```sh
apk add shadow
usermod --shell /bin/sh rex
```

FreeBSD 默认也没有 bash。请在那里使用 `pw` 和 `/bin/sh`：

```sh
pw usermod rex -s /bin/sh
```

该账户仍保持锁定状态且没有密码，因此没有人可以通过这种方式直接登录为 `rex`。

然后立即启动服务，并设置为开机自启：

```sh
sudo systemctl enable --now rex.service
```

在 Alpine 上，先运行 `rc-update add rex`，再运行 `rc-service rex start`。在 FreeBSD 上，先运行 `sysrc rex_enable=YES`，再运行 `service rex start`。

若希望服务端仅在有人首次连接时才启动，请改为启用 `rex.socket`。详见[按需启动](#starting-on-demand)。

该服务端监听 `/run/rex/server.sock`，并将数据保存在 `/var/lib/rex`（`rex` 账户的主目录）。在 FreeBSD 上，这两个路径分别是 `/var/run/rex/server.sock` 和 `/var/db/rex`。

## 按需启动 {#starting-on-demand}

Rex 可以配合 systemd，通过 `rex.socket` 在客户端连接时自动启动共享服务端，而不是在开机时启动。

启用此功能后，systemd 会创建 `/run/rex/server.sock` 并等待。当客户端连接时，systemd 会使用相同的命令行启动 `rex.service`，并将该套接字交给它。客户端会在服务端启动期间稍作等待，随后照常工作。访问权限保持不变：`rex` 组的成员可以使用该套接字。

启用套接字单元而非服务单元：

```sh
sudo systemctl enable --now rex.socket
```

只启用其中一个，不要同时启用两个。套接字会在需要时自动启动服务。在第一个客户端连接之前，`systemctl status rex.socket` 会显示 `active (listening)`。

一旦启动，服务端就会一直保持运行，即使没有任何人在使用它。套接字改变的只是服务端的启动时机，不会改变它的运行时长。

当套接字处于活动状态时，任何连接都会启动服务端，包括 `rex server status`。若要在不启动服务端的情况下查看其状态，请询问 systemd：

```sh
systemctl status rex.service rex.socket
```

仅停止 `rex.service` 只会维持到下一次连接到来。若要停止服务端并保持停止状态，请用一条命令同时停止两个单元。这会结束其上的所有会话：

```sh
sudo systemctl stop rex.socket rex.service
```

仅停止 `rex.socket` 会让服务端在没有套接字文件的情况下继续运行，从而使任何新客户端都无法连接到它。也不要使用 `rex server stop`。它会连接到套接字以检查服务端是否已停止，而这可能会再次触发服务端启动。

若要切换回始终运行的服务端，请先禁用这两个单元，再启用服务单元：

```sh
sudo systemctl disable --now rex.socket rex.service
sudo systemctl enable --now rex.service
```

若要切换回按需启动，请先停止服务单元。在服务端运行期间，systemd 不会监听该套接字：

```sh
sudo systemctl disable --now rex.service
sudo systemctl enable --now rex.socket
```

无论朝哪个方向切换，都会结束正在运行的共享服务端上的所有会话。

Alpine 和 FreeBSD 没有套接字激活机制，因此在这些系统上只能通过服务来运行共享服务端。在 NixOS 上，请设置 `services.rex.socketActivation`。详见 [NixOS 模块](/linux/installation#the-nixos-module)。

## 授予访问权限 {#giving-people-access}

将每个人添加到 `rex` 组。变更会在他们下次登录时生效：

```sh
sudo usermod --append --groups rex alice
```

在 Alpine 上，请运行 `addgroup alice rex`。在 FreeBSD 上，请运行 `pw groupmod rex -m alice`。

默认情况下，他们的 `rex` 命令会查找各自的[个人服务端](/linux/server-modes#personal-server)，如果未运行则会自动启动一个。若要改用共享服务端，请通过 `-S` 传递其套接字，或在他们的 Shell 配置文件中设置 `REX_SERVER`，以便每个 `rex` 命令都默认使用它：

```sh
rex -S /run/rex/server.sock ls
export REX_SERVER=/run/rex/server.sock
```

在 FreeBSD 上，套接字路径是 `/var/run/rex/server.sock`。在共享服务端自身的终端内部，`rex` 命令默认就已经在使用该共享服务端了。

`rex` 命令永远不会在共享服务端的套接字位置启动个人服务端。如果共享服务端没有运行，命令会失败，并在 Linux 上于错误信息中指明要启动的服务。如果启用了 `rex.socket`，连接则会改为启动共享服务端。不在 `rex` 组中的用户会收到权限错误，因为只有该组才能打开 `/run/rex`。

该服务刻意没有启用沙箱隔离。沙箱也会限制用户在其中运行的程序，因此 `rex` 账户本身就是安全边界。

如需从另一台计算机访问共享服务端，请参阅[远程访问](/linux/remote-access)。

## 配置 {#configuration}

共享服务端从 `rex` 账户的主目录读取其[配置文件](/customize/config)：

```
/var/lib/rex/.config/rex/init.lua
```

在 FreeBSD 上，该文件位于 `/var/db/rex/.config/rex/init.lua`。由于该主目录对 `rex` 账户私有，只有 root 才能编辑它。修改后，组内的任何成员都可以重载配置：

```sh
sudo $EDITOR /var/lib/rex/.config/rex/init.lua
rex -S /run/rex/server.sock config reload
```

若要将配置文件放在其他位置，请在 drop-in 文件中传入 `--config PATH`，如下所述。

## 自定义服务 {#customizing-the-service}

升级软件包会替换 `rex.service`，因此请将修改放入 drop-in 文件中。以下命令会创建一个 drop-in 文件并在编辑器中打开它：

```sh
sudo systemctl edit rex.service
```

要更改服务端的选项，请先清空 `ExecStart` 再重新设置。下面这个示例提高了会话数量上限：

```ini
[Service]
ExecStart=
ExecStart=/usr/bin/rex server run --listen /run/rex/server.sock \
  --state-dir /var/lib/rex --socket-mode 0660 --log-format text \
  --max-sessions 128
```

在 Alpine 上，升级会替换 `/etc/init.d/rex`，因此请改为在 `/etc/conf.d/rex` 中设置 `command_args`。软件包永远不会创建或修改该文件。同一个示例在那里会省略 `/usr/bin/rex`：

```sh
command_args="server run --listen /run/rex/server.sock \
  --state-dir /var/lib/rex --socket-mode 0660 --log-format text \
  --max-sessions 128"
```

请保留原始命令行中的那四个选项。你也可以按同样的方式为[远程访问](/linux/remote-access)添加网络监听器，或通过 `--block-dir` 添加区块插件目录。运行 `rex server run --help` 可查看所有选项。

启用 `rex.socket` 时，同一个 drop-in 文件依然生效，因为套接字启动的是 `rex.service`。套接字的路径和权限模式来自套接字单元，因此若要修改它们，需要同时编辑两个单元。详见[自定义套接字](#customizing-the-socket)。

在 FreeBSD 上，升级会替换 `/usr/local/etc/rc.d/rex`，但不会修改 `/etc/rc.conf`，因此请改为在其中设置 `rex_flags`。它会将选项追加到服务命令行末尾而不是替换整个命令行，因此请省略服务已经自带的那四个选项：

```sh
sysrc rex_flags="--max-sessions 128"
service rex restart
```

[设置](/freebsd/installation#settings)列出了该服务的其他设置，例如 `rex_umask`。

## 自定义套接字 {#customizing-the-socket}

使用 `rex.socket` 时，由 systemd 创建服务端的套接字并将其交给服务端，服务端直接使用该套接字而不再自己创建。升级软件包同样会替换 `rex.socket`，因此请为它创建 drop-in 文件来保存修改：

```sh
sudo systemctl edit rex.socket
```

服务端只提供其命令行中指定的套接字。套接字单元中的每一条 `ListenStream=` 路径，都必须在 `rex.service` 中有对应的 `--listen` 或 `--extra-listen`。否则服务端会拒绝启动，客户端则会一直等待直到超时。

若要将套接字移动到 `/run/rex/rex.sock`，请先停止两个单元。systemd 在单元停止时会删除它所管理的套接字文件，因此如果在编辑后再停止，旧文件会被遗留下来：

```sh
sudo systemctl stop rex.socket rex.service
```

然后运行 `sudo systemctl edit rex.socket` 并设置新路径。空行 `ListenStream=` 用于清除原单元中的配置：

```ini
[Socket]
ListenStream=
ListenStream=/run/rex/rex.sock
```

运行 `sudo systemctl edit rex.service` 并设置相同的路径：

```ini
[Service]
ExecStart=
ExecStart=/usr/bin/rex server run --listen /run/rex/rex.sock \
  --state-dir /var/lib/rex --socket-mode 0660 --log-format text
```

然后重新启动套接字单元：

```sh
sudo systemctl start rex.socket
```

此后客户端需要通过 `rex -S /run/rex/rex.sock` 连接。若要同时监听第二个套接字，请在套接字单元中再添加一条 `ListenStream=`，并在服务单元中添加对应的 `--extra-listen unix://PATH`。用于 Tailscale Serve 的套接字则必须使用 `tailnet-serve://`，如 [Tailscale Serve](/linux/remote-access#tailscale-serve) 所示。

服务端会保留 `SocketMode=` 赋予该套接字的权限模式，并忽略对其设置的 `--socket-mode`。它会拒绝允许机器上所有用户连接的权限模式（例如 `0666`），因此请将其保持在 `0660` 或更严格的级别。`0600` 也可以工作，但会把 `rex` 组排除在外。

服务端仅接受来自 `ListenStream=` 的监听流式套接字，并拒绝 `Accept=yes`。TCP 类型的 `ListenStream=` 需要搭配相同端口的 `--extra-listen` 和 `--allow-anonymous`，详见[明文 HTTP](/linux/remote-access#plain-http)。请为其指定 IP 地址，不要使用主机名。

之后每次对 `rex.socket` 进行修改，都要像上面那样先停止两个单元再重新启动套接字单元。在服务端运行期间执行 `sudo systemctl restart rex.socket` 会失败，并让服务端丢失其套接字文件。

## 日志 {#logs}

共享服务端将日志写入 journal：

```sh
journalctl -u rex.service -f
```

Alpine 没有 journal，因此在 Alpine 上，服务端将日志写入文件：

```sh
tail -f /var/log/rex/server.log
```

在 FreeBSD 上，服务端将日志写入 syslog，即 `/var/log/messages`：

```sh
grep ' rex\[' /var/log/messages
```

日志默认为纯文本格式。若要改为 JSON，请在 drop-in 文件中将 `--log-format text` 改为 `--log-format json`。

使用 `rex.socket` 时，服务端仍以 `rex.service` 的身份记录日志。如果服务端拒绝启动（例如因为存在它未配置提供的套接字），journal 会明确列出该套接字以及需要添加的选项。与此同时，客户端不会立即被拒绝连接，而是每个客户端都会等待直到其 `--timeout` 到期（默认为 10 秒）。

`rex server logs` 只会显示由 `rex server start` 启动的服务端日志，不包括此服务。请改用 journal。

## 升级 {#upgrading}

升级软件包会重启正在运行的共享服务端，因此它会立即运行新版本。在 FreeBSD 上，pkg 不会重启任何服务，因此服务端会保持旧版本，直到你运行 `service rex restart`。

使用 `rex.socket` 时，正在运行的服务端会以同样的方式重启；尚未启动的服务端则会在第一个客户端连接时运行新版本。升级永远不会重启 `rex.socket` 本身。如果新版本修改了套接字单元，这些修改会在你停止两个单元并重新启动套接字单元时生效，或者在下次重启系统时生效。

**重启会终止所有会话中的所有程序。** 这些会话会被[恢复](/features/session-restore)，每个窗格都会启动一个新的 Shell，只有支持恢复的程序才会回来。请在没有人在运行任务时升级，或者在此之前先[锁定软件包版本](/linux/upgrading#holding-an-upgrade)。

登录服务端没有这个问题，它的会话在升级期间会继续保留。其余内容请参阅[升级](/linux/upgrading)。
