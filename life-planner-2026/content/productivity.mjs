import { h2, h3, bullets, todos, callout, table, quote, hr, stack, toggle, numbered } from '../lib/blocks.mjs';

export function productivitySection(ctx) {
  const { theme } = ctx;
  const [a1, a2, a3] = theme.accents;

  return {
    key: 'Productivity',
    emoji: '⚡',
    title: 'Productivity',
    blurb: 'Study, work, tasks, habits and a place to put everything rattling around your head.',
    hub: () =>
      stack(
        callout(a1, 'The second brain. Capture everything, decide later, forget nothing.'),
        h2('Hubs'),
        bullets([
          '**Learning Hub** — schedule, courses, notes, assignments, exams, Pomodoro timer.',
          '**Work Hub** — schedule, projects, tasks, timesheet, applications, Pomodoro timer.',
        ]),
        h2('Daily drivers'),
        bullets([
          '**Master To-Do List** — the single source of truth for every task.',
          '**Routine + Habit Tracker** — the things you want to do without thinking.',
          '**Reset Routine** — for when everything has slipped.',
          '**Brain Dump** — the inbox for your mind.',
          '**Decision Journal** — for choices worth remembering how you made.',
          '**Cleaning Schedule** — daily, weekly, monthly, seasonal.',
          '**Wardrobe Organiser** — what you own, what you wear, what to let go.',
        ]),
        hr(),
        quote('Your mind is for having ideas, not holding them. — David Allen'),
      ),
    pages: [
      {
        slug: 'Learning Hub',
        emoji: '🎓',
        title: 'Learning Hub',
        build: () =>
          stack(
            callout(a1, 'Everything you are studying, in one place.'),
            h2('Class schedule'),
            table(
              ['Time', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
              [
                ['09:00', ' ', ' ', ' ', ' ', ' '],
                ['11:00', ' ', ' ', ' ', ' ', ' '],
                ['13:00', ' ', ' ', ' ', ' ', ' '],
                ['15:00', ' ', ' ', ' ', ' ', ' '],
                ['17:00', ' ', ' ', ' ', ' ', ' '],
              ],
            ),
            h2('Courses'),
            table(
              ['Course', 'Code', 'Tutor', 'Credits', 'Grade so far'],
              [
                [' ', ' ', ' ', ' ', ' '],
                [' ', ' ', ' ', ' ', ' '],
                [' ', ' ', ' ', ' ', ' '],
              ],
            ),
            h2('Assignments + exams'),
            table(
              ['Task', 'Course', 'Type', 'Due', 'Weight %', 'Status'],
              [
                [' ', ' ', 'Assignment', ' ', ' ', 'Not started'],
                [' ', ' ', 'Exam', ' ', ' ', 'Not started'],
              ],
            ),
            h2('Notes'),
            'Create a sub-page per topic. Summarise in your own words within 24 hours of the lecture — that is where the learning actually happens.',
            hr(),
            h3('Pomodoro timer'),
            table(
              ['Round', 'Focus', 'Break', 'Done'],
              [
                ['1', '25 min', '5 min', '☐'],
                ['2', '25 min', '5 min', '☐'],
                ['3', '25 min', '5 min', '☐'],
                ['4', '25 min', '20 min long break', '☐'],
              ],
            ),
            toggle(
              'How to actually use Pomodoro',
              'Pick one task. Set 25 minutes. When the timer runs, you work on that task only — no tab switching. When it rings, stop even mid-sentence and take the break away from the screen. Four rounds, then a longer rest. The discipline is in the breaks, not the focus.',
            ),
          ),
      },
      {
        slug: 'Work Hub',
        emoji: '💼',
        title: 'Work Hub',
        build: () =>
          stack(
            callout(a2, 'Projects, tasks, hours and applications — the professional layer.'),
            h2('Work schedule'),
            table(
              ['Day', 'Priority', 'Meetings', 'Deep work block'],
              [
                ['Monday', ' ', ' ', ' '],
                ['Tuesday', ' ', ' ', ' '],
                ['Wednesday', ' ', ' ', ' '],
                ['Thursday', ' ', ' ', ' '],
                ['Friday', ' ', ' ', ' '],
              ],
            ),
            h2('Projects'),
            table(
              ['Project', 'Owner', 'Status', 'Deadline', 'Next action'],
              [
                [' ', ' ', 'In progress', ' ', ' '],
                [' ', ' ', 'Planning', ' ', ' '],
              ],
            ),
            h2('Work timesheet'),
            table(
              ['Date', 'Project', 'Hours', 'Billable', 'Notes'],
              [
                [' ', ' ', ' ', '☐', ' '],
                [' ', ' ', ' ', '☐', ' '],
                [' ', ' ', ' ', '☐', ' '],
              ],
            ),
            h2('Job applications'),
            table(
              ['Company', 'Role', 'Applied', 'Stage', 'Follow up', 'Notes'],
              [
                [' ', ' ', ' ', 'Applied', ' ', ' '],
                [' ', ' ', ' ', 'Interview', ' ', ' '],
              ],
            ),
            hr(),
            h3('Pomodoro timer'),
            table(
              ['Round', 'Focus', 'Break', 'Done'],
              [
                ['1', '25 min', '5 min', '☐'],
                ['2', '25 min', '5 min', '☐'],
                ['3', '25 min', '5 min', '☐'],
                ['4', '25 min', '20 min long break', '☐'],
              ],
            ),
          ),
      },
      {
        slug: 'Master To-Do List',
        emoji: '✅',
        title: 'Master To-Do List',
        build: () =>
          stack(
            callout(a3, 'One list to rule them all. If it is not here, it does not exist.'),
            'Filter by "Today" each morning. Review the whole thing every Sunday.',
          ),
        db: {
          name: 'Master To-Do List',
          headers: ['Task', 'Area', 'Priority', 'Due', 'Status', 'Effort', 'Notes'],
          rows: [
            ['', 'Personal', 'High', '', 'Not started', 'Quick', ''],
            ['', 'Work', 'Medium', '', 'In progress', 'Medium', ''],
            ['', 'Home', 'Low', '', 'Not started', 'Long', ''],
          ],
        },
      },
      {
        slug: 'Routine + Habit Tracker',
        emoji: '🔂',
        title: 'Routine + Habit Tracker',
        build: () =>
          stack(
            callout(a1, 'Two habits at a time. Any more and none of them stick.'),
            h2('Morning routine'),
            todos([
              'Wake at a consistent time',
              'Water before coffee',
              'Move for ten minutes',
              'Review the day\'s top three',
              'No phone for the first thirty minutes',
            ]),
            h2('Evening routine'),
            todos([
              'Tidy one surface',
              'Lay out tomorrow\'s clothes',
              'Screens off an hour before bed',
              'Skincare',
              'Read a few pages',
            ]),
            hr(),
            h2('Monthly habit grid'),
            table(
              ['Habit', 'W1', 'W2', 'W3', 'W4', 'Streak'],
              [
                [' ', ' ', ' ', ' ', ' ', ' '],
                [' ', ' ', ' ', ' ', ' ', ' '],
                [' ', ' ', ' ', ' ', ' ', ' '],
                [' ', ' ', ' ', ' ', ' ', ' '],
              ],
            ),
            toggle(
              'Making a habit stick',
              numbered([
                '**Make it obvious** — attach it to something you already do. "After I pour coffee, I write three lines."',
                '**Make it small** — so small it feels silly to skip. Two minutes counts.',
                '**Make it visible** — tick the box. The chain becomes its own motivation.',
                '**Never miss twice** — one slip is an accident, two is the start of a new pattern.',
              ]),
            ),
          ),
      },
      {
        slug: 'Reset Routine',
        emoji: '🧹',
        title: 'Reset Routine',
        build: () =>
          stack(
            callout(a2, 'For when it has all slipped. No guilt — just work the list top to bottom.'),
            h2('Fifteen-minute emergency reset'),
            todos([
              'Fill a bin bag with actual rubbish',
              'Put everything that belongs elsewhere in one basket',
              'Clear the kitchen sink',
              'Make the bed',
              'Open a window',
            ]),
            h2('The one-hour reset'),
            todos([
              'Empty the basket from above',
              'One load of laundry, start to finish',
              'Wipe the kitchen surfaces and hob',
              'Clean the bathroom sink and mirror',
              'Vacuum the main living space',
              'Clear the desk completely',
            ]),
            h2('Digital reset'),
            todos([
              'Inbox to zero',
              'Close all tabs',
              'Clear the desktop',
              'Empty the Brain Dump',
              'Delete photos you do not want',
              'Unsubscribe from three mailing lists',
            ]),
            h2('Mind reset'),
            todos([
              'Write down everything worrying you',
              'Circle what you can control',
              'Pick one small action for each circled item',
              'Go for a walk without your phone',
            ]),
            hr(),
            callout(a3, 'You do not need to do all four. Pick the one causing the most friction right now.'),
          ),
      },
      {
        slug: 'Brain Dump',
        emoji: '🧠',
        title: 'Brain Dump',
        build: () =>
          stack(
            callout(a1, 'Write first, organise never. This page is allowed to be a mess.'),
            'Everything goes here: half-ideas, errands, worries, things to google, gift ideas, that thing you keep forgetting.',
            hr(),
            h2('Dump'),
            bullets(['', '', '', '', '', '']),
            hr(),
            h2('Sorted on Sunday'),
            table(
              ['Item', 'Becomes', 'Where it went'],
              [
                [' ', 'Task', 'Master To-Do List'],
                [' ', 'Idea', 'Keep here'],
                [' ', 'Purchase', 'Wishlist'],
                [' ', 'Nothing', 'Deleted'],
              ],
            ),
            callout(a2, 'The rule: nothing stays in the dump for more than a week. Promote it or delete it.'),
          ),
      },
      {
        slug: 'Decision Journal',
        emoji: '🤔',
        title: 'Decision Journal',
        build: () =>
          stack(
            callout(a3, 'Record the decision *and* your reasoning. Reviewing it later is how judgement improves.'),
            h2('New decision'),
            table(
              ['Field', 'Notes'],
              [
                ['The decision', ' '],
                ['Date', ' '],
                ['Options considered', ' '],
                ['What I chose', ' '],
                ['Why', ' '],
                ['What I expect to happen', ' '],
                ['How I felt (tired? rushed? calm?)', ' '],
                ['Review on', ' '],
              ],
            ),
            hr(),
            h2('Decision log'),
            table(
              ['Date', 'Decision', 'Expected outcome', 'Actual outcome', 'Lesson'],
              [
                [' ', ' ', ' ', ' ', ' '],
                [' ', ' ', ' ', ' ', ' '],
              ],
            ),
            toggle(
              'Why bother?',
              'Hindsight rewrites memory. Without a record you will remember good outcomes as good decisions, and that teaches you nothing. Writing the reasoning down at the time is the only way to tell a good call from a lucky one.',
            ),
          ),
      },
      {
        slug: 'Cleaning Schedule',
        emoji: '🧽',
        title: 'Cleaning Schedule',
        build: () =>
          stack(
            callout(a1, 'Spread across the week so no single day is miserable.'),
            h2('Daily — ten minutes'),
            todos([
              'Make the bed',
              'Wash up or load the dishwasher',
              'Wipe kitchen surfaces',
              'One tidy-up lap of the main room',
            ]),
            h2('Weekly'),
            table(
              ['Day', 'Task'],
              [
                ['Monday', 'Laundry'],
                ['Tuesday', 'Bathrooms'],
                ['Wednesday', 'Vacuum + mop'],
                ['Thursday', 'Dust + surfaces'],
                ['Friday', 'Kitchen deep-clean'],
                ['Saturday', 'Bedding + towels'],
                ['Sunday', 'Reset + plan the week'],
              ],
            ),
            h2('Monthly'),
            todos([
              'Fridge clear-out',
              'Windows and mirrors',
              'Skirting boards',
              'Wash pillow cases and throws',
              'Descale kettle and shower head',
            ]),
            h2('Seasonal'),
            todos([
              'Wardrobe changeover',
              'Oven deep-clean',
              'Behind and under the furniture',
              'Declutter one room properly',
              'Check smoke alarm batteries',
            ]),
          ),
      },
      {
        slug: 'Wardrobe Organiser',
        emoji: '👗',
        title: 'Wardrobe Organiser',
        build: () =>
          stack(
            callout(a2, 'If you have not worn it in a year, it is storage — not a wardrobe.'),
            'Track cost per wear. It changes what "expensive" means.',
          ),
        db: {
          name: 'Wardrobe',
          headers: ['Item', 'Category', 'Colour', 'Season', 'Times worn', 'Cost', 'Keep'],
          rows: [
            ['', 'Tops', '', 'All year', '0', '', 'Yes'],
            ['', 'Bottoms', '', 'All year', '0', '', 'Yes'],
            ['', 'Outerwear', '', 'Winter', '0', '', 'Yes'],
            ['', 'Shoes', '', 'All year', '0', '', 'Yes'],
          ],
        },
      },
    ],
  };
}
