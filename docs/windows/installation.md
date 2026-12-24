---
title: "在 Windows 上安装"
canonical_url: https://www.superlogical.com/rex/docs/windows/installation
---

# 在 Windows 上安装

Rex 可以在 Windows 上作为服务端运行，以便客户端将其作为远程主机访问。

在 Windows 上，每个服务端都是以你自己账户运行的个人服务端。你可以按照[在 Windows 上运行](/windows/running)中的说明，将 Rex 服务端配置为开机自启或登录时启动。[服务端模式](/linux/server-modes)、[共享服务端](/linux/shared-server)和[登录服务端](/linux/login-server) *不适用于 Windows*。

## 系统要求 {#system-requirements}

| 要求 | 支持范围 |
| --- | --- |
| 发行版本 | Windows 10 1809 或更高版本 |
| 架构 | 支持 SSE4.2 的 x86-64、ARM64 |
| 软件包 | WinGet、MSI 或 Zip |

## 安装 {#install}

Rex 尚未进行代码签名，因此 Windows 可能会提示发布者未知。

所有安装方式都会安装 `rex.exe` 并将其加入 `PATH`，但<strong>不会自动启动服务端或安装 Windows 服务。</strong>安装完成后，你需要手动运行 `rex server install` 来完成该操作。

请选择一种方式安装 Rex。推荐使用 WinGet (MSI)。

<span id="winget-msi"></span><span id="winget"></span><span id="msi"></span><span id="zip"></span>

::: code-group

```powershell [WinGet (MSI)]
winget source add --name rex --arg https://pkgs.superlogical.com/rex/winget --type Microsoft.Rest --explicit
winget install Superlogical.RexServer --source rex --installer-type msi
```

```powershell [WinGet]
winget source add --name rex --arg https://pkgs.superlogical.com/rex/winget --type Microsoft.Rest --explicit
winget install Superlogical.RexServer --source rex
```

<div class="language-text" data-title="MSI">
<p>下载 <a href="https://blob.superlogical.com/download/rex/stable/fd6318a2a8b1aeb29f554dc25d55aaaa8febbdb0/rex-windows-amd64.msi">rex-windows-amd64.msi</a>（版本 1.0.1），然后运行安装程序。</p>
</div>

<div class="language-text" data-title="Zip">
<ul>
<li><a href="https://blob.superlogical.com/download/rex/stable/latest/rex-windows-amd64.zip">rex-windows-amd64.zip</a>（x86-64）</li>
<li><a href="https://blob.superlogical.com/download/rex/stable/latest/rex-windows-arm64.zip">rex-windows-arm64.zip</a>（ARM64）</li>
</ul>
</div>

:::

**WinGet (MSI) / WinGet**：添加 Rex 的 WinGet 软件源需要管理员权限，因此请在使用**以管理员身份运行**打开的终端中执行第一行命令。

**MSI**：MSI 会为所有账户将 Rex 安装到 `%ProgramFiles%\Rex Server`，并将该目录添加到系统 `PATH`。此操作需要管理员权限。

上方下载链接提供的是 x86-64 MSI。在 ARM64 设备上，请使用 [WinGet (MSI)](#winget-msi) 或 [zip](#zip)。打开 MSI 即可运行安装向导，也可以在使用**以管理员身份运行**打开的终端中执行静默安装：

```powershell
msiexec /i rex-windows-amd64.msi /qn
```

如需安装到 `%ProgramFiles%\Rex Server` 以外的位置，请添加参数 `INSTALLDIR="D:\Tools\Rex Server"`。

**Zip**：zip 压缩包包含 Rex 的全部文件，但不带安装程序。请下载适合你机器的最新版本：

- [rex-windows-amd64.zip](https://blob.superlogical.com/download/rex/stable/latest/rex-windows-amd64.zip)（x86-64）
- [rex-windows-arm64.zip](https://blob.superlogical.com/download/rex/stable/latest/rex-windows-arm64.zip)（ARM64）

如果使用 Zip，请自行将其移动到合适的位置，并将 `rex.exe` 所在目录添加到 `PATH`。

安装完成后，`rex` 会位于你的 `PATH` 中。`PATH` 的变更仅对新打开的终端生效，因此请新开一个终端进行验证。

## 发布通道 {#channels}

Rex 在三个通道上发布版本，每个通道都有独立的 WinGet 软件包：

| 通道 | 软件包 | 内容 |
| --- | --- | --- |
| `stable` | `Superlogical.RexServer` | 已打标签的稳定发布版本 |
| `preview` | `Superlogical.RexServer.Preview` | 下一版本的带标签预览版 |
| `snapshot` | `Superlogical.RexServer.Snapshot` | 开发构建版本 |

上述安装命令默认使用 `stable`。

要切换通道，请先按照[卸载 Rex](#removing-rex) 中的步骤移除当前软件包，然后使用 `--source rex` 安装目标通道的软件包。

## 软件包内容 {#package-contents}

所有软件包包含相同的文件集合：

| 文件 | 说明 |
| --- | --- |
| `rex.exe` | 服务端与 CLI 合二为一的可执行文件 |
| `OpenConsole.exe` | 来自 Windows Terminal 的控制台宿主 |
| `LICENSE-OpenConsole.txt` | `OpenConsole.exe` 的许可证 |

不同安装方式会将它们放到各自的目录中：

- **WinGet (MSI)** 和 **MSI** 会将它们安装到 `%ProgramFiles%\Rex Server`，并添加到系统 `PATH`。
- **WinGet** 会将它们放到 `%LocalAppData%\Microsoft\WinGet\Packages` 下名称以 `Superlogical.RexServer_` 开头的目录中，并添加到你的用户 `PATH`。
- **Zip** 会将它们保留在你解压的目录中，请自行将该目录添加到用户 `PATH`。

## 卸载 Rex {#removing-rex}

<strong>卸载软件包之前，请先运行 <code>rex server uninstall</code>。</strong>否则，由 `rex server install` 创建的 Windows 服务或登录自启项仍会指向已被删除的 `rex.exe`。移除服务需要在使用**以管理员身份运行**打开的终端中执行。

卸载软件包不会停止正在运行的服务端，因此请先用 `rex server stop` 将其停止，然后再移除软件包。对于 zip 版本，请在普通终端中执行以下命令，因为 WinGet 不会在**以管理员身份运行**打开的终端中卸载它：

```powershell
winget uninstall --id Superlogical.RexServer --source rex
```

如果是你自行安装的 MSI，请改为在**添加或删除程序**中卸载 "Rex Server"。

对于 zip 版本，请删除其目录，并将其从用户 `PATH` 中移除。

WinGet 会把已删除的 zip 目录继续留在你的用户 `PATH` 中，你可以手动将其从 `PATH` 中清理掉。

你的配置文件 `%AppData%\rex\init.lua` 以及位于 `%LocalAppData%\rex` 的状态和日志会被保留。如需彻底清除 Rex 的所有痕迹，请手动删除它们。
