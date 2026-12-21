#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const trackerPath = path.join(root, 'daily-tools', 'tracker.json');
const foundMdPath = path.join(root, 'daily-tools', 'found.md');
const discardedMdPath = path.join(root, 'daily-tools', 'discarded.md');

// Exact 20-point unslop-seo regex pattern (matches skill://unslop-seo check script)
const UNSLOP_PATTERN = new RegExp(
  [
    '[\\u2013\\u2014\\u201c\\u201d\\u2018\\u2019]',
    '(?<=[A-Za-z0-9,)]) - (?=[A-Za-z0-9(])',
    "\\bnot (just|only) [^.]{1,60}?(\\bbut\\b|[,;] it'?s\\b)|\\bit'?s not [^.,]{1,40}, it'?s\\b",
    '\\b(delve\\w*|pivotal|tapestry|landscape|testament|underscor\\w*|foster\\w*|garner\\w*' +
      '|interplay|intricate|crucial|vibrant|showcas\\w*|utiliz\\w*|leverag\\w*|seamless\\w*' +
      '|paradigm|bedrock|substrate|north star|flywheel|nexus|locus' +
      '|blazing-fast|groundbreaking|game-changing|cutting-edge|revolutionary|world-class|next-generation|robust' +
      '|serves as|stands as|boasts|in order to|due to the fact that|facilitat\\w*|commenc\\w*' +
      '|significantly|easily|experts (believe|say|agree)|industry reports|studies show|many teams find' +
      "|from startups to|in this (article|guide|post)|let'?s dive|i hope this helps|as we have seen|in conclusion" +
      "|in today'?s fast-paced|moreover|furthermore|additionally)\\b",
  ].join('|'),
  'i'
);

function checkUnslopFiles(filePaths) {
  const hits = [];
  for (const f of filePaths) {
    const abs = path.resolve(root, f);
    if (!fs.existsSync(abs)) {
      hits.push(`${f}:0: file not found`);
      continue;
    }
    const lines = fs.readFileSync(abs, 'utf8').split('\n');
    let fence = false;
    let inFrontmatter = false;
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (i === 0 && line.trim() === '---') {
        inFrontmatter = true;
        continue;
      }
      if (inFrontmatter && line.trim() === '---') {
        inFrontmatter = false;
        continue;
      }
      if (line.trimStart().startsWith('```') || line.trimStart().startsWith('~~~')) {
        fence = !fence;
        continue;
      }
      // Strip inline code spans (`...`) so documented banned-word lists in playbooks don't self-trigger
      const stripped = line.replace(/`[^`]*`/g, '""');
      if (!fence && !inFrontmatter && UNSLOP_PATTERN.test(stripped)) {
        hits.push(`${path.relative(root, abs)}:${i + 1}: ${line.trim().slice(0, 160)}`);
      }
    }
  }
  return hits;
}

function loadTracker() {
  if (!fs.existsSync(trackerPath)) {
    throw new Error(`Missing tracker file: ${trackerPath}`);
  }
  return JSON.parse(fs.readFileSync(trackerPath, 'utf8'));
}

function recomputeStats(tracker) {
  const values = Object.values(tracker.items || {});
  tracker.lastUpdated = new Date().toISOString().slice(0, 10);
  tracker.stats = {
    totalTracked: values.length,
    published: values.filter((i) => i.status === 'published').length,
    reference: values.filter((i) => i.status === 'reference').length,
    found: values.filter((i) => i.status === 'found').length,
    discarded: values.filter((i) => i.status === 'discarded').length,
  };
}

function saveTracker(tracker) {
  recomputeStats(tracker);
  fs.writeFileSync(trackerPath, JSON.stringify(tracker, null, 2) + '\n', 'utf8');
}

function normalizeUrl(u) {
  if (!u) return '';
  return u
    .toLowerCase()
    .replace(/^https?:\/\/(www\.)?/, '')
    .replace(/\/+$/, '');
}

function getFlag(args, name) {
  const idx = args.indexOf(`--${name}`);
  if (idx !== -1 && args[idx + 1] && !args[idx + 1].startsWith('--')) {
    return args[idx + 1];
  }
  return null;
}

const [, , cmd = 'status', ...rest] = process.argv;

if (cmd === 'status') {
  const tracker = loadTracker();
  recomputeStats(tracker);
  console.log('Daily Tools Tracker Summary:');
  console.log(`  Total Tracked : ${tracker.stats.totalTracked}`);
  console.log(`  Published     : ${tracker.stats.published}`);
  console.log(`  References    : ${tracker.stats.reference}`);
  console.log(`  Found (Queue) : ${tracker.stats.found}`);
  console.log(`  Discarded     : ${tracker.stats.discarded}`);
  const found = Object.values(tracker.items).filter((i) => i.status === 'found');
  if (found.length > 0) {
    console.log('\nFound tools ready to review/publish:');
    for (const item of found) {
      console.log(`  - [${item.collection}/${item.category}] ${item.slug}: ${item.name} (${item.url})`);
    }
  }
} else if (cmd === 'check') {
  const query = (rest[0] || '').trim().toLowerCase();
  if (!query) {
    console.error('Usage: npm run daily-tools -- check <slug-or-url-or-name>');
    process.exit(1);
  }
  const normQuery = normalizeUrl(query);
  const tracker = loadTracker();
  const matches = Object.values(tracker.items).filter((item) => {
    const slugMatch = item.slug.toLowerCase() === query || item.slug.toLowerCase().includes(query);
    const nameMatch = (item.name || '').toLowerCase().includes(query);
    const urlMatch =
      normQuery &&
      (normalizeUrl(item.url).includes(normQuery) || normalizeUrl(item.repo).includes(normQuery));
    return slugMatch || nameMatch || urlMatch;
  });

  if (matches.length === 0) {
    console.log(`NEW: No match found in tracker.json for "${rest[0]}". Safe to research.`);
  } else {
    console.log(`KNOWN (${matches.length} match${matches.length > 1 ? 'es' : ''}):`);
    for (const m of matches) {
      console.log(
        `  - ${m.slug} [${m.status.toUpperCase()}]: ${m.title || m.name} (${m.url || m.repo || 'no url'})`
      );
      if (m.reason) console.log(`    Reason: ${m.reason}`);
      if (m.notes) console.log(`    Notes : ${m.notes}`);
    }
  }
} else if (cmd === 'unslop') {
  const targets =
    rest.length > 0
      ? rest
      : [
          'daily-tools/README.md',
          'daily-tools/found.md',
          'daily-tools/discarded.md',
          ...fs
            .readdirSync(path.join(root, 'daily-tools', 'runs'))
            .filter((f) => f.endsWith('.md'))
            .map((f) => path.join('daily-tools', 'runs', f)),
        ];
  const hits = checkUnslopFiles(targets);
  for (const h of hits) console.log(h);
  console.log(`${hits.length} hits`);
  process.exit(hits.length > 0 ? 1 : 0);
} else if (cmd === 'add') {
  const slug = getFlag(rest, 'slug');
  const status = getFlag(rest, 'status') || 'found';
  const name = getFlag(rest, 'name') || slug;
  if (!slug || !['found', 'discarded', 'reference', 'published'].includes(status)) {
    console.error(
      'Usage: npm run daily-tools -- add --slug <slug> --name "<Name>" --status <found|discarded|reference|published> [--url <url>] [--repo <repo>] [--collection <sh|mac|tools>] [--category "<Category>"] [--screenshot <path>] [--notes "<Notes>"] [--reason "<Reason>"] [--source "<Source>"]'
    );
    process.exit(1);
  }
  const tracker = loadTracker();
  const existing = tracker.items[slug] || {};
  tracker.items[slug] = {
    ...existing,
    slug,
    name,
    title: getFlag(rest, 'title') || existing.title || name,
    status,
    collection: getFlag(rest, 'collection') ?? existing.collection ?? null,
    category: getFlag(rest, 'category') ?? existing.category ?? null,
    url: getFlag(rest, 'url') ?? existing.url ?? null,
    repo: getFlag(rest, 'repo') ?? existing.repo ?? null,
    date: getFlag(rest, 'date') || new Date().toISOString().slice(0, 10),
    source: getFlag(rest, 'source') || existing.source || 'daily-discovery',
    screenshot:
      getFlag(rest, 'screenshot') ??
      existing.screenshot ??
      (status === 'found' || status === 'reference' ? `daily-tools/screenshots/${slug}.png` : undefined),
    notes: getFlag(rest, 'notes') ?? existing.notes,
    reason: getFlag(rest, 'reason') ?? existing.reason,
  };
  saveTracker(tracker);
  console.log(`Recorded ${slug} as [${status.toUpperCase()}] in daily-tools/tracker.json.`);
} else if (cmd === 'mark-published') {
  const [slug, collection] = rest;
  if (!slug) {
    console.error('Usage: npm run daily-tools -- mark-published <slug> [collection]');
    process.exit(1);
  }
  const tracker = loadTracker();
  if (!tracker.items[slug]) {
    console.error(`Unknown slug in tracker.json: ${slug}`);
    process.exit(1);
  }
  tracker.items[slug].status = 'published';
  if (collection) tracker.items[slug].collection = collection;
  saveTracker(tracker);
  console.log(`Marked ${slug} as published.`);
} else if (cmd === 'sync-catalog') {
  const tracker = loadTracker();
  const collections = ['sh', 'mac', 'tools', 'alternatives'];
  let added = 0;
  for (const col of collections) {
    const dir = path.join(root, 'src', 'content', col);
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir)) {
      if (!file.endsWith('.md') && !file.endsWith('.mdx')) continue;
      const slug = file.replace(/\.(md|mdx)$/, '');
      if (!tracker.items[slug]) {
        tracker.items[slug] = {
          slug,
          name: slug,
          status: 'published',
          collection: col,
          date: new Date().toISOString().slice(0, 10),
          source: 'toolhunt-catalog',
        };
        added++;
      } else if (tracker.items[slug].status !== 'published') {
        tracker.items[slug].status = 'published';
        added++;
      }
    }
  }
  saveTracker(tracker);
  console.log(`Synced catalog with tracker.json (${added} updated).`);
} else if (cmd === 'verify') {
  const tracker = loadTracker();
  const errors = [];
  const foundMd = fs.existsSync(foundMdPath) ? fs.readFileSync(foundMdPath, 'utf8') : '';
  const discardedMd = fs.existsSync(discardedMdPath) ? fs.readFileSync(discardedMdPath, 'utf8') : '';

  for (const item of Object.values(tracker.items)) {
    if (item.status === 'found' || item.status === 'reference') {
      if (!item.screenshot) {
        errors.push(`${item.slug} (${item.status}) is missing a screenshot field in tracker.json`);
      } else {
        const shotPath = path.join(root, item.screenshot);
        if (!fs.existsSync(shotPath) || fs.statSync(shotPath).size === 0) {
          errors.push(`${item.slug} screenshot missing or empty: ${item.screenshot}`);
        }
      }
      if (!foundMd.includes(`\`${item.slug}\``)) {
        errors.push(`${item.slug} (${item.status}) is not documented in daily-tools/found.md`);
      }
    } else if (item.status === 'discarded') {
      if (!item.reason) {
        errors.push(`${item.slug} (discarded) is missing a reason field in tracker.json`);
      }
      if (!discardedMd.includes(`\`${item.slug}\``)) {
        errors.push(`${item.slug} (discarded) is not documented in daily-tools/discarded.md`);
      }
    }
  }

  const mdTargets = [
    'daily-tools/README.md',
    'daily-tools/found.md',
    'daily-tools/discarded.md',
    ...fs
      .readdirSync(path.join(root, 'daily-tools', 'runs'))
      .filter((f) => f.endsWith('.md'))
      .map((f) => path.join('daily-tools', 'runs', f)),
  ];

  for (const relMd of mdTargets) {
    const fullMd = path.join(root, relMd);
    if (!fs.existsSync(fullMd)) {
      errors.push(`Missing ${relMd}`);
      continue;
    }
    const text = fs.readFileSync(fullMd, 'utf8');
    for (const m of text.matchAll(/!\[[^\]]*\]\((\.\/screenshots\/[^)]+)\)/g)) {
      const rel = m[1];
      if (rel.includes('<slug>')) continue;
      const resolved = path.resolve(path.dirname(fullMd), rel);
      if (!fs.existsSync(resolved) || fs.statSync(resolved).size === 0) {
        errors.push(`Broken image in ${relMd}: ${rel}`);
      }
    }
  }

  const unslopHits = checkUnslopFiles(mdTargets);
  for (const h of unslopHits) {
    errors.push(`unslop-seo hit: ${h}`);
  }

  if (errors.length > 0) {
    console.error('daily-tools verification failed:');
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log(
    `daily-tools verification passed: ${tracker.stats.totalTracked} tracked (${tracker.stats.published} published, ${tracker.stats.reference} references, ${tracker.stats.found} found, ${tracker.stats.discarded} discarded), all screenshots verified, unslop-seo check: 0 hits.`
  );
} else if (cmd === 'schedule' || cmd === 'run-now') {
  const modelSpec = getFlag(rest, 'model') || 'muse-code/muse-ember-1.1:max';
  const agentCommand = `omp --model ${modelSpec}`;
  const dailyPrompt =
    'Read daily-tools/README.md and run the daily-tools discovery flow for today. ' +
    '1) Search logged-in X (bookmarks, home, search) and Reddit (r/selfhosted, r/macapps, r/commandline, r/rust) via ego-browser plus GitHub search. ' +
    '2) Check every candidate with npm run daily-tools -- check <slug> so known tools are skipped. ' +
    '3) Pick the 3 best new tools matching Dragos taste profile, capture and optimize their screenshots in daily-tools/screenshots/<slug>.png, and log all found and discarded tools in daily-tools/found.md, daily-tools/discarded.md, daily-tools/tracker.json, and daily-tools/runs/. ' +
    '4) Scaffold and publish those 3 tools into src/content/ with real logos and UI images, run the humanizer pass on all 3 tools, run the unslop-seo pass after until npm run daily-tools -- unslop prints 0 hits, and verify with npm run daily-tools -- verify and npm run ci. ' +
    '5) Commit only the files created or changed by this run (the 3 content entries, their images, daily-tools/found.md, daily-tools/discarded.md, daily-tools/tracker.json, daily-tools/runs/, daily-tools/screenshots/) with message "daily-tools: add <slug1>, <slug2>, <slug3>", then git push origin main and confirm git status shows no unpushed commits. Never commit unrelated pre-existing changes. If the push is rejected, run git pull --rebase once and push again; if it still fails, leave the commit local and report the error.';

  if (cmd === 'run-now') {
    const lua = `return cx.agents:start({ cwd = ${JSON.stringify(root)}, how = 'tab', command = ${JSON.stringify(agentCommand)}, prompt = ${JSON.stringify(dailyPrompt)} })`;
    const scenario = `carly new\ncarly lua ${JSON.stringify(lua)}\ncarly close\n`;
    const tmpFile = path.join(os.tmpdir(), `toolhunt-run-now-${process.pid}.txt`);
    fs.writeFileSync(tmpFile, scenario, 'utf8');
    try {
      const out = execFileSync('tern', ['ctl', '--file', tmpFile], { encoding: 'utf8' });
      console.log('Started OMP daily-tools agent tab in Tern:\n' + out.trim());
    } finally {
      fs.rmSync(tmpFile, { force: true });
    }
  } else {
    const whenSpec = getFlag(rest, 'when') || 'daily 09:00';
    const checkSrc =
      "return function(ev, cx, state)\n" +
      "  if ev.ev == 'dry_run' or ev.ev == 'resume' then\n" +
      "    return nil\n" +
      "  end\n" +
      `  local p = ${JSON.stringify(dailyPrompt)}\n` +
      "  if cx and cx.agents then\n" +
      "    local ok, pane = pcall(function()\n" +
      `      return cx.agents:start({ cwd = ${JSON.stringify(root)}, how = 'tab', command = ${JSON.stringify(agentCommand)}, prompt = p })\n` +
      "    end)\n" +
      "    if ok and pane then\n" +
      "      state.last_pane = pane\n" +
      "      return 'Started OMP daily-tools agent in pane ' .. tostring(pane)\n" +
      "    end\n" +
      "  end\n" +
      `  return { prompt = 'Start an OMP agent in /Users/dragos/projects/toolhunt.net using cx.agents:start with how="tab" and command="${agentCommand}" and prompt: ' .. p }\n` +
      "end";
    const lua =
      "local existing_id = nil; " +
      "for _, t in ipairs(tern.carly.tasks()) do " +
      "  if t.title == 'ToolHunt Daily 3 Tools (OMP)' then existing_id = t.id break end " +
      "end; " +
      `local id = tern.carly.schedule({ id = existing_id, title = 'ToolHunt Daily 3 Tools (OMP)', when = ${JSON.stringify(whenSpec)}, check = ${JSON.stringify(checkSrc)}, prompt = 'Start an OMP agent tab in /Users/dragos/projects/toolhunt.net via cx.agents:start (${agentCommand}) to discover, humanize, unslop-seo, publish, commit, and push 3 new tools to origin main.' }); ` +
      "return { scheduled_id = id, tasks = tern.carly.tasks() }";
    const scenario = `carly new\ncarly lua ${JSON.stringify(lua)}\ncarly close\n`;
    const tmpFile = path.join(os.tmpdir(), `toolhunt-schedule-${process.pid}.txt`);
    fs.writeFileSync(tmpFile, scenario, 'utf8');
    try {
      execFileSync('tern', ['ctl', '--file', tmpFile], { encoding: 'utf8' });
      const stateRaw = execFileSync('tern', ['ctl', 'state'], { encoding: 'utf8' });
      const state = JSON.parse(stateRaw);
      const task = (state.carly?.tasks || []).find((t) => t.title === 'ToolHunt Daily 3 Tools (OMP)');
      console.log('Scheduled in Tern Carly Scheduler:', JSON.stringify(task, null, 2));
    } finally {
      fs.rmSync(tmpFile, { force: true });
    }
  }
} else {
  console.error(
    `Unknown command: ${cmd}. Supported: status, check, unslop, add, mark-published, sync-catalog, verify, schedule, run-now`
  );
  process.exit(1);
}
