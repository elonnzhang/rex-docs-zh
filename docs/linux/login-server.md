---
title: "登录服务端"
canonical_url: https://www.superlogical.com/rex/docs/linux/login-server
---

# 登录服务端

登录服务端允许多个用户在同一台机器上使用 Rex，每个人都以各自的操作系统账户身份运行，拥有各自的文件和权限。当用户之间不应共享同一账户时，就应该使用这种[服务端模式](/linux/server-modes)。

**登录服务端仅适用于 Linux 和 FreeBSD。** 在 Windows 上，请参阅[在 Windows 上运行](/windows/running)。

**如果这台机器上只有你一个人使用 Rex，则不需要登录服务端。** 请改用 [Linux](/linux/installation#quickstart) 或 [FreeBSD](/freebsd/installation#quickstart) 的快速入门，它会配置一个通过 SSH 连接的个人服务端。

**登录服务端没有密码或密钥。** 它仅根据连接方式来识别用户，例如他们的 Tailscale 登录身份。任何能以这种方式连接到它的人，都可以使用账户文件中为他们列出的所有账户。这只是一个短期限制，我们计划引入完整的身份验证和授权系统（包括支持现有的 SSH 密钥），但在那之前，我们建议使用 Tailscale 之类的工具。

## 工作原理 {#how-it-works}

登录服务端以 root 身份运行，服务名为 `rex-login-server.service`。它也可以通过 `rex-login-server.socket` 在第一个客户端连接时按需启动，详见[按需启动](#starting-on-demand)。当客户端连接时：

1. 登录服务端识别调用方身份，例如通过其 Tailscale 登录信息或本地用户 ID。
2. 它检查 `/etc/rex/accounts.jsonc`，确认该调用方可以使用哪些账户，并选择其中一个。
3. 它通过 PAM 为该账户打开一个登录会话（与控制台或 SSH 登录相同），并以该账户身份启动一个 Rex 服务端。如果该账户的服务端已经在运行，则直接复用它。
4. 它将连接转交给该服务端。

当登录服务端停止、重启或升级时，每个账户的服务端都会继续运行，因此会话在这三种情况下都会保留。升级后，每个账户的服务端会继续运行旧版本，直到其会话结束。详见[哪些组件会重启](/linux/upgrading#what-restarts)。

在装有 systemd-logind 的机器上，某个账户的服务端与该用户的[个人服务端](/linux/server-modes#personal-server)是同一个实例。他们在本地用 `rex` 命令启动的会话，与从另一台计算机启动的会话，都位于同一个服务端上。

## 账户文件 {#accounts-file}

`/etc/rex/accounts.jsonc` 列出了允许人们使用的账户，以及谁可以使用每个账户。它是 JSON 格式，允许包含注释和尾随逗号。该文件默认为空，即默认不允许任何人进入。

下面的示例允许 Alice 使用她自己的账户以及 root。除非她明确要求使用 root，否则默认以 `alice` 身份连接：

```jsonc
{
  "version": 1,
  "accounts": {
    "alice": { "principals": ["tailscale:alice@example.com"] },
    "root": { "principals": ["tailscale:alice@example.com"] },
  },
  "defaults": { "tailscale:alice@example.com": "alice" },
}
```

在 `accounts` 下，每个键是一个账户名，`principals` 列出了允许使用该账户的调用方。只要调用方匹配其中任意一个主体，即可使用该账户：

| 主体 | 匹配对象 |
| --- | --- |
| `tailscale:alice@example.com` | 某个用户，按其 Tailscale 登录身份匹配 |
| `tailscale:tag:ci` | 带有 Tailscale 标签 `tag:ci` 的设备 |
| `tailscale:*` | Tailnet 中的任意用户 |
| `tailscale:tag:*` | 任意带有标签的设备 |
| `peer:1000` | 本地用户，按用户 ID 匹配 |
| `identified` | 任何 Rex 能够识别身份的调用方 |
| `anonymous` | Rex 无法识别身份的调用方，例如来自明文 TCP 监听器 |

带有标签的设备永远不会匹配用户的个人登录身份或 `tailscale:*`。

### 任意账户 {#any-account}

特殊账户 `"*"` 允许匹配的调用方使用任意普通账户，即用户 ID 大于或等于 1000 的任何账户，无论文件中是否显式列出了该账户。root 和系统账户必须始终按名称显式列出。

```jsonc
{
  "version": 1,
  "accounts": {
    "*": { "principals": ["tailscale:*"] },
  },
}
```

出于安全考虑，`anonymous` 不能出现在 `"*"` 下，匿名调用方也永远不能使用 root。

### 默认账户 {#defaults}

当客户端没有指定具体账户时，`defaults` 会为其选择一个。默认设置只负责选择账户，调用方仍然必须拥有使用该账户的权限。

如果有多个默认规则同时匹配某个调用方，最具体的规则生效：首先是个人登录身份或用户 ID，其次是标签，然后是 Tailscale 通配符，然后是 `identified`，最后是 `anonymous`。如果多个匹配项的具体程度相同，则文件中排在最前面的规则生效。

如果没有匹配的默认规则，且调用方只被允许使用一个账户，则会直接以该账户连接。否则，客户端必须显式指定它想要使用的账户。

## 启动与重载 {#starting-and-reloading}

至少添加一个账户以允许用户访问，然后启动服务：

```sh
sudo $EDITOR /etc/rex/accounts.jsonc
sudo systemctl enable --now rex-login-server.service
```

这会立即启动服务，并设置为每次开机自启。在 Alpine 上，请改用 [OpenRC 命令](/linux/installation#alpine)；在 FreeBSD 上，请使用 [FreeBSD 命令](/freebsd/installation#commands-and-paths)。

每次修改账户文件后，请重载服务：

```sh
sudo systemctl reload rex-login-server.service
```

在 Alpine 上，请运行 `rc-service rex-login-server reload`。在 FreeBSD 上，请运行 `service rex-login-server reload`。

重载不会断开仍然被允许的连接。它会关闭你已撤销访问权限的连接，但会让每个账户的服务端及其会话继续运行。journal 中会显示 `account policy reloaded`；如果新文件存在错误，则会显示 `account policy reload failed; previous policy retained`。

升级软件包会保留你对账户文件的修改。登录服务端的日志记录在 journal 中：

```sh
journalctl -u rex-login-server.service
```

Alpine 没有 journal，因此在 Alpine 上，日志位于 `/var/log/rex-login-server.log`。在 FreeBSD 上，日志位于 `/var/log/messages`。详见 [FreeBSD](#freebsd)。

默认情况下，登录服务端仅监听 `/run/rex/login-server.sock`，该套接字只有 root 才能使用。若要允许人们从其他计算机连接，请参阅[远程访问](/linux/remote-access)。

在配置了[设备策略](/server/device-policy)的机器上，登录服务端会跳过策略所禁用的监听器，并记录每个被禁用的监听器及其原因。它始终会保留其 Unix 套接字。与普通服务端一样，它只会在重启时将变更后的策略应用到监听器上。

## 按需启动 {#starting-on-demand}

Rex 可以配合 systemd，通过 `rex-login-server.socket` 在客户端连接时自动启动登录服务端，而不是在开机时启动。

启用此功能后，systemd 会创建 `/run/rex/login-server.sock` 并等待。当客户端连接时，systemd 会启动 `rex-login-server.service` 并将该套接字交给它。客户端会在登录服务端启动期间稍作等待，随后照常工作。只有 root 才能使用该套接字，这与登录服务端自行创建套接字时相同。

至少添加一个账户，然后启用套接字单元而非服务单元：

```sh
sudo $EDITOR /etc/rex/accounts.jsonc
sudo systemctl enable --now rex-login-server.socket
```

只启用其中一个，不要同时启用两个。套接字会在需要时自动启动服务。在第一个客户端连接之前，`systemctl status rex-login-server.socket` 会显示 `active (listening)`。

当套接字处于活动状态时，任何连接都会启动登录服务端，包括 `rex server status`。若要在不启动它的情况下查看状态，请运行 `systemctl status rex-login-server.service rex-login-server.socket`。

请按上文相同的方式重载账户文件。在任何客户端连接之前，登录服务端尚未运行，因此重载命令会失败。此时无需做任何处理：登录服务端在启动时会直接读取新文件。

如果账户文件缺失或无效，登录服务端会以 `loading accounts file:` 及具体原因退出，并在 5 秒后重试启动。与此同时，客户端不会立即被拒绝，而是每个客户端都会等待直到其 `--timeout` 到期（默认为 10 秒）。journal 中会显示原因。

仅停止 `rex-login-server.service` 只会维持到下一次连接到来。若要停止登录服务端并保持停止状态，请用一条命令同时停止两个单元：

```sh
sudo systemctl stop rex-login-server.socket rex-login-server.service
```

仅停止套接字单元会让登录服务端在没有套接字文件的情况下继续运行，从而使任何新客户端都无法连接到它。无论采用哪种方式，每个账户的服务端及其会话都会继续运行。一旦登录服务端恢复运行，客户端就可以重新连接到它们。

若要切换回始终运行的登录服务端，请先禁用这两个单元，再启用服务单元：

```sh
sudo systemctl disable --now rex-login-server.socket rex-login-server.service
sudo systemctl enable --now rex-login-server.service
```

若要切换回按需启动，请先停止服务单元。在登录服务端运行期间，systemd 不会监听该套接字：

```sh
sudo systemctl disable --now rex-login-server.service
sudo systemctl enable --now rex-login-server.socket
```

若要修改套接字，请运行 `sudo systemctl edit rex-login-server.socket`。其中的每一条 `ListenStream=` 都需要在登录服务端的命令行中有对应的选项，其工作方式与共享服务端相同，详见[自定义套接字](/linux/shared-server#customizing-the-socket)。若希望通过 Tailscale Serve 发来的请求也能启动登录服务端，请参阅 [Tailscale Serve](/linux/remote-access#tailscale-serve)。

Alpine 和 FreeBSD 没有套接字激活机制。在 NixOS 上，请设置 `services.rex.loginServer.socketActivation`。详见 [NixOS](#nixos)。

## 选择账户 {#choosing-an-account}

要指定某个特定账户，请将账户名放在服务端地址中的主机名之前：

```sh
rex -S root@build.example.ts.net ls
```

Mac 客户端的 **Add Remote Host…** 也支持同样的地址格式。如果地址中没有指定账户，则使用调用方的默认账户。

只有在 `https://` 或 `http://` 地址中才能选择账户，因此登录服务端必须先配置网络监听器。[远程访问](/linux/remote-access)介绍了如何设置网络监听器以及如何以各个账户的身份连接。

## PAM

登录服务端在每次为账户启动服务端时都会使用 PAM。PAM 会决定该账户是否允许登录（例如账户是否被锁定或已过期），并设置登录会话：资源限制、环境变量，以及在支持的机器上创建 systemd-logind 会话。

在 PAM 运行之前，Rex 就已经识别了调用方的身份，因此它的策略从不要求输入密码，这与使用密钥登录的 SSH 相同。只要 `/etc/nologin` 存在，就只有 root 可以登录。Shell 为 `nologin` 或 `false` 的账户始终会被拒绝。

软件包会在 `/etc/pam.d/rex-login-server` 安装一份适合你发行版的策略：Debian 和 Ubuntu、Red Hat 及其衍生版、SUSE 或 Alpine。升级会保留你对该文件的修改。FreeBSD 的情况有所不同，详见 [FreeBSD](#freebsd)。

若要跳过 PAM，请运行 `sudo systemctl edit rex-login-server.service`，并将服务的命令行替换为添加了 `--pam=false` 的版本。此后 Rex 会自行检查 `/etc/shadow` 和 `/etc/nologin`，并且不再打开登录会话。

在 Alpine 上，请改为在 `/etc/conf.d/rex-login-server` 中设置 `command_args`，内容为原服务命令行加上 `--pam=false`：

```sh
command_args="login-server --listen unix:///run/rex/login-server.sock \
  --accounts /etc/rex/accounts.jsonc --runtime-root /run/rex --log-format text \
  --pam-service rex-login-server --pam=false"
```

## NixOS

NixOS 模块会根据 `services.rex.loginServer.accounts` 和 `services.rex.loginServer.defaults` 生成账户文件。它不会自动创建这些账户，因此请使用 `users.users` 声明它们：

```nix
{
  users.users.alice.isNormalUser = true;

  services.rex.loginServer = {
    enable = true;
    accounts.alice.principals = [ "tailscale:alice@example.com" ];
  };
}
```

如果要保留 `defaults` 的顺序（这在规则具体程度相同时决定优先级），请改用 `services.rex.loginServer.accountsFile` 来加载你自己的文件。

若希望登录服务端仅在第一个客户端连接时才启动，请设置 `services.rex.loginServer.socketActivation = true;`。若要停止它并保持停止状态，请同时停止 `rex-login-server.socket` 和 `rex-login-server.service`。详见 [NixOS 模块](/linux/installation#the-nixos-module)。

## FreeBSD

在 FreeBSD 上，账户文件位于 `/usr/local/etc/rex/accounts.jsonc`，并使用 [FreeBSD 命令](/freebsd/installation#commands-and-paths)启动和重载服务。登录服务端将日志写入 syslog，即 `/var/log/messages`。每个账户的服务端则改为将日志写入 `/var/run/rex/accounts/<account>/server.log`，使用该账户的人也可以读取该日志。

软件包将其 PAM 策略安装在 `/usr/local/etc/pam.d/rex-login-server`，并且**每次升级都会替换该文件**。要修改规则，请将其复制到 `/etc/pam.d` 并编辑副本。OpenPAM 会优先读取 `/etc/pam.d`，而升级永远不会修改那里的文件：

```sh
install -o root -g wheel -m 0644 /usr/local/etc/pam.d/rex-login-server \
  /etc/pam.d/rex-login-server
$EDITOR /etc/pam.d/rex-login-server
```

OpenPAM 会忽略不属于 root 的策略文件，因此请保持该副本的所有者为 root。

该策略以与 sshd 相同的方式检查账户。使用 `pw lock` 锁定的账户会被拒绝，`/etc/login.access` 会生效，且在 `/var/run/nologin` 存在期间只有 root 可以登录。Rex 会将 `/etc/login.conf` 中各账户的登录类别应用到其服务端上，例如其资源限制。

若要跳过 PAM，请将 `--pam=false` 添加到 `rex_login_server_flags`，然后重启服务：

```sh
sysrc rex_login_server_flags="--pam=false"
service rex-login-server restart
```

此后 Rex 会自行检查 `/etc/master.passwd` 和 `/var/run/nologin`。
