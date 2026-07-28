import { h2, h3, bullets, todos, callout, table, quote, hr, stack, toggle } from '../lib/blocks.mjs';

export function plannerSection(ctx) {
  const { theme } = ctx;
  const [a1, a2, a3] = theme.accents;

  return {
    key: 'Planner',
    emoji: '📅',
    title: 'Planner',
    blurb: 'Day, week, month and year — all linked, all in one place.',
    hub: () =>
      stack(
        callout(a1, 'Your calendar layer. Start with the Daily Planner and zoom out as needed.'),
        h2('Choose your zoom level'),
        bullets([
          '**Daily Planner** — today\'s three priorities, hour blocks and a mood check-in.',
          '**Weekly Planner** — the seven-day spread with focus, meals and habits.',
          '**Monthly Planner** — the big picture, bills due and monthly goals.',
          '**Yearly Overview** — twelve months on one page for the long view.',
        ]),
        h2('People to remember'),
        bullets([
          '**Birthdays** — never scramble for a last-minute card again.',
          '**Contacts** — the humans who matter, with the details you always forget.',
        ]),
        hr(),
        quote('How we spend our days is, of course, how we spend our lives. — Annie Dillard'),
      ),
    pages: [
      {
        slug: 'Daily Planner',
        emoji: '☀️',
        title: 'Daily Planner',
        build: () =>
          stack(
            callout(a1, 'Duplicate this page each morning, or keep one rolling page — whichever you will actually do.'),
            h2('Today at a glance'),
            table(
              ['Date', 'Mood', 'Energy /10', 'Weather', 'Word for today'],
              [[' ', ' ', ' ', ' ', ' ']],
            ),
            h2('Top three priorities'),
            'If nothing else happens today, these three make it a good day.',
            todos(['Priority one', 'Priority two', 'Priority three']),
            h2('Time blocks'),
            table(
              ['Time', 'Focus', 'Done'],
              [
                ['06:00 – 08:00', 'Morning routine', '☐'],
                ['08:00 – 10:00', 'Deep work', '☐'],
                ['10:00 – 12:00', ' ', '☐'],
                ['12:00 – 13:00', 'Lunch + move', '☐'],
                ['13:00 – 15:00', ' ', '☐'],
                ['15:00 – 17:00', ' ', '☐'],
                ['17:00 – 19:00', 'Dinner + wind down', '☐'],
                ['19:00 – 21:00', 'Rest / personal', '☐'],
              ],
            ),
            h2('Everything else'),
            todos(['', '', '', '']),
            h2('Daily habits'),
            todos([
              'Water — 8 glasses',
              'Movement — 30 minutes',
              'Skincare, morning and night',
              'Read before bed',
              'Phone away an hour before sleep',
            ]),
            h2('Notes and thoughts'),
            '_Anything on your mind — it does not have to be tidy._',
            hr(),
            h2('End of day'),
            table(
              ['Prompt', 'Answer'],
              [
                ['One win today', ' '],
                ['One thing I am grateful for', ' '],
                ['One thing to carry into tomorrow', ' '],
              ],
            ),
          ),
      },
      {
        slug: 'Weekly Planner',
        emoji: '🗓️',
        title: 'Weekly Planner',
        build: () =>
          stack(
            callout(a2, 'Plan on Sunday, adjust on Wednesday, review on Friday.'),
            h2('This week'),
            table(
              ['Week of', 'Theme', 'Three big rocks'],
              [[' ', ' ', ' ']],
            ),
            h2('The seven-day spread'),
            table(
              ['Day', 'Main focus', 'Appointments', 'Dinner', 'Movement'],
              [
                ['Monday', ' ', ' ', ' ', ' '],
                ['Tuesday', ' ', ' ', ' ', ' '],
                ['Wednesday', ' ', ' ', ' ', ' '],
                ['Thursday', ' ', ' ', ' ', ' '],
                ['Friday', ' ', ' ', ' ', ' '],
                ['Saturday', ' ', ' ', ' ', ' '],
                ['Sunday', ' ', ' ', ' ', ' '],
              ],
            ),
            h2('Habit grid'),
            table(
              ['Habit', 'M', 'T', 'W', 'T', 'F', 'S', 'S'],
              [
                ['Water', '☐', '☐', '☐', '☐', '☐', '☐', '☐'],
                ['Movement', '☐', '☐', '☐', '☐', '☐', '☐', '☐'],
                ['Sleep by 11pm', '☐', '☐', '☐', '☐', '☐', '☐', '☐'],
                ['Read', '☐', '☐', '☐', '☐', '☐', '☐', '☐'],
                ['No spend', '☐', '☐', '☐', '☐', '☐', '☐', '☐'],
              ],
            ),
            h2('This week I need to'),
            todos(['', '', '', '', '']),
            hr(),
            h2('Friday review'),
            table(
              ['Question', 'Notes'],
              [
                ['What moved forward?', ' '],
                ['What stalled, and why?', ' '],
                ['What rolls into next week?', ' '],
              ],
            ),
          ),
      },
      {
        slug: 'Monthly Planner',
        emoji: '📆',
        title: 'Monthly Planner',
        build: () =>
          stack(
            callout(a3, 'The altitude where goals and calendars finally meet.'),
            h2('Month overview'),
            table(
              ['Month', 'Intention', 'Budget set', 'Goals set'],
              [[' ', ' ', '☐', '☐']],
            ),
            h2('Key dates'),
            table(
              ['Date', 'What', 'Type', 'Prep needed'],
              [
                [' ', ' ', 'Birthday', ' '],
                [' ', ' ', 'Bill due', ' '],
                [' ', ' ', 'Appointment', ' '],
                [' ', ' ', 'Deadline', ' '],
              ],
            ),
            h2('Monthly goals'),
            todos([
              'Personal — ',
              'Work or study — ',
              'Health — ',
              'Money — ',
              'Fun — ',
            ]),
            h2('Bills due this month'),
            table(
              ['Bill', 'Amount', 'Due', 'Paid'],
              [
                ['Rent / mortgage', ' ', ' ', '☐'],
                ['Utilities', ' ', ' ', '☐'],
                ['Phone + internet', ' ', ' ', '☐'],
                ['Subscriptions', ' ', ' ', '☐'],
                ['Insurance', ' ', ' ', '☐'],
              ],
            ),
            h2('Month in review'),
            table(
              ['Prompt', 'Reflection'],
              [
                ['Highlight of the month', ' '],
                ['Hardest moment', ' '],
                ['What I learned', ' '],
                ['What I am carrying forward', ' '],
                ['Rate the month /10', ' '],
              ],
            ),
          ),
      },
      {
        slug: 'Yearly Overview',
        emoji: '🎯',
        title: 'Yearly Overview',
        build: () =>
          stack(
            callout(a1, 'Twelve months on one page. Revisit it every quarter.'),
            h2('2026 at a glance'),
            table(
              ['Month', 'Theme', 'Big event', 'Goal', 'Done'],
              [
                ['January', 'Fresh start', ' ', ' ', '☐'],
                ['February', 'Consistency', ' ', ' ', '☐'],
                ['March', 'Momentum', ' ', ' ', '☐'],
                ['April', 'Spring reset', ' ', ' ', '☐'],
                ['May', 'Growth', ' ', ' ', '☐'],
                ['June', 'Halfway check', ' ', ' ', '☐'],
                ['July', 'Rest + play', ' ', ' ', '☐'],
                ['August', 'Adventure', ' ', ' ', '☐'],
                ['September', 'Back to focus', ' ', ' ', '☐'],
                ['October', 'Depth', ' ', ' ', '☐'],
                ['November', 'Finish strong', ' ', ' ', '☐'],
                ['December', 'Reflect + close', ' ', ' ', '☐'],
              ],
            ),
            h2('Word of the year'),
            '> _Write it big. Come back to it when you drift._',
            h2('Twelve things I want from this year'),
            todos(['', '', '', '', '', '', '', '', '', '', '', '']),
            hr(),
            h2('Quarterly checkpoints'),
            table(
              ['Quarter', 'On track?', 'What needs to change'],
              [
                ['Q1 · Jan–Mar', ' ', ' '],
                ['Q2 · Apr–Jun', ' ', ' '],
                ['Q3 · Jul–Sep', ' ', ' '],
                ['Q4 · Oct–Dec', ' ', ' '],
              ],
            ),
          ),
      },
      {
        slug: 'Birthdays',
        emoji: '🎂',
        title: 'Birthdays',
        build: () =>
          stack(
            callout(a2, 'Set a reminder two weeks out — that is enough time to order something good.'),
            'Use the database below. Sort by month and you have a rolling gift calendar.',
          ),
        db: {
          name: 'Birthdays',
          headers: ['Name', 'Date', 'Relationship', 'Gift ideas', 'Budget', 'Sorted'],
          rows: [
            ['Mum', '1986-03-14', 'Family', 'Ceramic mug, favourite tea', '40', 'No'],
            ['Sam', '1994-07-02', 'Friend', 'Concert tickets', '60', 'No'],
            ['Alex', '1991-11-23', 'Partner', 'Weekend away', '200', 'No'],
          ],
        },
      },
      {
        slug: 'Contacts',
        emoji: '📇',
        title: 'Contacts',
        build: () =>
          stack(
            callout(a3, 'The details you always hunt for: the good dentist, the reliable plumber, your NI number contact.'),
            'Group by category and you will never dig through old messages again.',
          ),
        db: {
          name: 'Contacts',
          headers: ['Name', 'Category', 'Phone', 'Email', 'Address', 'Notes'],
          rows: [
            ['Dr. Rivera', 'Medical', '', '', '', 'GP — books up fast, call early'],
            ['J. Okafor', 'Home', '', '', '', 'Plumber, fair rates'],
            ['Priya S.', 'Work', '', '', '', 'Manager'],
          ],
        },
      },
    ],
  };
}
