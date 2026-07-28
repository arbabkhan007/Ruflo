import { h2, bullets, todos, callout, table, quote, hr, stack, toggle, numbered } from '../lib/blocks.mjs';

export function futureYouSection(ctx) {
  const { theme } = ctx;
  const [a1, a2, a3] = theme.accents;

  return {
    key: 'Future You',
    emoji: '🌟',
    title: 'Future You',
    blurb: 'Goals, vision and the longer arc — where all of this is actually heading.',
    hub: () =>
      stack(
        callout(a1, 'Zoom out. This section is about the direction, not the daily.'),
        h2('Inside'),
        bullets([
          '**Goals** — structured, measurable, with a next action attached.',
          '**Vision Board** — the visual version, for when words are not enough.',
          '**Manifestation Journal** — intention setting and evidence gathering.',
        ]),
        hr(),
        quote('People overestimate what they can do in one year and underestimate what they can do in ten. — Bill Gates'),
      ),
    pages: [
      {
        slug: 'Goals',
        emoji: '🎯',
        title: 'Goals',
        build: () =>
          stack(
            callout(a1, 'A goal without a next action is a wish with better formatting.'),
            'Keep no more than five active at once. Everything else goes to "Someday".',
          ),
        db: {
          name: 'Goals',
          headers: ['Goal', 'Area', 'Why it matters', 'Measure of success', 'Deadline', 'Next action', 'Status'],
          rows: [
            ['', 'Health', '', '', '', '', 'Active'],
            ['', 'Money', '', '', '', '', 'Active'],
            ['', 'Career', '', '', '', '', 'Active'],
            ['', 'Relationships', '', '', '', '', 'Someday'],
            ['', 'Personal growth', '', '', '', '', 'Someday'],
          ],
        },
        extra: () =>
          stack(
            hr(),
            h2('Goal-setting worksheet'),
            table(
              ['Question', 'Your answer'],
              [
                ['What exactly do I want?', ' '],
                ['How will I know I have done it?', ' '],
                ['Why does it matter to me?', ' '],
                ['What is the very first step?', ' '],
                ['What usually stops me?', ' '],
                ['What will I do when that happens?', ' '],
                ['Who can hold me to it?', ' '],
              ],
            ),
            toggle(
              'Breaking a big goal down',
              numbered([
                'Write the goal as a finished outcome, in the past tense.',
                'Work backwards: what had to be true the month before?',
                'Keep working backwards to this week.',
                'Whatever this week\'s step is — that is the only thing you need to think about.',
              ]),
            ),
          ),
      },
      {
        slug: 'Vision Board',
        emoji: '🖼️',
        title: 'Vision Board',
        build: () =>
          stack(
            callout(a2, 'Drag images straight onto this page and arrange them in columns.'),
            h2('This year I am building towards'),
            table(
              ['Area', 'The picture in my head', 'One word'],
              [
                ['Home', ' ', ' '],
                ['Work', ' ', ' '],
                ['Health', ' ', ' '],
                ['Relationships', ' ', ' '],
                ['Adventure', ' ', ' '],
                ['Self', ' ', ' '],
              ],
            ),
            hr(),
            h2('Images'),
            '_Paste images below. Notion tip: type `/gallery` for a grid, or drop images side by side to make columns._',
            hr(),
            h2('Word of the year'),
            '> _One word. Write it here._',
            h2('A day in my ideal life'),
            table(
              ['Time', 'What I am doing'],
              [
                ['Morning', ' '],
                ['Midday', ' '],
                ['Afternoon', ' '],
                ['Evening', ' '],
              ],
            ),
            callout(a3, 'Look at this page on the first of each month. Notice what has quietly started happening.'),
          ),
      },
      {
        slug: 'Manifestation Journal',
        emoji: '✨',
        title: 'Manifestation Journal',
        build: () =>
          stack(
            callout(a1, 'Intention on one side, evidence on the other. The evidence column is the important one.'),
            h2('Monthly intentions'),
            table(
              ['Month', 'Intention', 'Evidence it is working'],
              [
                ['January', ' ', ' '],
                ['February', ' ', ' '],
                ['March', ' ', ' '],
                ['April', ' ', ' '],
                ['May', ' ', ' '],
                ['June', ' ', ' '],
                ['July', ' ', ' '],
                ['August', ' ', ' '],
                ['September', ' ', ' '],
                ['October', ' ', ' '],
                ['November', ' ', ' '],
                ['December', ' ', ' '],
              ],
            ),
            hr(),
            h2('Journal prompts'),
            bullets([
              'What would I attempt if I knew it would work out?',
              'What am I ready to stop carrying?',
              'Where am I already luckier than I admit?',
              'What would the version of me I am becoming do today?',
              'What am I pretending not to know?',
            ]),
            h2('Affirmations that actually feel true'),
            bullets([
              '_Write these in your own voice. If it feels like a lie, soften it until it does not._',
              'I am becoming someone who ...',
              'It is getting easier to ...',
              'I am allowed to ...',
            ]),
            hr(),
            h2('Gratitude in advance'),
            'Write as though it has already happened. Three lines, present tense.',
          ),
      },
    ],
  };
}
