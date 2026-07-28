import { h2, h3, bullets, todos, callout, table, quote, hr, stack, numbered, toggle } from '../lib/blocks.mjs';

export function coreSection(ctx) {
  const { theme } = ctx;
  const [a1, a2, a3] = theme.accents;

  return {
    key: 'core',
    pages: [
      {
        slug: 'Getting Started',
        emoji: '🚀',
        title: 'Getting Started',
        build: () =>
          stack(
            callout(a1, `Welcome to your 2026 Life Planner — ${theme.name} edition.`),
            'Everything in this workspace is yours to rename, recolour and rearrange. Nothing is locked. Read this page once, then delete it if you like.',
            hr(),
            h2('Set up in five minutes'),
            numbered([
              '**Duplicate this page** to your own workspace (top-right ••• → Duplicate) so you always keep a clean original.',
              '**Open the Dashboard** and pin it to your sidebar favourites — it is the front door to all 70+ pages.',
              '**Pick your theme.** Four covers ship with this planner: Neutral, Rose, Sage and Mocha. Swap any page cover from *Change cover → Upload*.',
              '**Fill in three things today:** one goal, one habit, one bill. Momentum beats a perfect setup.',
              '**Come back Sunday** and run the Weekly Reset. That single ritual is what keeps the whole system alive.',
            ]),
            hr(),
            h2('How the planner is organised'),
            table(
              ['Area', 'What lives there', 'Open it when'],
              [
                ['Planner', 'Daily, weekly, monthly and yearly views, birthdays, contacts', 'You are scheduling time'],
                ['Finances', 'Accounts, budget, income, expenses, savings, debt, wishlist', 'Money moves in or out'],
                ['Wellness', 'Workouts, fitness progress, recipes, meals, groceries', 'You are planning your body and your plate'],
                ['Lifestyle', 'Books, film, travel, bucket list', 'You want the fun stuff tracked too'],
                ['Productivity', 'Study hub, work hub, tasks, habits, routines, brain dump', 'You need to get things done'],
                ['Future You', 'Goals, vision board, manifestation journal', 'You are thinking further than this week'],
                ['Self-Care', 'Sleep, mood, hydration, skincare, cycle, journals', 'You are checking in with yourself'],
              ],
            ),
            hr(),
            h2('The three habits that make it stick'),
            bullets([
              '**Daily (2 min)** — open the Daily Planner, tick three priorities, log your mood and water.',
              '**Weekly (15 min)** — run the Reset Routine: clear the Brain Dump, review the Master To-Do List, plan the week ahead.',
              '**Monthly (30 min)** — reconcile the Budget Tracker, update Goals, and write one page in the Journal about what changed.',
            ]),
            hr(),
            h2('Good to know'),
            toggle(
              'Does this work on the free Notion plan?',
              'Yes. Every database, view and formula here works on a free personal plan. You never need a paid tier to use the planner.',
            ),
            toggle(
              'Can I use this on my phone?',
              'Yes, though it is designed desktop-first. On mobile, use the Dashboard links rather than the sidebar — far fewer taps.',
            ),
            toggle(
              'How do I add my own pages?',
              'Anywhere you see a section hub, press Enter at the bottom of the list and type `/page`. Add a link back to the hub so you can always find your way home.',
            ),
            toggle(
              'Will it still work in 2027?',
              'Yes. Nothing here is hard-coded to a single year — the date fields roll forward on their own. Archive the year you finish and carry on.',
            ),
            hr(),
            quote('Plans are worthless, but planning is everything. — Dwight D. Eisenhower'),
          ),
      },
      {
        slug: 'Weekly Reset',
        emoji: '🔄',
        title: 'Weekly Reset',
        build: () =>
          stack(
            callout(a2, 'Fifteen minutes, once a week. This is the keystone ritual.'),
            h2('1 · Clear'),
            todos([
              'Empty the Brain Dump into real tasks or delete it',
              'Inbox to zero — email, messages, notifications',
              'Close every stray browser tab and save what matters',
              'Tidy your desk and one surface in your home',
            ]),
            h2('2 · Review'),
            todos([
              'Read last week\'s Daily Planner entries — what actually happened?',
              'Update the Master To-Do List: done, deferred, dropped',
              'Check the Habit Tracker streaks without judging them',
              'Reconcile any spending that has not been logged',
            ]),
            h2('3 · Plan'),
            todos([
              'Pick the three outcomes that would make next week a win',
              'Block time for them before anything else claims the space',
              'Plan meals and build the Grocery List',
              'Look at the week ahead for birthdays, bills and deadlines',
            ]),
            h2('4 · Reflect'),
            table(
              ['Prompt', 'This week'],
              [
                ['What went well?', ' '],
                ['What drained me?', ' '],
                ['What am I grateful for?', ' '],
                ['What is one thing I will do differently?', ' '],
              ],
            ),
            hr(),
            callout(a3, 'Missed a week? Skip the guilt, start again here. The system is a tool, not a test.'),
          ),
      },
    ],
  };
}
