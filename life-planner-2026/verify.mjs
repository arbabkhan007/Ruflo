#!/usr/bin/env node
/**
 * Coverage + integrity check for the generated bundles.
 *
 * 1. Confirms every feature advertised in the source listing has a real page.
 * 2. Confirms all four theme bundles are structurally identical.
 * 3. Confirms every CSV has a consistent column count on every row.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { THEMES, THEME_KEYS } from './lib/themes.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(__dirname, 'export');

/** Every feature bullet from the original listing description. */
const REQUIRED = {
  Planner: ['Daily Planner', 'Weekly Planner', 'Monthly Planner', 'Birthdays', 'Contacts'],
  Finances: [
    'Balance Tracker', 'Income + Expenses', 'My Accounts', 'Budget Tracker',
    'Subscription Tracker', 'Savings Challenge', 'Savings + Debt Tracker',
    'Savings Goals', 'Wishlist',
  ],
  Wellness: [
    'Workout Planner', 'My Workouts', 'Fitness Challenge', 'Fitness Progress',
    'Recipe Book', 'Meal Planner', 'Kitchen Inventory', 'Grocery List',
  ],
  Lifestyle: ['TV + Films', 'Reading Journal', 'Reading Challenge', 'Adventures', 'Bucket List'],
  Productivity: [
    'Learning Hub', 'Work Hub', 'Master To-Do List', 'Routine + Habit Tracker',
    'Reset Routine', 'Brain Dump', 'Decision Journal', 'Cleaning Schedule',
    'Wardrobe Organiser',
  ],
  'Future You': ['Goals', 'Vision Board', 'Manifestation Journal'],
  'Self-Care': [
    'Skincare Tracker', 'Sleep Tracker', 'Medication Tracker', 'Hydration Tracker',
    'Mood Tracker', 'Period Tracker', 'Symptom Tracker', 'My Journal',
    'My Gratitude Journal', 'My Dream Journal',
  ],
};

/** Sub-features that must appear as content within a named page. */
const NESTED = {
  'Learning Hub': ['Schedule', 'Courses', 'Notes', 'Assignments', 'Exams', 'Pomodoro'],
  'Work Hub': ['Schedule', 'Projects', 'Tasks', 'Timesheet', 'Applications', 'Pomodoro'],
  Adventures: ['Upcoming trips', 'Places visited', 'packing list'],
};

let failures = 0;
const fail = (m) => { console.error(`  ✗ ${m}`); failures += 1; };

console.log('\n  Verifying 2026 Life Planner bundles\n');

// ---- 1. Feature coverage (checked on the Neutral bundle) ----
const base = path.join(OUT, '2026-Life-Planner-Neutral', '2026 Life Planner - Neutral');
let checked = 0;

for (const [section, pages] of Object.entries(REQUIRED)) {
  const dir = path.join(base, section);
  if (!fs.existsSync(dir)) { fail(`missing section folder: ${section}`); continue; }
  if (!fs.existsSync(path.join(base, `${section}.md`))) fail(`missing section hub: ${section}.md`);

  for (const page of pages) {
    const file = path.join(dir, `${page.replace(/[\\/:*?"<>|]/g, '-')}.md`);
    if (!fs.existsSync(file)) { fail(`missing page: ${section} / ${page}`); continue; }

    const body = fs.readFileSync(file, 'utf8');
    if (body.trim().length < 120) fail(`page too thin: ${section} / ${page}`);

    for (const needle of NESTED[page] ?? []) {
      if (!body.toLowerCase().includes(needle.toLowerCase())) {
        fail(`"${page}" missing sub-feature: ${needle}`);
      }
    }
    checked += 1;
  }
}
console.log(`  ✓ ${checked} advertised features present`);

// ---- 2. Theme parity ----
const listing = (root) =>
  fs.readdirSync(root, { recursive: true })
    .map((p) => String(p).replace(/Neutral|Rose|Sage|Mocha/g, 'THEME'))
    .sort()
    .join('\n');

const reference = listing(path.join(OUT, '2026-Life-Planner-Neutral'));
for (const key of THEME_KEYS.slice(1)) {
  const name = THEMES[key].name;
  const other = listing(path.join(OUT, `2026-Life-Planner-${name}`));
  if (other !== reference) fail(`theme ${name} differs in structure from Neutral`);
}
console.log(`  ✓ all ${THEME_KEYS.length} themes structurally identical`);

// ---- 3. CSV integrity ----
let csvCount = 0;
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
  const full = path.join(d, e.name);
  return e.isDirectory() ? walk(full) : [full];
});

/** Count fields in a CSV row, respecting RFC-4180 double-quoted cells. */
function countFields(line) {
  let fields = 1;
  let inQuotes = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') i += 1; // escaped quote
      else inQuotes = !inQuotes;
    } else if (ch === ',' && !inQuotes) {
      fields += 1;
    }
  }
  return { fields, balanced: !inQuotes };
}

for (const file of walk(path.join(OUT, '2026-Life-Planner-Neutral'))) {
  if (!file.endsWith('.csv')) continue;
  const rows = fs.readFileSync(file, 'utf8').trim().split('\n');
  const cols = countFields(rows[0]).fields;
  rows.forEach((r, i) => {
    const { fields, balanced } = countFields(r);
    if (!balanced) fail(`${path.basename(file)} row ${i + 1} has an unbalanced quote`);
    if (fields !== cols) {
      fail(`${path.basename(file)} row ${i + 1} has ${fields} cols, expected ${cols}`);
    }
  });
  if (rows.length < 2) fail(`${path.basename(file)} has no sample rows`);
  csvCount += 1;
}
console.log(`  ✓ ${csvCount} databases well-formed`);

// ---- 4. Bundle deliverables ----
for (const key of THEME_KEYS) {
  const name = THEMES[key].name;
  const root = path.join(OUT, `2026-Life-Planner-${name}`);
  if (!fs.existsSync(path.join(root, 'READ ME FIRST.md'))) fail(`${name}: missing READ ME FIRST`);
  const covers = fs.readdirSync(path.join(root, 'Covers'));
  if (covers.length !== 4) fail(`${name}: expected 4 covers, found ${covers.length}`);
  if (!fs.existsSync(`${root}.zip`)) fail(`${name}: missing zip`);
}
console.log('  ✓ readme, 4 covers and zip in every bundle');

const pages = walk(path.join(OUT, '2026-Life-Planner-Neutral')).filter((f) => f.endsWith('.md')).length;
console.log(`\n  ${pages} pages + ${csvCount} databases = ${pages + csvCount} importable items per theme`);

if (failures) {
  console.error(`\n  ${failures} check(s) failed\n`);
  process.exit(1);
}
console.log('  All checks passed\n');
