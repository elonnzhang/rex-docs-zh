---
title: "安装指南"
canonical_url: https://www.superlogical.com/rex/docs/installation
---

<script setup>
import { withBase } from 'vitepress'
</script>

# 安装指南

**Rex for macOS、iOS 以及 Linux、FreeBSD 和 Windows 服务端已向所有用户开放。Rex for Windows 客户端目前处于内测阶段，面向 Rex Discord 社区成员提供。**

我们正在开发面向 Linux 的 Rex 客户端，目前尚未发布。

## macOS {#macos}

<div class="rex-download-card">
  <img :src="withBase('/rex-app-icon.png')" alt="Rex" />
  <div class="rex-download-info">
    <div class="rex-download-title">Rex for macOS</div>
    <div class="rex-download-meta">版本 1.0.2 · 需要 macOS 15 或更高版本</div>
  </div>
  <div class="rex-download-actions">
    <a class="rex-download-btn" href="https://blob.superlogical.com/download/rex-app/stable/latest.dmg">下载</a>
  </div>
</div>

## iOS {#ios}

<div class="rex-download-card">
  <img :src="withBase('/rex-app-icon.png')" alt="Rex" />
  <div class="rex-download-info">
    <div class="rex-download-title">Rex for iPhone and iPad</div>
    <div class="rex-download-meta">需要 iOS 26 或更高版本</div>
  </div>
  <div class="rex-download-actions">
    <a class="rex-download-btn" href="https://apps.apple.com/us/app/rex-by-superlogical/id6813649254" target="_blank" rel="noreferrer">App Store ↗</a>
  </div>
</div>

## Windows {#windows}

<div class="rex-download-card">
  <img :src="withBase('/rex-icon-windows.png')" alt="Windows" class="windows-icon" />
  <div class="rex-download-info">
    <div class="rex-download-title">Rex for Windows</div>
    <div class="rex-download-meta">目前在 Rex Discord 社区内测中</div>
  </div>
  <div class="rex-download-actions">
    <a class="rex-download-btn-secondary" :href="withBase('/community/discord')">加入 Discord</a>
  </div>
</div>

要获取 Rex for Windows 内测版，请前往 [Rex Discord 社区](/community/discord)。

## Linux <span class="api-tag">仅服务端</span> {#linux}

参阅完整说明：[Linux 安装文档](/linux/installation)。

```sh
curl -fsSL https://pkgs.superlogical.com/rex/install.sh | sh
```

该脚本会将 Rex 仓库添加到你的系统包管理器并安装 Rex，后续更新会随系统更新一并送达。如需手动配置仓库或使用 Nix 安装，请参阅[在 Linux 上安装](/linux/installation#install)。

## FreeBSD <span class="api-tag">仅服务端</span> {#freebsd}

参阅完整说明：[FreeBSD 安装文档](/freebsd/installation)。

```sh
fetch -o - https://pkgs.superlogical.com/rex/install.sh | sh
```

请以 root 身份运行此命令。它会将 Rex 仓库添加到 `pkg` 并安装 Rex，之后可通过 `pkg upgrade` 进行更新。如需手动配置仓库，请参阅[在 FreeBSD 上安装](/freebsd/installation#install)。

## Windows <span class="api-tag">仅服务端</span> {#windows-server}

参阅完整说明：[Windows 安装文档](/windows/installation)。

::: code-group

```powershell [WinGet (MSI)]
winget source add --name rex --arg https://pkgs.superlogical.com/rex/winget --type Microsoft.Rest --explicit
winget install Superlogical.RexServer --source rex --installer-type msi
```

```powershell [WinGet]
winget source add --name rex --arg https://pkgs.superlogical.com/rex/winget --type Microsoft.Rest --explicit
winget install Superlogical.RexServer --source rex
```

:::

以上命令通过 WinGet 安装 Rex 服务端。如需下载独立安装包或了解配置细节，请参阅[Windows 安装文档](/windows/installation)。
