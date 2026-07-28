# 2026 Life Planner — Notion Template

An original all-in-one Notion life planner: **60 pages + 18 databases (79 importable items) per theme**, in **four themes** — Neutral, Rose, Sage and Mocha.

Built as a clean-room implementation of a commonly advertised planner feature set. All page copy, structure, sample data and cover art are original to this repository.

## Quick start

```bash
node build.mjs        # generate all four theme bundles + zips
node build.mjs --no-zip
node verify.mjs       # feature coverage, theme parity, CSV integrity
```

Output lands in `export/`, one folder and one `.zip` per theme.

## Importing into Notion

1. Unzip the theme you want.
2. Notion → sidebar → **Import** → **Markdown & CSV**.
3. Select the **whole unzipped folder**, not the individual files.
4. Open `2026 Life Planner - <Theme>` — that is your dashboard.

Each bundle ships a `READ ME FIRST.md` with the same steps plus troubleshooting, and a `Covers/` folder containing all four cover images so you can switch theme at any time.

## What's inside

| Section | Pages | Highlights |
| --- | --- | --- |
| 📅 Planner | 6 | Daily, weekly, monthly, yearly, birthdays, contacts |
| 💰 Finances | 9 | Balance, budget, income/expenses, savings, debt, subscriptions, wishlist |
| 🏃 Wellness | 8 | Workouts, fitness progress, recipes, meal planner, groceries |
| 🎬 Lifestyle | 5 | Books, TV/film, travel, bucket list |
| ⚡ Productivity | 9 | Learning hub, work hub, tasks, habits, brain dump, cleaning, wardrobe |
| 🌟 Future You | 3 | Goals, vision board, manifestation journal |
| 🌙 Self-Care | 10 | Sleep, mood, hydration, skincare, cycle, symptoms, three journals |

Plus a dashboard, Getting Started and a Weekly Reset ritual page.

## Repository layout

```
life-planner-2026/
├── build.mjs          # generator — writes every theme bundle
├── verify.mjs         # coverage + integrity checks
├── lib/
│   ├── themes.mjs     # the four theme definitions
│   └── blocks.mjs     # Markdown block helpers
├── content/           # one module per section
│   ├── core.mjs           planner.mjs    finances.mjs
│   ├── wellness.mjs       lifestyle.mjs  productivity.mjs
│   └── future-you.mjs     self-care.mjs
├── assets/            # cover art (source images)
└── export/            # generated output — not committed
```

## Editing

Content lives in `content/*.mjs` as plain data and helper calls, so changing copy never means touching the build logic. Add a page by appending to a section's `pages` array:

```js
{
  slug: 'My New Page',
  emoji: '📝',
  title: 'My New Page',
  build: () => stack(callout(a1, 'Intro line'), h2('A heading'), todos(['First item'])),
  db: { name: 'My Data', headers: ['Name', 'Status'], rows: [['', 'Todo']] }, // optional
}
```

Then re-run `node build.mjs && node verify.mjs`.

## Notes

- Works on Notion's **free** plan; no paid features are used.
- Import is desktop/web only — the Notion mobile app has no import option.
- Covers are 1920px JPEGs (~200 KB each) to keep bundles small; sources can be regenerated at any resolution.
