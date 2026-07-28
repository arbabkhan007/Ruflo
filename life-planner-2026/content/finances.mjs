import { h2, bullets, todos, callout, table, quote, hr, stack, toggle } from '../lib/blocks.mjs';

export function financesSection(ctx) {
  const { theme } = ctx;
  const [a1, a2, a3] = theme.accents;

  return {
    key: 'Finances',
    emoji: '💰',
    title: 'Finances',
    blurb: 'Accounts, budget, savings and debt — the honest numbers, in one place.',
    hub: () =>
      stack(
        callout(a1, 'Money clarity beats money guilt. Log it, look at it, move on.'),
        h2('Start here'),
        bullets([
          '**Balance Tracker** — one number per account, updated monthly.',
          '**Budget Tracker** — what you planned versus what actually happened.',
          '**Income + Expenses** — the raw log everything else is built on.',
        ]),
        h2('Then build'),
        bullets([
          '**Savings Goals** and the **Savings Challenge** — make it a game.',
          '**Savings + Debt Tracker** — watch the balance flip from red to black.',
          '**Subscription Tracker** — the silent budget killer.',
          '**Wishlist** — a waiting room for wants, so they stop becoming impulse buys.',
        ]),
        hr(),
        quote('A budget is telling your money where to go instead of wondering where it went. — John C. Maxwell'),
      ),
    pages: [
      {
        slug: 'Balance Tracker',
        emoji: '⚖️',
        title: 'Balance Tracker',
        build: () =>
          stack(
            callout(a1, 'Update on the first of the month. Five minutes, and you always know where you stand.'),
            h2('Net worth snapshot'),
            table(
              ['Month', 'Cash + savings', 'Investments', 'Debt', 'Net worth', 'Change'],
              [
                ['January', ' ', ' ', ' ', ' ', ' '],
                ['February', ' ', ' ', ' ', ' ', ' '],
                ['March', ' ', ' ', ' ', ' ', ' '],
                ['April', ' ', ' ', ' ', ' ', ' '],
                ['May', ' ', ' ', ' ', ' ', ' '],
                ['June', ' ', ' ', ' ', ' ', ' '],
                ['July', ' ', ' ', ' ', ' ', ' '],
                ['August', ' ', ' ', ' ', ' ', ' '],
                ['September', ' ', ' ', ' ', ' ', ' '],
                ['October', ' ', ' ', ' ', ' ', ' '],
                ['November', ' ', ' ', ' ', ' ', ' '],
                ['December', ' ', ' ', ' ', ' ', ' '],
              ],
            ),
            hr(),
            toggle(
              'How to calculate net worth',
              'Add every account balance you own (current, savings, investments, pension). Subtract everything you owe (cards, loans, overdraft). The result can be negative — that is completely normal and still worth tracking, because the trend is the point.',
            ),
          ),
      },
      {
        slug: 'My Accounts',
        emoji: '🏦',
        title: 'My Accounts',
        build: () =>
          stack(
            callout(a2, 'Every account in one list — including the one you forgot about.'),
            'Keep balances rounded. This is a map, not an audit.',
          ),
        db: {
          name: 'My Accounts',
          headers: ['Account', 'Type', 'Institution', 'Balance', 'Interest %', 'Purpose'],
          rows: [
            ['Everyday current', 'Current', '', '0', '0', 'Bills and daily spending'],
            ['Emergency fund', 'Savings', '', '0', '0', 'Three months of costs'],
            ['Holiday pot', 'Savings', '', '0', '0', 'Travel'],
            ['Credit card', 'Credit', '', '0', '0', 'Paid in full monthly'],
          ],
        },
      },
      {
        slug: 'Income + Expenses',
        emoji: '💸',
        title: 'Income + Expenses',
        build: () =>
          stack(
            callout(a3, 'The habit that changes everything: log it the day it happens.'),
            'Filter by month, group by category, and the picture builds itself.',
          ),
        db: {
          name: 'Income and Expenses',
          headers: ['Date', 'Description', 'Type', 'Category', 'Amount', 'Account', 'Necessary'],
          rows: [
            ['2026-01-02', 'Salary', 'Income', 'Salary', '3200', 'Everyday current', 'Yes'],
            ['2026-01-03', 'Weekly food shop', 'Expense', 'Groceries', '86.40', 'Everyday current', 'Yes'],
            ['2026-01-05', 'Coffee', 'Expense', 'Eating out', '4.20', 'Everyday current', 'No'],
            ['2026-01-07', 'Rent', 'Expense', 'Housing', '1150', 'Everyday current', 'Yes'],
          ],
        },
      },
      {
        slug: 'Budget Tracker',
        emoji: '📊',
        title: 'Budget Tracker',
        build: () =>
          stack(
            callout(a1, 'Planned versus actual. The gap between them is where the lesson lives.'),
            h2('Monthly budget'),
            table(
              ['Category', 'Planned', 'Actual', 'Difference', 'Notes'],
              [
                ['Housing', ' ', ' ', ' ', ' '],
                ['Utilities', ' ', ' ', ' ', ' '],
                ['Groceries', ' ', ' ', ' ', ' '],
                ['Transport', ' ', ' ', ' ', ' '],
                ['Health', ' ', ' ', ' ', ' '],
                ['Subscriptions', ' ', ' ', ' ', ' '],
                ['Eating out', ' ', ' ', ' ', ' '],
                ['Shopping', ' ', ' ', ' ', ' '],
                ['Fun + hobbies', ' ', ' ', ' ', ' '],
                ['Savings', ' ', ' ', ' ', ' '],
                ['Debt payments', ' ', ' ', ' ', ' '],
                ['**Total**', ' ', ' ', ' ', ' '],
              ],
            ),
            hr(),
            h2('The 50 / 30 / 20 starting point'),
            table(
              ['Bucket', 'Share', 'Covers', 'Your target'],
              [
                ['Needs', '50%', 'Rent, food, transport, bills', ' '],
                ['Wants', '30%', 'Eating out, hobbies, shopping', ' '],
                ['Future', '20%', 'Savings, investing, extra debt payments', ' '],
              ],
            ),
            callout(a2, 'If the split does not fit your life, change the numbers — not your sense of self-worth.'),
          ),
      },
      {
        slug: 'Subscription Tracker',
        emoji: '🔁',
        title: 'Subscription Tracker',
        build: () =>
          stack(
            callout(a3, 'Add up the annual column once. It is always more than you think.'),
            'Review every three months and cancel anything you did not open.',
          ),
        db: {
          name: 'Subscriptions',
          headers: ['Service', 'Category', 'Cost', 'Billing', 'Annual cost', 'Renews', 'Keep'],
          rows: [
            ['Streaming', 'Entertainment', '12.99', 'Monthly', '155.88', '', 'Yes'],
            ['Music', 'Entertainment', '10.99', 'Monthly', '131.88', '', 'Yes'],
            ['Cloud storage', 'Utility', '2.99', 'Monthly', '35.88', '', 'Yes'],
            ['Gym', 'Health', '32.00', 'Monthly', '384.00', '', 'Review'],
          ],
        },
      },
      {
        slug: 'Savings Challenge',
        emoji: '🎰',
        title: 'Savings Challenge',
        build: () =>
          stack(
            callout(a1, 'Pick one challenge. Tick the boxes. Watch it compound.'),
            h2('52-week challenge'),
            'Save the week number each week — week 1 saves 1, week 52 saves 52. Total: **1,378**.',
            table(
              ['Weeks', 'Amount each', 'Running total', 'Done'],
              [
                ['1 – 13', '1 – 13', '91', '☐'],
                ['14 – 26', '14 – 26', '351', '☐'],
                ['27 – 39', '27 – 39', '780', '☐'],
                ['40 – 52', '40 – 52', '1,378', '☐'],
              ],
            ),
            h2('100-envelope challenge'),
            'Number 100 envelopes, draw one at random each day, save that amount. Total: **5,050**.',
            h2('No-spend month'),
            todos([
              'Define your rules — what counts as essential?',
              'Tell someone so you stay honest',
              'Track what you almost bought',
              'Move the money you did not spend into savings on the last day',
            ]),
            hr(),
            h2('Progress log'),
            table(
              ['Week', 'Saved', 'Total', 'Feeling'],
              [
                [' ', ' ', ' ', ' '],
                [' ', ' ', ' ', ' '],
                [' ', ' ', ' ', ' '],
                [' ', ' ', ' ', ' '],
              ],
            ),
          ),
      },
      {
        slug: 'Savings + Debt Tracker',
        emoji: '📈',
        title: 'Savings + Debt Tracker',
        build: () =>
          stack(
            callout(a2, 'Two columns, one story: what is growing and what is shrinking.'),
            h2('Debt payoff'),
            table(
              ['Debt', 'Starting balance', 'Current', 'Rate %', 'Min payment', 'Target date'],
              [
                [' ', ' ', ' ', ' ', ' ', ' '],
                [' ', ' ', ' ', ' ', ' ', ' '],
                [' ', ' ', ' ', ' ', ' ', ' '],
              ],
            ),
            toggle(
              'Snowball or avalanche?',
              '**Snowball** — pay the smallest balance first. Slower mathematically, but the early wins keep you going.\n\n**Avalanche** — pay the highest interest rate first. Cheapest overall.\n\nThe best method is the one you will still be doing in six months.',
            ),
            h2('Savings growth'),
            table(
              ['Month', 'Emergency fund', 'Goal pot 1', 'Goal pot 2', 'Total'],
              [
                ['Q1', ' ', ' ', ' ', ' '],
                ['Q2', ' ', ' ', ' ', ' '],
                ['Q3', ' ', ' ', ' ', ' '],
                ['Q4', ' ', ' ', ' ', ' '],
              ],
            ),
          ),
      },
      {
        slug: 'Savings Goals',
        emoji: '🏆',
        title: 'Savings Goals',
        build: () =>
          stack(
            callout(a3, 'A goal with a deadline and a monthly number is a plan. Without them it is a wish.'),
            'Divide the target by the months remaining — that is your monthly contribution.',
          ),
        db: {
          name: 'Savings Goals',
          headers: ['Goal', 'Target', 'Saved', 'Deadline', 'Monthly needed', 'Priority', 'Status'],
          rows: [
            ['Emergency fund', '6000', '0', '2026-12-31', '500', 'High', 'In progress'],
            ['Trip to Japan', '3500', '0', '2026-09-01', '440', 'Medium', 'In progress'],
            ['New laptop', '1400', '0', '2026-06-01', '280', 'Low', 'Not started'],
          ],
        },
      },
      {
        slug: 'Wishlist',
        emoji: '🛍️',
        title: 'Wishlist',
        build: () =>
          stack(
            callout(a1, 'The 30-day rule: add it here, wait a month. If you still want it, buy it guilt-free.'),
            'Most things quietly stop mattering before the month is up.',
          ),
        db: {
          name: 'Wishlist',
          headers: ['Item', 'Price', 'Category', 'Added', 'Wait until', 'Still want it', 'Bought'],
          rows: [
            ['', '', 'Home', '', '', 'Ask me later', 'No'],
            ['', '', 'Clothes', '', '', 'Ask me later', 'No'],
            ['', '', 'Tech', '', '', 'Ask me later', 'No'],
          ],
        },
      },
    ],
  };
}
