#!/usr/bin/env node
/**
 * 2026 Life Planner — Notion import bundle generator.
 *
 * Emits, for each theme, a folder tree of Markdown pages plus CSV databases
 * that Notion's "Import → Markdown & CSV" flow turns into a linked workspace.
 *
 * Usage:
 *   node build.mjs            # build all themes + zips
 *   node build.mjs --no-zip   # build folders only
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

import { THEMES, THEME_KEYS } from './lib/themes.mjs';
import { h1, h2, bullets, callout, hr, stack, quote, table, pageLink } from './lib/blocks.mjs';

import { coreSection } from './content/core.mjs';
import { plannerSection } from './content/planner.mjs';
import { financesSection } from './content/finances.mjs';
import { wellnessSection } from './content/wellness.mjs';
import { lifestyleSection } from './content/lifestyle.mjs';
import { productivitySection } from './content/productivity.mjs';
import { futureYouSection } from './content/future-you.mjs';
import { selfCareSection } from './content/self-care.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_ROOT = path.join(__dirname, 'export');
const ASSETS = path.join(__dirname, 'assets');
const NO_ZIP = process.argv.includes('--no-zip');

const SECTION_BUILDERS = [
  plannerSection,
  financesSection,
  wellnessSection,
  lifestyleSection,
  productivitySection,
  futureYouSection,
  selfCareSection,
];

/** Notion-safe file/folder name. */
const safe = (s) => s.replace(/[\\/:*?"<>|]/g, '-').replace(/\s+/g, ' ').trim();

/** Escape a value for CSV. */
function csvCell(v) {
  const s = String(v ?? '');
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

function writeCsv(dir, name, headers, rows) {
  const lines = [headers.map(csvCell).join(','), ...rows.map((r) => r.map(csvCell).join(','))];
  fs.writeFileSync(path.join(dir, `${safe(name)}.csv`), lines.join('\n') + '\n', 'utf8');
}

function writeMd(dir, name, body) {
  fs.writeFileSync(path.join(dir, `${safe(name)}.md`), body.trimEnd() + '\n', 'utf8');
}

/** Page front-matter Notion understands as page properties. */
function pageDoc({ emoji, title, body }) {
  return `# ${emoji} ${title}\n\n${body}`;
}

function buildDashboard(theme, sections) {
  const [a1, a2] = theme.accents;

  const sectionRows = sections.map((s) => [
    `${s.emoji} **${s.title}**`,
    s.blurb,
    `${s.pages.length} pages`,
  ]);

  const quickLinks = [
    '☀️ Daily Planner — today in one view',
    '✅ Master To-Do List — every task, one place',
    '🧠 Brain Dump — empty your head here',
    '💸 Income + Expenses — log it the day it happens',
    '🔄 Weekly Reset — the fifteen-minute ritual',
  ];

  return pageDoc({
    emoji: '🏡',
    title: `2026 Life Planner · ${theme.name}`,
    body: stack(
      callout(a1, `Your whole year, one dashboard. ${theme.tagline}.`),
      'Everything below is a real page in your workspace. Open a section, or jump straight to a daily driver.',
      hr(),
      h2('Start your day here'),
      bullets(quickLinks),
      hr(),
      h2('The seven sections'),
      table(['Section', 'What it covers', 'Size'], sectionRows),
      hr(),
      h2('The rhythm'),
      table(
        ['When', 'What', 'How long'],
        [
          ['Every morning', 'Daily Planner — three priorities, mood, water', '2 min'],
          ['Every evening', 'Tick habits, one line of gratitude', '2 min'],
          ['Every Sunday', 'Weekly Reset — clear, review, plan, reflect', '15 min'],
          ['First of the month', 'Budget, Balance Tracker, Goals review', '30 min'],
          ['Every quarter', 'Yearly Overview checkpoint', '20 min'],
        ],
      ),
      hr(),
      h2('Make it yours'),
      bullets([
        `**Theme** — this is the ${theme.name} edition. Three other covers ship in the bundle: swap any page cover from *Change cover → Upload*.`,
        '**Rename anything.** The structure is a suggestion, not a rulebook.',
        '**Delete what you will not use.** A planner you half-use beats one you abandon because it was too big.',
        '**Add your own pages** to any section hub with `/page`.',
      ]),
      hr(),
      quote('You do not rise to the level of your goals, you fall to the level of your systems. — James Clear'),
      hr(),
      callout(a2, 'New here? Open **Getting Started** first — five minutes and you are running.'),
    ),
  });
}

function buildTheme(themeKey) {
  const theme = THEMES[themeKey];
  const ctx = { theme };

  const root = path.join(OUT_ROOT, `2026-Life-Planner-${theme.name}`);
  fs.rmSync(root, { recursive: true, force: true });
  fs.mkdirSync(root, { recursive: true });

  const sections = SECTION_BUILDERS.map((fn) => fn(ctx));
  const core = coreSection(ctx);

  let pageCount = 0;
  let dbCount = 0;

  // Dashboard (the import root page)
  writeMd(root, `2026 Life Planner - ${theme.name}`, buildDashboard(theme, sections));
  pageCount += 1;

  // Companion folder holding every child page, keyed to the dashboard name.
  const childRoot = path.join(root, safe(`2026 Life Planner - ${theme.name}`));
  fs.mkdirSync(childRoot, { recursive: true });

  // Core pages (Getting Started, Weekly Reset)
  for (const pg of core.pages) {
    writeMd(childRoot, pg.slug, pageDoc({ emoji: pg.emoji, title: pg.title, body: pg.build() }));
    pageCount += 1;
  }

  // Section hubs + their pages
  for (const section of sections) {
    const hubName = `${section.title}`;
    writeMd(
      childRoot,
      hubName,
      pageDoc({ emoji: section.emoji, title: section.title, body: section.hub() }),
    );
    pageCount += 1;

    const sectionDir = path.join(childRoot, safe(hubName));
    fs.mkdirSync(sectionDir, { recursive: true });

    for (const pg of section.pages) {
      let body = pg.build();
      if (pg.db) {
        writeCsv(sectionDir, pg.db.name, pg.db.headers, pg.db.rows);
        dbCount += 1;
        body = stack(
          body,
          hr(),
          `_The **${pg.db.name}** database imports alongside this page — open it and switch to Table, Board or Calendar view._`,
        );
      }
      if (pg.extra) body = stack(body, pg.extra());

      writeMd(sectionDir, pg.slug, pageDoc({ emoji: pg.emoji, title: pg.title, body }));
      pageCount += 1;
    }
  }

  // Covers travel with the bundle so every theme is swappable after import.
  const coverDir = path.join(root, 'Covers');
  fs.mkdirSync(coverDir, { recursive: true });
  for (const key of THEME_KEYS) {
    const src = path.join(ASSETS, THEMES[key].cover);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, path.join(coverDir, `${THEMES[key].name}${path.extname(src)}`));
    }
  }

  // Per-bundle instructions
  writeMd(
    root,
    'READ ME FIRST',
    stack(
      h1(`📥 How to import · ${theme.name} edition`),
      callout(theme.accents[0], 'Takes about two minutes. You only do this once.'),
      h2('Import steps'),
      [
        '1. Unzip this folder if you have not already.',
        '2. Open Notion on **desktop or web** (mobile cannot import).',
        '3. In the left sidebar, click **Import** at the bottom.',
        '4. Choose **Markdown & CSV**.',
        '5. Select the whole unzipped folder — not the individual files.',
        '6. Wait for Notion to finish. Larger workspaces take a minute.',
      ].join('\n'),
      h2('After importing'),
      [
        `1. Open **2026 Life Planner - ${theme.name}** — that is your dashboard.`,
        '2. Drag it to **Favourites** in the sidebar so it is always one click away.',
        '3. Open the **Covers** folder in this bundle and set a cover: *Change cover → Upload* → pick a theme PNG.',
        '4. Any page with a CSV beside it becomes a database — open it and switch to Table, Board, Calendar or Gallery view.',
        '5. Read **Getting Started**, then delete it if you like.',
      ].join('\n'),
      h2('Switching themes later'),
      'All four covers (Neutral, Rose, Sage, Mocha) are in the **Covers** folder of every bundle. Changing theme is just changing the cover image — the content is identical.',
      hr(),
      h2('Troubleshooting'),
      table(
        ['Problem', 'Fix'],
        [
          ['Import button missing', 'You are on mobile. Use desktop or notion.so in a browser.'],
          ['Pages imported flat', 'You selected files instead of the folder. Delete and re-import the folder itself.'],
          ['CSV came in as a plain table', 'Click the table, then *Turn into database*.'],
          ['Emoji not showing as page icon', 'Notion sometimes keeps it in the title. Cut it from the title and paste into *Add icon*.'],
        ],
      ),
      hr(),
      callout(theme.accents[1], 'Built for you on Arena. Yours to modify, extend and keep.'),
    ),
  );

  return { root, pageCount, dbCount, theme };
}

function zipDir(dir) {
  const parent = path.dirname(dir);
  const base = path.basename(dir);
  const zipPath = `${dir}.zip`;
  fs.rmSync(zipPath, { force: true });
  execFileSync('zip', ['-qr', zipPath, base], { cwd: parent });
  return zipPath;
}

function main() {
  fs.mkdirSync(OUT_ROOT, { recursive: true });
  const results = [];

  for (const key of THEME_KEYS) {
    const r = buildTheme(key);
    if (!NO_ZIP) r.zip = zipDir(r.root);
    results.push(r);
  }

  const { pageCount, dbCount } = results[0];
  console.log('\n  2026 Life Planner — build complete\n');
  console.log(`  Pages per theme : ${pageCount}`);
  console.log(`  Databases       : ${dbCount}`);
  console.log(`  Themes          : ${results.map((r) => r.theme.name).join(', ')}`);
  console.log(`  Total pages     : ${pageCount * results.length}\n`);
  for (const r of results) {
    const size = r.zip ? `${(fs.statSync(r.zip).size / 1024).toFixed(0)} KB` : 'folder only';
    console.log(`  ${r.theme.name.padEnd(8)} → ${path.relative(process.cwd(), r.zip ?? r.root)}  (${size})`);
  }
  console.log('');
}

main();
