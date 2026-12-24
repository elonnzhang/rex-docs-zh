#!/usr/bin/env node
/**
 * Render a Simplified Chinese Markdown PR/Issue body from a sync report JSON
 * produced by `scripts/sync-upstream.mjs --report <path>`.
 *
 * Usage:
 *   node scripts/format-sync-pr.mjs --report /tmp/sync-report.json [--base main] [--branch sync/upstream] [--out /tmp/sync-body.md]
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function parseArgs(argv) {
  const opts = {
    report: null,
    base: 'main',
    branch: 'sync/upstream',
    out: null,
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--report') {
      opts.report = argv[++i];
    } else if (arg === '--base') {
      opts.base = argv[++i];
    } else if (arg === '--branch') {
      opts.branch = argv[++i];
    } else if (arg === '--out') {
      opts.out = argv[++i];
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }
  if (!opts.report) {
    throw new Error('Missing required flag: --report <path>');
  }
  return opts;
}

function getDiffNumstat(baseRef) {
  const stats = new Map();
  try {
    const out = execFileSync(
      'git',
      ['diff', '--numstat', baseRef, '--', 'upstream/', 'docs/public/'],
      { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }
    );
    for (const line of out.split(/\r?\n/)) {
      if (!line.trim()) continue;
      const parts = line.split('\t');
      if (parts.length < 3) continue;
      const [added, deleted, filePath] = parts;
      stats.set(filePath, {
        added: added === '-' ? null : Number(added),
        deleted: deleted === '-' ? null : Number(deleted),
      });
    }
  } catch {
    // Graceful fallback when base ref is unavailable or running against a mock report
  }
  return stats;
}

function formatLineStats(stat, oldLines, newLines) {
  if (stat && stat.added !== null && stat.deleted !== null) {
    return `\`+${stat.added} / -${stat.deleted}\``;
  }
  if (typeof oldLines === 'number' && typeof newLines === 'number') {
    const delta = newLines - oldLines;
    const sign = delta > 0 ? '+' : '';
    return `${oldLines} → ${newLines} 行（${sign}${delta}）`;
  }
  return '-';
}

function escapeCell(value) {
  return String(value ?? '').replace(/\|/g, '\\|');
}

function buildMarkdown(report, opts, numstat) {
  const added = report.pages?.added || [];
  const modified = report.pages?.modified || [];
  const removed = report.pages?.removed || [];
  const dataChanged = report.dataChanged || {};
  const assetsChanged = report.assetsChanged || [];

  const dataItems = [];
  if (dataChanged.installData) {
    dataItems.push(
      '- `upstream/install-data.json`（请检查 `docs/installation.md`、`docs/linux/installation.md`、`docs/freebsd/installation.md`、`docs/windows/installation.md`）'
    );
  }
  if (dataChanged.mcpTabs) {
    dataItems.push(
      '- `upstream/mcp-tabs.json`（请检查 `docs/community/community-mcp.md`）'
    );
  }
  if (dataChanged.llmsTxt) {
    dataItems.push('- `upstream/llms.txt`（上游文档索引有变动）');
  }

  const lines = [];
  lines.push('## 上游文档同步摘要');
  lines.push('');
  lines.push('- **上游来源**：https://www.superlogical.com/rex/docs/');
  lines.push(`- **检查时间**：\`${report.checkedAt}\``);
  if (report.previousSyncedAt) {
    lines.push(`- **上次同步**：\`${report.previousSyncedAt}\``);
  }
  lines.push(`- **同步分支**：\`${opts.branch}\` → \`${opts.base}\``);
  lines.push(`- **当前上游页数**：${report.pageCount ?? '-'}`);
  lines.push(
    `- **变动统计**：新增 **${added.length}** 篇 · 修改 **${modified.length}** 篇 · 删除 **${removed.length}** 篇 · 数据快照 **${dataItems.length}** 项 · 图标资源 **${assetsChanged.length}** 项`
  );
  lines.push('');
  lines.push(
    '> [!NOTE]\n> 此 PR 由 GitHub Actions 每 12 小时定时任务自动创建/更新，**仅同步 `upstream/` 原文快照与 `docs/public/` 静态资源**，不会改动已翻译的中文 `docs/`。完成中文翻译并通过校验后再合并到 `main`。'
  );
  lines.push('');

  if (added.length > 0) {
    lines.push(`### 新增页面 (${added.length})`);
    lines.push('');
    lines.push('| 页面路径 | 上游标题 | 行数 | 待新增译文 | 上游原文 |');
    lines.push('| --- | --- | --- | --- | --- |');
    for (const p of added) {
      lines.push(
        `| \`${escapeCell(p.path)}\` | ${escapeCell(p.title)} | ${p.lines ?? '-'} | \`docs/${escapeCell(p.path)}.md\` | [查看原文 ↗](${p.canonicalUrl}) |`
      );
    }
    lines.push('');
    lines.push('> 提示：新增页面后请同步更新 `docs/.vitepress/config.mts` 中的侧边栏导航。');
    lines.push('');
  }

  if (modified.length > 0) {
    lines.push(`### 修改页面 (${modified.length})`);
    lines.push('');
    lines.push('| 页面路径 | 上游标题 | 行数变动 | 待更新译文 | 上游原文 |');
    lines.push('| --- | --- | --- | --- | --- |');
    for (const p of modified) {
      const stat = numstat.get(`upstream/docs/${p.path}.md`);
      lines.push(
        `| \`${escapeCell(p.path)}\` | ${escapeCell(p.title)} | ${formatLineStats(stat, p.oldLines, p.newLines)} | \`docs/${escapeCell(p.path)}.md\` | [查看原文 ↗](${p.canonicalUrl}) |`
      );
    }
    lines.push('');
  }

  if (removed.length > 0) {
    lines.push(`### 删除页面 (${removed.length})`);
    lines.push('');
    lines.push('| 页面路径 | 上游标题 | 待检查译文 |');
    lines.push('| --- | --- | --- |');
    for (const p of removed) {
      lines.push(
        `| \`${escapeCell(p.path)}\` | ${escapeCell(p.title)} | \`docs/${escapeCell(p.path)}.md\` |`
      );
    }
    lines.push('');
    lines.push(
      '> 提示：请评估是否删除对应中文页面、更新 `docs/.vitepress/config.mts` 侧边栏，并检查站内断链。'
    );
    lines.push('');
  }

  if (dataItems.length > 0 || assetsChanged.length > 0) {
    lines.push('### 结构化数据与静态资源变动');
    lines.push('');
    for (const item of dataItems) {
      lines.push(item);
    }
    for (const asset of assetsChanged) {
      lines.push(`- \`docs/public/${asset}\`（已自动更新为上游最新资源）`);
    }
    lines.push('');
  }

  lines.push('### 后续翻译与合并清单');
  lines.push('');
  lines.push('- [ ] 对照 `upstream/docs/` diff 翻译/更新上方列出的 `docs/` 页面');
  if (added.length > 0 || removed.length > 0) {
    lines.push('- [ ] 更新 `docs/.vitepress/config.mts` 侧边栏（如有增删页面）');
  }
  if (dataChanged.installData || dataChanged.mcpTabs) {
    lines.push('- [ ] 核对并同步安装命令 / MCP 命令快照中的变动');
  }
  lines.push('- [ ] 运行 `npm run verify` 确认结构与站内链接校验通过');
  lines.push('- [ ] 运行 `BASE_URL=/rex-docs-zh/ npm run docs:build` 确认构建通过');
  lines.push('- [ ] 合并本 PR 到 `main`，自动触发 GitHub Pages 部署');
  lines.push('');
  lines.push('### 会话 / Swarm 快捷处理提示');
  lines.push('');
  lines.push('你可以直接把本 PR 链接发回 Antigravity 会话（或使用 `/swarm` 并行翻译），例如：');
  lines.push('');
  lines.push('```text');
  lines.push(
    `检出 ${opts.branch} 分支，对照 upstream/ 的 git diff 同步翻译本次变动的中文 docs/，运行 npm run verify 和 BASE_URL=/rex-docs-zh/ npm run docs:build，通过后推送到 ${opts.branch}。`
  );
  lines.push('```');
  lines.push('');

  return lines.join('\n');
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const raw = await fs.readFile(path.resolve(opts.report), 'utf8');
  const report = JSON.parse(raw);
  const numstat = getDiffNumstat(opts.base);
  const markdown = buildMarkdown(report, opts, numstat);

  if (opts.out) {
    const outPath = path.resolve(opts.out);
    await fs.mkdir(path.dirname(outPath), { recursive: true });
    await fs.writeFile(outPath, markdown, 'utf8');
  } else {
    process.stdout.write(markdown);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
