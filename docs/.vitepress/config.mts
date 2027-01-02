import { defineConfig } from 'vitepress'
import { rexDarkTheme, rexLightTheme } from './rex-shiki-themes'

const base = process.env.BASE_URL || '/'

export default defineConfig({
  lang: 'zh-CN',
  title: 'Rex 中文文档',
  description: 'Rex 终端复用器官方文档中文镜像 — 基于 libghostty 核心的原生终端与持久化会话复用器',
  base,
  cleanUrls: true,
  ignoreDeadLinks: false,
  lastUpdated: false,

  head: [
    ['link', { rel: 'icon', type: 'image/png', href: `${base}favicon.png` }],
    ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: `${base}apple-touch-icon.png` }],
    ['meta', { name: 'theme-color', content: '#f5f5f4', media: '(prefers-color-scheme: light)' }],
    ['meta', { name: 'theme-color', content: '#10120f', media: '(prefers-color-scheme: dark)' }],
  ],

  markdown: {
    theme: {
      light: rexLightTheme,
      dark: rexDarkTheme,
    },
    container: {
      tipLabel: '提示',
      warningLabel: '注意',
      dangerLabel: '警告',
      infoLabel: '说明',
      detailsLabel: '详细信息',
    },
    config(md) {
      const defaultTableOpen =
        md.renderer.rules.table_open ||
        ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options))
      const defaultTableClose =
        md.renderer.rules.table_close ||
        ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options))

      md.renderer.rules.table_open = (tokens, idx, options, env, self) => {
        return `<div class="table-panel">${defaultTableOpen(tokens, idx, options, env, self)}`
      }
      md.renderer.rules.table_close = (tokens, idx, options, env, self) => {
        return `${defaultTableClose(tokens, idx, options, env, self)}</div>`
      }
    },
  },

  themeConfig: {
    logo: '/Icon.webp',
    siteTitle: 'Rex',

    nav: [
      { text: '更新日志', link: 'https://www.superlogical.com/rex/changelog' },
      { text: '动态', link: 'https://www.superlogical.com/updates' },
      { text: '文档', link: '/what-is-rex' },
      { text: '下载', link: 'https://www.superlogical.com/rex/download' },
    ],

    sidebar: [
      {
        text: '',
        items: [
          { text: '什么是 Rex', link: '/what-is-rex' },
          { text: '安装指南', link: '/installation' },
        ],
      },
      {
        text: '功能特性',
        items: [
          { text: '会话恢复', link: '/features/session-restore' },
        ],
      },
      {
        text: '自定义配置',
        items: [
          { text: '配置文件', link: '/customize/config' },
          { text: '快捷键', link: '/customize/keyboard-shortcuts' },
          { text: '按键序列', link: '/customize/key-sequences' },
          { text: '按键模式', link: '/customize/key-modes' },
          { text: '恢复规则', link: '/customize/resume-rules' },
          { text: '自定义动作', link: '/customize/actions' },
          { text: '自定义界面', link: '/customize/custom-ui' },
        ],
      },
      {
        text: '自动化',
        items: [
          { text: '命令行工具 (CLI)', link: '/automate/cli' },
          { text: 'AI 智能体 (Agents)', link: '/automate/agent-skill' },
          { text: 'Lua 脚本', link: '/automate/lua-scripts' },
          { text: 'Lua 事件', link: '/automate/lua-events' },
          { text: 'Shell 脚本', link: '/automate/shell-scripting' },
          { text: '服务端 API', link: '/automate/server-api' },
        ],
      },
      {
        text: '为 Rex 开发',
        items: [
          { text: '程序状态协议', link: '/build/program-status' },
          { text: '程序恢复协议', link: '/build/program-resume' },
        ],
      },
      {
        text: '服务端',
        items: [
          { text: 'Linux 安装', link: '/linux/installation' },
          { text: 'FreeBSD 安装', link: '/freebsd/installation' },
          { text: 'Windows 安装', link: '/windows/installation' },
          { text: '在 Windows 上运行', link: '/windows/running' },
          { text: '服务端模式', link: '/linux/server-modes' },
          { text: '共享服务端', link: '/linux/shared-server' },
          { text: '登录服务端', link: '/linux/login-server' },
          { text: '远程访问', link: '/linux/remote-access' },
          { text: '升级指南', link: '/linux/upgrading' },
        ],
      },
      {
        text: '参考手册',
        items: [
          { text: 'CLI 命令参考', link: '/reference/cli' },
          { text: '服务端 API 方法', link: '/reference/api' },
          { text: 'Mac 动作列表', link: '/reference/mac-actions' },
          { text: 'Mac 设置参考', link: '/reference/mac-settings' },
          { text: 'iOS 动作列表', link: '/reference/ios-actions' },
          { text: 'iOS 设置参考', link: '/reference/ios-settings' },
          { text: 'Windows 动作列表', link: '/reference/windows-actions' },
          { text: 'Windows 设置参考', link: '/reference/windows-settings' },
          { text: 'Rex Lua API', link: '/reference/lua' },
          { text: '事件参考', link: '/reference/events' },
        ],
      },
      {
        text: '安全与隐私',
        items: [
          { text: '隐私与遥测', link: '/security/privacy' },
          { text: '在工作中使用 Rex', link: '/security/adopt-rex-at-work' },
          { text: '后量子密码学 (PQC)', link: '/security/post-quantum' },
        ],
      },
      {
        text: '社区',
        items: [
          { text: 'Discord 社区', link: '/community/discord' },
          { text: '社区 MCP', link: '/community/community-mcp' },
        ],
      },
    ],

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索',
            buttonAriaLabel: '搜索文档',
          },
          modal: {
            noResultsText: '未找到相关结果',
            resetButtonTitle: '清除搜索条件',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭',
            },
          },
        },
      },
    },

    outline: {
      level: [2, 3],
      label: '本页目录',
    },

    docFooter: {
      prev: '上一页',
      next: '下一页',
    },

    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    sidebarMenuLabel: '目录',
    returnToTopLabel: '返回顶部',
    langMenuLabel: '切换语言',

    socialLinks: [
      { icon: 'github', link: 'https://github.com/elonnzhang/rex-docs-zh' },
    ],

    footer: {
      message: '本站点为 <a href="https://www.superlogical.com/rex/docs/" target="_blank" rel="noreferrer">Rex 官方文档</a> 的非官方简体中文镜像。',
      copyright: '文档内容版权归 Superlogical 所有 · 镜像仓库采用 MIT 协议',
    },
  },
})
