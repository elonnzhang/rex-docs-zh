#!/usr/bin/env node
/**
 * Sync upstream Rex documentation from https://www.superlogical.com/rex/docs/
 *
 * Usage:
 *   node scripts/sync-upstream.mjs                     # Fetch and update upstream/ and docs/public/ (idempotent)
 *   node scripts/sync-upstream.mjs --force             # Force rewriting files and manifest.json even if unchanged
 *   node scripts/sync-upstream.mjs --check             # Compare live upstream snapshots vs local repo (exit 0/1)
 *   node scripts/sync-upstream.mjs --report <path>     # Write structured JSON change report to <path>
 */

import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const BASE_URL = 'https://www.superlogical.com/rex/docs';
const UPSTREAM_DIR = path.join(ROOT, 'upstream');
const UPSTREAM_DOCS_DIR = path.join(UPSTREAM_DIR, 'docs');
const PUBLIC_DIR = path.join(ROOT, 'docs', 'public');
const MANIFEST_PATH = path.join(UPSTREAM_DIR, 'manifest.json');

const INSTALL_DATA_PAGES = [
  'installation',
  'linux/installation',
  'freebsd/installation',
  'windows/installation',
];

const ASSETS = [
  'favicon.png',
  'apple-touch-icon.png',
  'rex-app-icon.png',
  'rex-icon-windows.png',
  'Icon.webp',
  'Icon@2x.webp',
  'Icon@3x.webp',
];

const args = process.argv.slice(2);
const isCheckMode = args.includes('--check');
const isForceMode = args.includes('--force');
const reportArgIdx = args.indexOf('--report');
const reportPath = reportArgIdx !== -1 ? args[reportArgIdx + 1] : null;
if (reportArgIdx !== -1 && (!reportPath || reportPath.startsWith('--'))) {
  throw new Error('Missing file path after --report');
}

function sha256(content) {
  const hash = crypto.createHash('sha256');
  if (Buffer.isBuffer(content)) {
    hash.update(content);
  } else {
    hash.update(content, 'utf8');
  }
  return hash.digest('hex');
}

async function readTextIfExists(filePath) {
  try {
    return await fs.readFile(filePath, 'utf8');
  } catch (err) {
    if (err.code === 'ENOENT') return null;
    throw err;
  }
}

async function readBufferIfExists(filePath) {
  try {
    return await fs.readFile(filePath);
  } catch (err) {
    if (err.code === 'ENOENT') return null;
    throw err;
  }
}

async function pruneEmptyDirs(dir, stopDir) {
  let current = path.resolve(dir);
  const stop = path.resolve(stopDir);
  while (current !== stop && current.startsWith(stop + path.sep)) {
    let entries;
    try {
      entries = await fs.readdir(current);
    } catch (err) {
      if (err.code === 'ENOENT') {
        current = path.dirname(current);
        continue;
      }
      throw err;
    }
    if (entries.length > 0) break;
    await fs.rmdir(current);
    current = path.dirname(current);
  }
}

async function fetchText(url) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'rex-docs-zh-sync/1.0' },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} fetching ${url}`);
  }
  return res.text();
}

async function fetchBuffer(url) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'rex-docs-zh-sync/1.0' },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} fetching ${url}`);
  }
  return Buffer.from(await res.arrayBuffer());
}

/**
 * Decode SvelteKit's devalue array representation.
 */
function decodeDevalue(arr) {
  const memo = new Map();

  function resolveIndex(idx) {
    if (typeof idx !== 'number') return idx;
    if (idx === -1 || idx === -2) return null;
    if (idx === -3) return null;
    if (idx === -4) return null;
    if (idx === -5) return null;
    if (idx === -6) return 0;
    if (memo.has(idx)) return memo.get(idx);

    const val = arr[idx];
    if (Array.isArray(val)) {
      const out = [];
      memo.set(idx, out);
      for (const item of val) {
        out.push(typeof item === 'number' ? resolveIndex(item) : item);
      }
      return out;
    }
    if (val && typeof val === 'object') {
      const out = {};
      memo.set(idx, out);
      for (const [k, v] of Object.entries(val)) {
        out[k] = typeof v === 'number' ? resolveIndex(v) : v;
      }
      return out;
    }
    return val;
  }

  return resolveIndex(0);
}

function parseLlmsTxt(text) {
  const pages = [];
  const seen = new Set();
  const re = /^- \[([^\]]+)\]\((https:\/\/www\.superlogical\.com\/rex\/docs\/([^)]+\.md))\)/gm;
  let match;
  while ((match = re.exec(text)) !== null) {
    const [, title, url, relFile] = match;
    const relPath = relFile.replace(/\.md$/, '');
    if (seen.has(relPath)) continue;
    seen.add(relPath);
    pages.push({
      path: relPath,
      title: title.trim(),
      url,
      canonicalUrl: `${BASE_URL}/${relPath}`,
    });
  }
  return pages;
}

async function runWithConcurrency(items, limit, fn) {
  const results = new Array(items.length);
  let nextIdx = 0;
  async function worker() {
    while (nextIdx < items.length) {
      const i = nextIdx++;
      results[i] = await fn(items[i], i);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

async function fetchInstallData() {
  const result = {};
  for (const page of INSTALL_DATA_PAGES) {
    const url = `${BASE_URL}/${page}/__data.json`;
    const json = JSON.parse(await fetchText(url));
    const dataNode = json?.nodes?.[1]?.data;
    if (!Array.isArray(dataNode)) {
      console.warn(`Warning: unexpected __data.json shape at ${url}`);
      continue;
    }
    const decoded = decodeDevalue(dataNode);
    for (const [k, v] of Object.entries(decoded)) {
      // Avoid overwriting identical keys if already set, keep fullest copy
      if (!(k in result) || result[k] == null) {
        result[k] = v;
      }
    }
  }
  return result;
}

async function fetchMcpTabs() {
  try {
    const html = await fetchText(`${BASE_URL}/community/community-mcp`);
    const appMatch = html.match(/import\("(\/rex\/docs\/_app\/immutable\/entry\/app\.[^"]+\.js)"\)/);
    if (!appMatch) {
      console.warn('Warning: could not locate SvelteKit app entry chunk for community-mcp');
      return null;
    }
    const appJs = await fetchText(`https://www.superlogical.com${appMatch[1]}`);
    const node3Match = appJs.match(/\.\.\/nodes\/(3\.[^"'`]+\.js)/);
    if (!node3Match) {
      console.warn('Warning: could not locate node 3 chunk for community-mcp');
      return null;
    }
    const node3Js = await fetchText(`${BASE_URL}/_app/immutable/nodes/${node3Match[1]}`);
    const mcpChunkMatch = node3Js.match(
      /"\/src\/content\/community\/community-mcp\.md":\(\)=>[A-Za-z_$][\w$]*\(\(\)=>import\(`([^`]+)`\)/
    );
    if (!mcpChunkMatch) {
      console.warn('Warning: could not locate community-mcp.md chunk mapping');
      return null;
    }
    const chunkRel = mcpChunkMatch[1].replace(/^\.\.\//, '');
    const chunkJs = await fetchText(`${BASE_URL}/_app/immutable/${chunkRel}`);

    const urlMatch = chunkJs.match(/var [A-Za-z_$][\w$]*=`(https:\/\/www\.superlogical\.com\/rex\/community-mcp)`/);
    const mcpUrl = urlMatch ? urlMatch[1] : 'https://www.superlogical.com/rex/community-mcp';
    const tabs = [];
    const entryRe = /\{label:`([^`]+)`,icon:`([^`]+)`,code:`([^`]+)`\}/g;
    let m;
    while ((m = entryRe.exec(chunkJs)) !== null) {
      const code = m[3].replace(/\$\{[^}]+\}/g, mcpUrl).replace(/\\n/g, '\n');
      tabs.push({ label: m[1], icon: m[2], code });
    }
    if (tabs.length === 0) {
      console.warn('Warning: no MCP tab entries extracted from community-mcp chunk');
      return null;
    }
    return { url: mcpUrl, tabs };
  } catch (err) {
    console.warn(`Warning: failed to extract MCP tabs: ${err.message}`);
    return null;
  }
}

async function writeReportIfRequested(report) {
  if (!reportPath) return;
  const resolved = path.resolve(reportPath);
  await fs.mkdir(path.dirname(resolved), { recursive: true });
  await fs.writeFile(resolved, JSON.stringify(report, null, 2) + '\n', 'utf8');
}

function logChanges(report) {
  console.log('Upstream changes detected:');
  if (report.pages.added.length) {
    console.log(`  Added (${report.pages.added.length}): ${report.pages.added.map((p) => p.path).join(', ')}`);
  }
  if (report.pages.modified.length) {
    console.log(`  Modified (${report.pages.modified.length}): ${report.pages.modified.map((p) => p.path).join(', ')}`);
  }
  if (report.pages.removed.length) {
    console.log(`  Removed (${report.pages.removed.length}): ${report.pages.removed.map((p) => p.path).join(', ')}`);
  }
  const changedData = [];
  if (report.dataChanged.llmsTxt) changedData.push('llms.txt');
  if (report.dataChanged.installData) changedData.push('install-data.json');
  if (report.dataChanged.mcpTabs) changedData.push('mcp-tabs.json');
  if (changedData.length) {
    console.log(`  Data snapshots changed (${changedData.length}): ${changedData.join(', ')}`);
  }
  if (report.assetsChanged.length) {
    console.log(`  Assets changed (${report.assetsChanged.length}): ${report.assetsChanged.join(', ')}`);
  }
}

async function main() {
  const checkedAt = new Date().toISOString();
  console.log(`Fetching index from ${BASE_URL}/llms.txt ...`);
  const llmsTxt = await fetchText(`${BASE_URL}/llms.txt`);
  const pageList = parseLlmsTxt(llmsTxt);

  if (pageList.length === 0) {
    throw new Error('Parsed 0 documentation pages from llms.txt');
  }
  console.log(`Discovered ${pageList.length} pages.`);

  const fetchedPages = await runWithConcurrency(pageList, 8, async (page) => {
    const markdown = await fetchText(page.url);
    return {
      ...page,
      markdown,
      sha256: sha256(markdown),
      bytes: Buffer.byteLength(markdown, 'utf8'),
      lines: markdown.split('\n').length,
    };
  });

  // Fetch data snapshots
  console.log('Fetching SvelteKit __data.json for install tabs...');
  const installData = await fetchInstallData();
  const installDataText = JSON.stringify(installData, null, 2) + '\n';

  console.log('Extracting community-mcp tab commands...');
  const mcpTabs = await fetchMcpTabs();
  const mcpTabsText = mcpTabs ? JSON.stringify(mcpTabs, null, 2) + '\n' : null;

  // Fetch static icon assets
  console.log('Fetching official icon assets...');
  const fetchedAssets = [];
  for (const asset of ASSETS) {
    const buf = await fetchBuffer(`${BASE_URL}/${asset}`);
    fetchedAssets.push({ asset, buf, sha256: sha256(buf) });
  }

  // Load existing manifest if available
  let manifest = null;
  const manifestRaw = await readTextIfExists(MANIFEST_PATH);
  if (manifestRaw !== null) {
    try {
      manifest = JSON.parse(manifestRaw);
    } catch {
      if (isCheckMode) {
        console.error(`Invalid manifest JSON at ${MANIFEST_PATH}`);
        process.exit(1);
      }
      manifest = null;
    }
  } else if (isCheckMode) {
    console.error(`Missing manifest at ${MANIFEST_PATH}`);
    process.exit(1);
  }

  const oldMap = new Map((manifest?.pages || []).map((p) => [p.path, p]));
  const newMap = new Map(fetchedPages.map((p) => [p.path, p]));

  const added = [];
  const modified = [];
  const removed = [];

  for (const [p, entry] of newMap) {
    const existingDoc = await readTextIfExists(path.join(UPSTREAM_DOCS_DIR, `${p}.md`));
    if (!oldMap.has(p)) {
      added.push({
        path: entry.path,
        title: entry.title,
        canonicalUrl: entry.canonicalUrl,
        lines: entry.lines,
      });
    } else {
      const oldEntry = oldMap.get(p);
      const localMatches = existingDoc !== null && sha256(existingDoc) === entry.sha256;
      if (oldEntry.sha256 !== entry.sha256 || !localMatches) {
        modified.push({
          path: entry.path,
          title: entry.title,
          canonicalUrl: entry.canonicalUrl,
          oldLines: oldEntry.lines ?? (existingDoc !== null ? existingDoc.split('\n').length : null),
          newLines: entry.lines,
        });
      }
    }
  }

  for (const [p, oldEntry] of oldMap) {
    if (!newMap.has(p)) {
      removed.push({
        path: oldEntry.path,
        title: oldEntry.title,
        canonicalUrl: oldEntry.canonicalUrl,
      });
    }
  }

  // Compare data snapshots against local disk
  const existingLlmsTxt = await readTextIfExists(path.join(UPSTREAM_DIR, 'llms.txt'));
  const existingInstallData = await readTextIfExists(path.join(UPSTREAM_DIR, 'install-data.json'));
  const existingMcpTabs = await readTextIfExists(path.join(UPSTREAM_DIR, 'mcp-tabs.json'));

  const dataChanged = {
    llmsTxt: existingLlmsTxt !== llmsTxt,
    installData: existingInstallData !== installDataText,
    mcpTabs: mcpTabsText !== null && existingMcpTabs !== mcpTabsText,
  };

  // Compare static assets against local disk
  const assetsChanged = [];
  for (const { asset, sha256: liveHash } of fetchedAssets) {
    const existingBuf = await readBufferIfExists(path.join(PUBLIC_DIR, asset));
    if (existingBuf === null || sha256(existingBuf) !== liveHash) {
      assetsChanged.push(asset);
    }
  }

  const hasChanges =
    added.length > 0 ||
    modified.length > 0 ||
    removed.length > 0 ||
    dataChanged.llmsTxt ||
    dataChanged.installData ||
    dataChanged.mcpTabs ||
    assetsChanged.length > 0;

  const report = {
    checkedAt,
    previousSyncedAt: manifest?.syncedAt ?? null,
    hasChanges,
    pageCount: fetchedPages.length,
    pages: {
      added,
      modified,
      removed,
    },
    dataChanged,
    assetsChanged,
  };

  await writeReportIfRequested(report);

  if (isCheckMode) {
    if (!hasChanges) {
      console.log(
        `All ${fetchedPages.length} upstream docs, data snapshots, and assets are up to date (synced ${manifest?.syncedAt ?? 'unknown'}).`
      );
      process.exit(0);
    }
    logChanges(report);
    process.exit(1);
  }

  if (!hasChanges && !isForceMode) {
    console.log(
      `All ${fetchedPages.length} upstream docs, data snapshots, and assets are already up to date.`
    );
    process.exit(0);
  }

  if (hasChanges) {
    logChanges(report);
  } else if (isForceMode) {
    console.log('No upstream changes detected, rewriting files due to --force.');
  }

  await fs.mkdir(UPSTREAM_DOCS_DIR, { recursive: true });
  await fs.mkdir(PUBLIC_DIR, { recursive: true });

  // Write all markdown files
  for (const page of fetchedPages) {
    const outFile = path.join(UPSTREAM_DOCS_DIR, `${page.path}.md`);
    await fs.mkdir(path.dirname(outFile), { recursive: true });
    await fs.writeFile(outFile, page.markdown, 'utf8');
  }

  // Delete removed markdown files and prune empty parent dirs inside upstream/docs/
  for (const item of removed) {
    const removedFile = path.join(UPSTREAM_DOCS_DIR, `${item.path}.md`);
    try {
      await fs.unlink(removedFile);
    } catch (err) {
      if (err.code !== 'ENOENT') throw err;
    }
    await pruneEmptyDirs(path.dirname(removedFile), UPSTREAM_DOCS_DIR);
  }

  await fs.writeFile(path.join(UPSTREAM_DIR, 'llms.txt'), llmsTxt, 'utf8');
  await fs.writeFile(path.join(UPSTREAM_DIR, 'install-data.json'), installDataText, 'utf8');

  if (mcpTabsText !== null) {
    await fs.writeFile(path.join(UPSTREAM_DIR, 'mcp-tabs.json'), mcpTabsText, 'utf8');
  }

  for (const { asset, buf } of fetchedAssets) {
    await fs.writeFile(path.join(PUBLIC_DIR, asset), buf);
    console.log(`  docs/public/${asset} (${buf.length} bytes)`);
  }

  // Write manifest.json (preserve exact schema expected by scripts/verify-docs.mjs)
  const newManifest = {
    syncedAt: checkedAt,
    sourceBaseUrl: BASE_URL,
    pageCount: fetchedPages.length,
    pages: fetchedPages.map(({ path: p, title, url, canonicalUrl, sha256: hash, bytes, lines }) => ({
      path: p,
      title,
      url,
      canonicalUrl,
      sha256: hash,
      bytes,
      lines,
    })),
  };
  await fs.writeFile(MANIFEST_PATH, JSON.stringify(newManifest, null, 2) + '\n', 'utf8');
  console.log(`Sync complete: ${fetchedPages.length} pages saved to upstream/docs/.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
