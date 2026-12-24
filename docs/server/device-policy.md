---
title: "设备策略"
canonical_url: https://www.superlogical.com/rex/docs/server/device-policy
---

# 设备策略

设备策略允许管理员在受管机器上禁用 Rex 的部分功能，例如 Tailscale、所有网络访问等。管理员可以通过文件、macOS 配置描述文件或 Windows 注册表来设置设备策略。

如果 Rex 拒绝了某项操作并将你引导至此页面，请参阅[错误与警告](#errors-and-warnings)。只有该机器的管理员才能修改其设备策略。

## 快速开始 {#quickstart}

本节将设置一个示例策略（实际可用！），仅允许在单台机器上进行本地使用。

该策略会强制 Rex 仅通过 Unix 套接字或 Windows 命名管道进行监听；如果需要对外开放，管理员可以自行通过其他方式（例如代理）将其暴露到网络。这是一个很好的示例，展示了如何锁定 Rex，使其只能按你期望的方式监听。

1. 将[下方策略](#the-policy)保存为 `device-policy.jsonc`，并将 `managed_by` 修改为你所在组织的名称。触发策略限制时，Rex 会向用户显示该名称。

2. 以管理员身份将其复制到对应位置。在 macOS 上：

   ```sh
   sudo mkdir -p "/Library/Application Support/rex"
   sudo install -m 0644 device-policy.jsonc "/Library/Application Support/rex/"
   ```

   在 Linux 上：

   ```sh
   sudo mkdir -p /etc/rex
   sudo install -m 0644 device-policy.jsonc /etc/rex/
   ```

   FreeBSD 和 Windows 的存放位置请参阅[策略位置](#policy-location)。

3. 验证 Rex 是否正确读取了该策略：

   ```sh
   rex server device-policy
   ```

   每一项功能都应显示为 `locked`，且该文件对应的存储位置应显示为 `valid`。详见[查看策略](#viewing-the-policy)。

4. 重启所有正在运行的 Rex 服务端，使其不再开启已被策略禁用的监听器。详见[修改策略](#changing-the-policy)。

如需将同一策略分发到多台机器，请参阅 [macOS](#macos)、[Windows](#windows) 和 [NixOS](#nixos)。

## 策略内容 {#the-policy}

策略采用允许注释和尾随逗号的 JSON 格式，方便你在策略文件内直接说明每项配置的作用。以下示例策略仅允许本地使用：

```jsonc
{
  "version": 1,
  // 禁用功能时，Rex 会向用户显示此名称。
  "managed_by": "Example Corp",
  // 禁用 Tailscale、明文 TCP 监听器和配对，
  // 以及后续 Rex 版本新增的任何远程功能。
  "allow_remote_access": false,
  // 不允许任何浏览器页面向 Rex 发起 WebSocket 连接。
  "websocket_origins": []
  // 如需阻止旧版本运行，可添加你允许的最早 Rex 版本：
  //   "minimum_version": "1.1.0",
  // 低于该版本的 Rex，或无版本号的构建版本，将禁用所有远程功能。
}
```

所有键均位于 JSON 对象的顶层：

| 键                    | 作用 |
| --------------------- | ---- |
| `version`             | 必须为 `1`。 |
| `managed_by`          | 你所在组织的名称。Rex 会在每次拒绝操作时显示该名称。 |
| `allow_remote_access` | 设为 `false` 时，禁用 Tailscale、明文 TCP 监听器和配对，以及后续 Rex 版本新增的任何远程功能。 |
| `allow_tailscale`     | 设为 `false` 时，禁用[内置 Tailscale](/linux/remote-access#built-in-tailscale)，以及 `tailnet://` 和 `tailnet-serve://` 监听器。此项不会阻止[配对](/security/privacy#pairing)，尽管配对的中继服务同样使用 Tailscale。 |
| `allow_anonymous`     | 设为 `false` 时，禁用所有[明文 TCP 监听器](/linux/remote-access#plain-http)，以及 `--allow-anonymous` 选项本身。 |
| `allow_pairing`       | 设为 `false` 时，禁用将其他设备与 Rex 配对。 |
| `websocket_origins`   | 服务端通过 `--websocket-origin-pattern` 允许的唯一来源（origin）模式列表。空列表表示不允许任何来源。 |
| `minimum_version`     | 允许启用远程功能的最早 Rex 版本，例如 `"1.1.0"`。更早的版本或开发构建版本将禁用所有远程功能。 |

将任意 `allow_` 开头的键设为 `true`，与省略该键效果相同。它无法重新开启其他位置已禁用的功能；如果多个查找路径中都存在策略，Rex 会将它们合并，并取最严格的交集。

如果只想禁用部分功能，请省略 `allow_remote_access`，仅设置需要禁用的键。以下策略禁用了 Tailscale 和配对，但仍允许用户在 VPN 上使用明文 HTTP 监听器：

```jsonc
{
  "version": 1,
  "managed_by": "Example Corp",
  "allow_tailscale": false,
  "allow_pairing": false,
}
```

`websocket_origins` 会将服务端收到的每个模式与列表中的条目按文本进行不区分大小写的精确比较。例如，`*.example.com` 只有在列表本身包含 `*.example.com` 时才会被允许，而不会因为列表包含另一个能匹配相同站点的模式而被放行。

Rex 会忽略无法识别的键，同时 `rex server device-policy` 会对此显示警告。因此，为新版 Rex 编写的策略仍然适用于旧版 Rex。但已知键的值类型错误则不同：Rex 无法判断你的真实意图，因此会将该策略视为无效。详见[策略位置](#policy-location)。

## 策略位置 {#policy-location}

| 系统    | 位置 |
| ------- | ---- |
| macOS   | `/Library/Application Support/rex/device-policy.jsonc` |
| macOS   | 在域 `com.superlogical.rex` 中设置 `RexDevicePolicy` 的[配置描述文件](#macos) |
| Linux   | `/etc/rex/device-policy.jsonc` |
| FreeBSD | `/usr/local/etc/rex/device-policy.jsonc` |
| Windows | `C:\Program Files\Rex\device-policy.jsonc` |
| Windows | 位于 `HKLM\SOFTWARE\Policies\Superlogical\Rex` 下的[注册表值](#windows) `RexDevicePolicy` |

所有位置均采用相同的文本格式：带注释的 JSON 文本。

**只有管理员才能对策略拥有写入权限。** 如果发现其他任何人可能写入过该文件，Rex 会拒绝读取该文件，并出于安全考虑禁用所有远程功能：

- 在 macOS、Linux 和 FreeBSD 上，策略文件及其所在目录必须归 root 所有，且组和其他用户均不可写入。策略文件不能是符号链接。
- 在 Windows 上，策略文件及其所在文件夹必须归 Administrators、SYSTEM 或 TrustedInstaller 所有，且其他任何账户均不可写入。复制到 `C:\Program Files` 中的文件默认已具备正确的权限。注册表键遵循相同的规则。

在 Mac 上，Rex 仅读取配置描述文件中的强制值，绝不会读取 `defaults write` 写入的值，也绝不会读取 `HKEY_CURRENT_USER` 下的注册表键，因为普通用户可以修改这些位置。没有任何 CLI 参数、环境变量或配置项可以让 Rex 改用其他策略或禁用策略。

当多个位置都存在策略时，Rex 会对每个键采用最严格的值。

**策略无效或权限不当（普通用户可写）时，所有受策略控制的功能都会被强制禁用。** 出于安全考虑，在发生配置错误或文件被篡改的情况下，由于 Rex 无法确认真实意图，它会禁用所有受策略控制的功能。

## macOS

在 Mac 上，你可以通过移动设备管理（MDM）服务下发配置描述文件来代替策略文件。该描述文件在偏好设置域 `com.superlogical.rex` 中设置键 `RexDevicePolicy`。

**该值必须是包含整个策略的单个字符串。** 它不是键值字典。如果 MDM 服务通过键值表单构建配置描述文件，请在域 `com.superlogical.rex` 中添加类型为 String 的键 `RexDevicePolicy`，并将整个策略文本粘贴为它的值。

请为整台 Mac 配置描述文件。仅针对单个用户的描述文件不会应用于以其他用户身份运行的 Rex。

## Windows

在 Windows 上，你可以使用任何能够写入注册表值的工具，在 `HKLM\SOFTWARE\Policies\Superlogical\Rex` 中设置注册表值 `RexDevicePolicy` 来代替策略文件。该值为整个策略文本，类型可以是 `REG_SZ`，也可以是每行一个字符串的 `REG_MULTI_SZ`。

**请勿在 `REG_MULTI_SZ` 中包含空行。** 该值会在遇到第一个空字符串时终止，导致 Rex 只能读取空行之前的内容。

## NixOS

在 NixOS 上，请使用 `programs.rex.devicePolicy` 设置策略，而不要手动写入文件。每个属性对应策略中的一个键，该模块会自动添加 `version = 1`：

```nix
{
  imports = [ rex.nixosModules.rex ];

  programs.rex.devicePolicy = {
    managed_by = "Example Corp";
    allow_remote_access = false;
    websocket_origins = [ ];
  };
}
```

该模块会写入 `/etc/rex/device-policy.jsonc`。此选项位于 `programs.rex` 下，无需开启 `services.rex.enable` 即可生效，因为设备策略适用于机器上的每一个 Rex，而不仅仅是共享服务端。

**请勿使用 `environment.etc` 写入该文件。** 默认情况下，它会创建一个指向 Nix store 的符号链接，而 Rex 会拒绝符号链接形式的策略文件，并禁用所有远程功能。`programs.rex.devicePolicy` 选项会写入由 root 拥有的真实文件。详见 [NixOS 模块](/linux/installation#the-nixos-module)。

## 查看策略 {#viewing-the-policy}

`rex server device-policy` 会读取当前机器上的策略，并显示它禁用了哪些功能。该命令无需启动服务端，也无需管理员权限：

```sh
rex server device-policy
```

在注册表中存有上述策略的 Windows 电脑上，它会输出：

```
policy: managed by Example Corp
remote access: locked: allow_remote_access is false in the device policy at HKLM\SOFTWARE\Policies\Superlogical\Rex\RexDevicePolicy
tailscale: locked: allow_remote_access is false in the device policy at HKLM\SOFTWARE\Policies\Superlogical\Rex\RexDevicePolicy
anonymous listeners: locked: allow_remote_access is false in the device policy at HKLM\SOFTWARE\Policies\Superlogical\Rex\RexDevicePolicy
pairing: locked: allow_remote_access is false in the device policy at HKLM\SOFTWARE\Policies\Superlogical\Rex\RexDevicePolicy
websocket origins: none: websocket_origins limits browser origins in the device policy at HKLM\SOFTWARE\Policies\Superlogical\Rex\RexDevicePolicy
store: file C:\Program Files\Rex\device-policy.jsonc: absent
store: registry HKLM\SOFTWARE\Policies\Superlogical\Rex\RexDevicePolicy: valid
```

每项功能要么显示 `allowed`，要么显示 `locked` 并附上禁用它的键及来源位置。每一行 `store` 代表一个 Rex 会检查的位置及其状态：

| 状态        | 含义 |
| ----------- | ---- |
| `absent`    | 此处没有策略 |
| `valid`     | Rex 正在应用的有效策略 |
| `untrusted` | Rex 无法读取或信任的策略，并附带原因。所有远程功能均已禁用。 |

在 Mac 上，配置描述文件也是一个存储位置（store）。如果 Rex 能够判断设置该描述文件的范围，对应行末尾会附加 `(whole Mac)` 或 `(this user only)`。没有配置任何策略的机器会输出：

```
policy: none
remote access: allowed
tailscale: allowed
anonymous listeners: allowed
pairing: allowed
websocket origins: any
store: file /Library/Application Support/rex/device-policy.jsonc: absent
store: profile com.superlogical.rex:RexDevicePolicy: absent
```

如果任一存储位置的状态为 `untrusted`，该命令以退出状态码 1 退出，否则返回 0，便于安装脚本校验配置结果。添加 `--json` 可输出相同信息的 JSON 格式，包含每个存储位置中的原始策略。

该命令读取的是当前的策略状态。已经在运行的服务端可能仍保留着修改策略前开启的监听器。详见[修改策略](#changing-the-policy)。

## 错误与警告 {#errors-and-warnings}

当用户请求的操作被策略禁用时，Rex 会明确提示被禁用的功能、原因以及该策略的管理方。例如，尝试开启 Tailscale 时会输出：

```
Error: Tailscale is turned off by the device policy that Example Corp manages on this machine: allow_remote_access is false in the device policy at HKLM\SOFTWARE\Policies\Superlogical\Rex\RexDevicePolicy.
Only an administrator of this machine can change its device policy, so ask whoever manages it. To see the policy, run 'rex server device-policy' on this machine.
```

如果服务端启动时携带了被策略禁用的选项，它仍会忽略这些选项并继续启动，同时 `rex server start` 会针对每个被忽略的选项打印警告：

```
Rex server running at npipe:////./pipe/rex-S-1-5-21-252691359-3695394007-362392139-1000 (pid 11344)
warning: the device policy turned off --allow-anonymous: allow_remote_access is false in the device policy at HKLM\SOFTWARE\Policies\Superlogical\Rex\RexDevicePolicy
warning: the device policy turned off --extra-listen http://127.0.0.1:7297: allow_remote_access is false in the device policy at HKLM\SOFTWARE\Policies\Superlogical\Rex\RexDevicePolicy
```

在后台启动的服务端（例如系统服务）会将相同内容写入日志。详见 [Windows 日志](/windows/running#logs)和[共享服务端日志](/linux/shared-server#logs)。

唯一会导致服务端无法启动的情况是：策略禁用了明文 TCP 监听器，但 `--listen` 指定了 TCP 地址，因为此时服务端没有任何可用的监听地址。报错信息会提示你改用 Unix 套接字或命名管道。

**除了管理员外，任何人都无法修改设备策略。** 如果你需要使用被禁用的功能，请联系管理该机器的人员。运行 `rex server device-policy` 可查看当前策略内容。

## 修改策略 {#changing-the-policy}

Rex 每次检查策略时都会重新读取，不会进行缓存，因此能够立即感知变更。正在运行的服务端会如何响应变更，取决于具体功能：

| 变更内容                                  | 生效时机 |
| ----------------------------------------- | -------- |
| 开启 Tailscale 或配对                     | 立即生效。服务端会在每次请求时检查策略。 |
| 正在运行的 Tailscale 节点或配对服务       | 约一分钟内。服务端每分钟检查一次并将其停止。 |
| 启动时的监听器与 `--tailscale`            | 服务端下次启动时 |
| `websocket_origins`                       | 服务端下次启动时 |

**运行中的服务端会保留已开启的监听器。** 在策略修改前打开的 TCP、`tailnet://` 或 `tailnet-serve://` 监听器会继续提供服务，直到服务端重启。如需让新策略立即作用于监听器，请重启该机器上的所有服务端，例如使用 `rex server stop`，或重启对应的系统服务。[登录服务端](/linux/login-server)的工作方式相同。

当策略禁用正在运行的 Tailscale 节点时，该节点会以与 `rex server tailscale off` 相同的方式停止。它会保留登录状态，但通过它的所有连接都会中断。服务端日志会记录原因：

```
2026/12/07 15:17:05 WARN  the device policy turned off something that was running command="rex server run" item=Tailscale setting=allow_tailscale reason="allow_remote_access is false in the device policy at HKLM\SOFTWARE\Policies\Superlogical\Rex\RexDevicePolicy" managed_by="Example Corp"
```

**即使策略重新允许 Tailscale，它也会保持关闭状态**，直到有人通过 `rex server tailscale on` 手动开启，或使用 `--tailscale` 重启服务端。配对功能则会自动恢复：已配对的设备仍保留在列表中，在策略重新允许配对后约两分钟内，服务端就会恢复对它们的服务。
