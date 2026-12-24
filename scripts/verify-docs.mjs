#!/usr/bin/env node
/**
 * Verify completeness, structural parity, and link integrity of docs/ against upstream/manifest.json.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DOCS_DIR = path.join(ROOT, 'docs');
const UPSTREAM_DOCS_DIR = path.join(ROOT, 'upstream', 'docs');
const MANIFEST_PATH = path.join(ROOT, 'upstream', 'manifest.json');

const HAN_RE = /[\u4e00-\u9fff]/;

function stripFrontmatter(md) {
  const m = md.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) return { frontmatter: null, body: md };
  return { frontmatter: m[1], body: m[2] };
}

function parseFrontmatterFields(fm) {
  const fields = {};
  if (!fm) return fields;
  for (const line of fm.split(/\r?\n/)) {
    const m = line.match(/^([A-Za-z_][A-Za-z0-9_-]*):\s*(.*)$/);
    if (m) {
      let val = m[2].trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      fields[m[1]] = val;
    }
  }
  return fields;
}

function stripCodeBlocks(md) {
  return md
    .replace(/```[\s\S]*?```/g, '')
    .replace(/~~~[\s\S]*?~~~/g, '')
    .replace(/`[^`\n]+`/g, '');
}

function slugifyHeading(raw) {
  // Strip HTML tags and inline markdown formatting, then match VitePress / GitHub-style slugging
  return raw
    .replace(/<[^>]+>/g, '')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_~]/g, '')
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

function collectAnchors(body) {
  const anchors = new Set();
  const lines = body.split(/\r?\n/);
  let inFence = false;
  for (const line of lines) {
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    // Explicit heading custom anchor {#slug}
    const headingMatch = line.match(/^(#{1,6})\s+(.+)$/);
    if (headingMatch) {
      let text = headingMatch[2].trim();
      const customAnchor = text.match(/\s*\{#([A-Za-z0-9._-]+)\}\s*$/);
      if (customAnchor) {
        anchors.add(customAnchor[1]);
        text = text.slice(0, customAnchor.index).trim();
      }
      const slug = slugifyHeading(text);
      if (slug) anchors.add(slug);
      // Also support slug with punctuation removed differently for code headings like `rex new`
      const asciiSlug = text
        .replace(/<[^>]+>/g, '')
        .replace(/[`*_~]/g, '')
        .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .trim()
        .replace(/\s+/g, '-');
      if (asciiSlug) anchors.add(asciiSlug);
    }

    // Explicit HTML id="..." attributes (e.g. <span id="action-..." data-entry="..."></span>)
    const idRe = /\bid="([^"]+)"/g;
    let m;
    while ((m = idRe.exec(line)) !== null) {
      anchors.add(m[1]);
    }
  }
  return anchors;
}

function countHeadings(body) {
  const counts = { h2: 0, h3: 0, h4: 0 };
  const lines = body.split(/\r?\n/);
  let inFence = false;
  for (const line of lines) {
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    if (/^##\s+/.test(line)) counts.h2++;
    else if (/^###\s+/.test(line)) counts.h3++;
    else if (/^####\s+/.test(line)) counts.h4++;
  }
  return counts;
}

function countTableRows(body) {
  const lines = body.split(/\r?\n/);
  let inFence = false;
  let rows = 0;
  for (const line of lines) {
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const t = line.trim();
    if (t.startsWith('|') && t.endsWith('|')) {
      // Skip separator rows like | --- | --- |
      if (/^\|[\s:|-]+\|$/.test(t)) continue;
      rows++;
    }
  }
  return rows;
}

function countReferenceSpanIds(body) {
  const matches = body.match(/<span\s+id="(?:action|setting)-[^"]+"/g);
  return matches ? matches.length : 0;
}

async function exists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  const manifest = JSON.parse(await fs.readFile(MANIFEST_PATH, 'utf8'));
  const errors = [];
  const warnings = [];

  // Verify docs/index.md exists
  const indexPath = path.join(DOCS_DIR, 'index.md');
  if (!(await exists(indexPath))) {
    errors.push('Missing docs/index.md');
  } else {
    const idx = await fs.readFile(indexPath, 'utf8');
    if (!HAN_RE.test(idx)) errors.push('docs/index.md does not contain Chinese text');
  }

  const pageAnchors = new Map();
  const pageContents = new Map();

  for (const entry of manifest.pages) {
    const docFile = path.join(DOCS_DIR, `${entry.path}.md`);
    const upFile = path.join(UPSTREAM_DOCS_DIR, `${entry.path}.md`);

    if (!(await exists(docFile))) {
      errors.push(`[${entry.path}] Missing translated file docs/${entry.path}.md`);
      continue;
    }

    const docRaw = await fs.readFile(docFile, 'utf8');
    const upRaw = await fs.readFile(upFile, 'utf8');

    const { frontmatter, body } = stripFrontmatter(docRaw);
    const { body: upBody } = stripFrontmatter(upRaw);

    if (!frontmatter) {
      errors.push(`[${entry.path}] Missing YAML frontmatter`);
    } else {
      const fm = parseFrontmatterFields(frontmatter);
      if (!fm.title) errors.push(`[${entry.path}] Frontmatter missing title`);
      if (!fm.canonical_url) {
        errors.push(`[${entry.path}] Frontmatter missing canonical_url`);
      } else if (fm.canonical_url !== entry.canonicalUrl) {
        warnings.push(
          `[${entry.path}] canonical_url mismatch: got "${fm.canonical_url}", expected "${entry.canonicalUrl}"`
        );
      }
    }

    if (!HAN_RE.test(body)) {
      errors.push(`[${entry.path}] Body contains no Simplified Chinese characters`);
    }

    // Check forbidden leftover patterns outside code blocks
    const prose = stripCodeBlocks(body);
    if (/\{resolve\(/.test(prose)) {
      errors.push(`[${entry.path}] Contains leftover Svelte {resolve(...)} expression`);
    }
    if (/<OsIcon\b/.test(prose)) {
      errors.push(`[${entry.path}] Contains leftover <OsIcon> tag`);
    }
    if (/<Tag\b/.test(prose)) {
      errors.push(`[${entry.path}] Contains leftover <Tag> tag`);
    }
    if (/https:\/\/www\.superlogical\.com\/rex\/docs\/[^\s)"']+\.md/.test(prose)) {
      errors.push(`[${entry.path}] Contains unrewritten upstream .md link`);
    }
    if (/\bTODO\b/.test(prose)) {
      warnings.push(`[${entry.path}] Contains TODO marker`);
    }

    // Check bare angle-bracket placeholders that break Vue template compilation
    const badTags = prose.match(
      /<(?:SID|account|channel|creator|key|method|path|tailnet|uid|block|id|pid|uuid|file|flag|command|program)\b[^>]*>/g
    );
    if (badTags) {
      errors.push(`[${entry.path}] Contains bare angle-bracket placeholders outside code: ${[...new Set(badTags)].join(', ')}`);
    }

    // Check structural parity (headings, table rows, reference span IDs)
    const upH = countHeadings(upBody);
    const docH = countHeadings(body);
    if (entry.path === 'installation') {
      // installation.md intentionally adds macOS, iOS, Windows sections from Svelte HTML
      if (docH.h2 < 6) {
        warnings.push(`[${entry.path}] Expected >= 6 H2 headings (incl. macOS/iOS/Windows cards), got ${docH.h2}`);
      }
    } else {
      if (docH.h2 !== upH.h2 || docH.h3 !== upH.h3) {
        warnings.push(
          `[${entry.path}] Heading count mismatch: doc(h2=${docH.h2}, h3=${docH.h3}) vs upstream(h2=${upH.h2}, h3=${upH.h3})`
        );
      }
    }

    const upRows = countTableRows(upBody);
    const docRows = countTableRows(body);
    if (upRows > 0 && docRows !== upRows) {
      const msg = `[${entry.path}] Table row count mismatch: doc=${docRows} vs upstream=${upRows}`;
      if (entry.path.startsWith('reference/')) errors.push(msg);
      else warnings.push(msg);
    }

    const upIds = countReferenceSpanIds(upBody);
    const docIds = countReferenceSpanIds(body);
    if (upIds > 0 && docIds !== upIds) {
      errors.push(`[${entry.path}] Reference span id count mismatch: doc=${docIds} vs upstream=${upIds}`);
    }

    pageAnchors.set(entry.path, collectAnchors(body));
    pageContents.set(entry.path, body);
  }

  // Check internal links and anchors across all docs
  for (const [docPath, body] of pageContents.entries()) {
    const prose = stripCodeBlocks(body);
    const linkRe = /\]\((\/[^)\s]*)\)|href="(\/[^"#\s]*(?:#[^"\s]*)?)"/g;
    let m;
    while ((m = linkRe.exec(prose)) !== null) {
      const rawTarget = m[1] || m[2];
      // Ignore static assets
      if (/\.(png|jpg|jpeg|svg|webp|ico|css|js)$/i.test(rawTarget)) continue;

      const [pathPart, hashPart] = rawTarget.split('#');
      const normalized = pathPart.replace(/^\//, '').replace(/\/$/, '').replace(/\.md$/, '');
      if (!normalized) continue; // root link "/"

      if (!pageAnchors.has(normalized)) {
        errors.push(`[${docPath}] Broken internal link target: ${rawTarget}`);
        continue;
      }

      if (hashPart) {
        const targetAnchors = pageAnchors.get(normalized);
        if (!targetAnchors.has(hashPart)) {
          errors.push(`[${docPath}] Broken anchor in internal link: ${rawTarget}`);
        }
      }
    }

    // Same-page hash links ](#anchor)
    const selfHashRe = /\]\(#([^)\s]+)\)/g;
    while ((m = selfHashRe.exec(prose)) !== null) {
      const hash = m[1];
      if (!pageAnchors.get(docPath).has(hash)) {
        errors.push(`[${docPath}] Broken same-page anchor: #${hash}`);
      }
    }
  }

  console.log(`Checked ${pageContents.size}/${manifest.pageCount} mirrored pages + docs/index.md.`);

  if (warnings.length > 0) {
    console.log(`\nWarnings (${warnings.length}):`);
    for (const w of warnings) console.log(`  WARN: ${w}`);
  }

  if (errors.length > 0) {
    console.error(`\nErrors (${errors.length}):`);
    for (const e of errors) console.error(`  FAIL: ${e}`);
    process.exit(1);
  }

  console.log('\nAll verification checks passed.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
