#!/usr/bin/env node
/**
 * Sync upstream Rex documentation from https://www.superlogical.com/rex/docs/
 *
 * Usage:
 *   node scripts/sync-upstream.mjs          # Fetch and update upstream/ and docs/public/
 *   node scripts/sync-upstream.mjs --check  # Compare live upstream SHA-256 hashes vs upstream/manifest.json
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

const isCheckMode = process.argv.includes('--check');

function sha256(content) {
  return crypto.createHash('sha256').update(content, 'utf8').digest('hex');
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

async function main() {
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

  if (isCheckMode) {
    let manifest;
    try {
      manifest = JSON.parse(await fs.readFile(MANIFEST_PATH, 'utf8'));
    } catch {
      console.error(`Missing or invalid manifest at ${MANIFEST_PATH}`);
      process.exit(1);
    }

    const oldMap = new Map(manifest.pages.map((p) => [p.path, p]));
    const newMap = new Map(fetchedPages.map((p) => [p.path, p]));

    const added = [];
    const modified = [];
    const removed = [];

    for (const [p, entry] of newMap) {
      if (!oldMap.has(p)) {
        added.push(p);
      } else if (oldMap.get(p).sha256 !== entry.sha256) {
        modified.push(p);
      }
    }
    for (const p of oldMap.keys()) {
      if (!newMap.has(p)) removed.push(p);
    }

    if (added.length === 0 && modified.length === 0 && removed.length === 0) {
      console.log(`All ${fetchedPages.length} upstream docs are up to date (synced ${manifest.syncedAt}).`);
      process.exit(0);
    }

    console.log('Upstream changes detected:');
    if (added.length) console.log(`  Added (${added.length}): ${added.join(', ')}`);
    if (modified.length) console.log(`  Modified (${modified.length}): ${modified.join(', ')}`);
    if (removed.length) console.log(`  Removed (${removed.length}): ${removed.join(', ')}`);
    process.exit(1);
  }

  await fs.mkdir(UPSTREAM_DOCS_DIR, { recursive: true });
  await fs.mkdir(PUBLIC_DIR, { recursive: true });

  // Write all markdown files
  for (const page of fetchedPages) {
    const outFile = path.join(UPSTREAM_DOCS_DIR, `${page.path}.md`);
    await fs.mkdir(path.dirname(outFile), { recursive: true });
    await fs.writeFile(outFile, page.markdown, 'utf8');
  }
  await fs.writeFile(path.join(UPSTREAM_DIR, 'llms.txt'), llmsTxt, 'utf8');

  // Write install-data.json
  console.log('Fetching SvelteKit __data.json for install tabs...');
  const installData = await fetchInstallData();
  await fs.writeFile(
    path.join(UPSTREAM_DIR, 'install-data.json'),
    JSON.stringify(installData, null, 2) + '\n',
    'utf8'
  );

  // Write mcp-tabs.json
  console.log('Extracting community-mcp tab commands...');
  const mcpTabs = await fetchMcpTabs();
  if (mcpTabs) {
    await fs.writeFile(
      path.join(UPSTREAM_DIR, 'mcp-tabs.json'),
      JSON.stringify(mcpTabs, null, 2) + '\n',
      'utf8'
    );
  }

  // Download static icon assets
  console.log('Downloading official icon assets...');
  for (const asset of ASSETS) {
    const buf = await fetchBuffer(`${BASE_URL}/${asset}`);
    await fs.writeFile(path.join(PUBLIC_DIR, asset), buf);
    console.log(`  docs/public/${asset} (${buf.length} bytes)`);
  }

  // Write manifest.json
  const manifest = {
    syncedAt: new Date().toISOString(),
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
  await fs.writeFile(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  console.log(`Sync complete: ${fetchedPages.length} pages saved to upstream/docs/.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
