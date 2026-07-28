import { h2, bullets, todos, callout, table, quote, hr, stack, toggle } from '../lib/blocks.mjs';

export function selfCareSection(ctx) {
  const { theme } = ctx;
  const [a1, a2, a3] = theme.accents;

  return {
    key: 'Self-Care',
    emoji: '🌙',
    title: 'Self-Care',
    blurb: 'Sleep, mood, hydration, cycle and three journals for the things worth writing down.',
    hub: () =>
      stack(
        callout(a1, 'Not bubble baths — data. Noticing patterns is the actual self-care.'),
        h2('Track'),
        bullets([
          '**Skincare Tracker** — routine, products and what your skin is doing.',
          '**Sleep Tracker** — hours, quality and what affected it.',
          '**Medication Tracker** — doses, refills and reactions.',
          '**Hydration Tracker** — the simplest win available.',
          '**Mood Tracker** — a colour a day builds a year of insight.',
          '**Period Tracker** — cycle, symptoms and predictions.',
          '**Symptom Tracker** — the log to bring to a doctor\'s appointment.',
        ]),
        h2('Write'),
        bullets([
          '**My Journal** — open, undirected, no rules.',
          '**My Gratitude Journal** — three lines a day.',
          '**My Dream Journal** — before the details evaporate.',
        ]),
        hr(),
        quote('Almost everything will work again if you unplug it for a few minutes, including you. — Anne Lamott'),
      ),
    pages: [
      {
        slug: 'Skincare Tracker',
        emoji: '🧴',
        title: 'Skincare Tracker',
        build: () =>
          stack(
            callout(a1, 'Change one product at a time. Otherwise you will never know what worked.'),
            h2('Morning routine'),
            table(
              ['Step', 'Product', 'Notes'],
              [
                ['Cleanse', ' ', ' '],
                ['Treat', ' ', ' '],
                ['Moisturise', ' ', ' '],
                ['SPF', ' ', 'Every day, even indoors'],
              ],
            ),
            h2('Evening routine'),
            table(
              ['Step', 'Product', 'Notes'],
              [
                ['Remove makeup', ' ', ' '],
                ['Cleanse', ' ', ' '],
                ['Treat', ' ', ' '],
                ['Moisturise', ' ', ' '],
              ],
            ),
            h2('Skin log'),
            table(
              ['Date', 'Skin condition', 'Breakouts', 'New product', 'Notes'],
              [
                [' ', ' ', ' ', ' ', ' '],
                [' ', ' ', ' ', ' ', ' '],
              ],
            ),
            callout(a2, 'Give any new product six weeks before deciding. Skin is slow.'),
          ),
      },
      {
        slug: 'Sleep Tracker',
        emoji: '😴',
        title: 'Sleep Tracker',
        build: () =>
          stack(
            callout(a3, 'Sleep is the foundation everything else in this planner sits on.'),
            h2('Nightly log'),
            table(
              ['Date', 'Bed', 'Woke', 'Hours', 'Quality /10', 'What affected it'],
              [
                [' ', ' ', ' ', ' ', ' ', ' '],
                [' ', ' ', ' ', ' ', ' ', ' '],
                [' ', ' ', ' ', ' ', ' ', ' '],
                [' ', ' ', ' ', ' ', ' ', ' '],
                [' ', ' ', ' ', ' ', ' ', ' '],
                [' ', ' ', ' ', ' ', ' ', ' '],
                [' ', ' ', ' ', ' ', ' ', ' '],
              ],
            ),
            h2('Wind-down routine'),
            todos([
              'Last caffeine before 2pm',
              'Screens off an hour before bed',
              'Room cool and dark',
              'Same bedtime, within thirty minutes',
              'Something calm — reading, stretching, music',
            ]),
            toggle(
              'If you cannot sleep',
              'Do not lie there fighting it. Get up, go to another room, keep the lights low and do something dull until you feel sleepy. Staying in bed awake teaches your brain that bed is a place for being awake.',
            ),
          ),
      },
      {
        slug: 'Medication Tracker',
        emoji: '💊',
        title: 'Medication Tracker',
        build: () =>
          stack(
            callout(a1, 'Doses, refill dates and reactions — useful for you, essential for your doctor.'),
            'Set a reminder a week before each refill date.',
          ),
        db: {
          name: 'Medication',
          headers: ['Medication', 'Dose', 'Frequency', 'Time', 'Prescribed for', 'Refill due', 'Notes'],
          rows: [
            ['', '', 'Daily', 'Morning', '', '', ''],
            ['', '', 'As needed', '', '', '', ''],
          ],
        },
        extra: () =>
          stack(
            hr(),
            h2('Daily checklist'),
            table(
              ['Day', 'Morning', 'Midday', 'Evening'],
              [
                ['Monday', '☐', '☐', '☐'],
                ['Tuesday', '☐', '☐', '☐'],
                ['Wednesday', '☐', '☐', '☐'],
                ['Thursday', '☐', '☐', '☐'],
                ['Friday', '☐', '☐', '☐'],
                ['Saturday', '☐', '☐', '☐'],
                ['Sunday', '☐', '☐', '☐'],
              ],
            ),
            callout(a2, 'This page is a personal record, not medical advice. Always follow your prescriber.'),
          ),
      },
      {
        slug: 'Hydration Tracker',
        emoji: '💧',
        title: 'Hydration Tracker',
        build: () =>
          stack(
            callout(a2, 'The easiest habit to fix and the one most likely to change how you feel by 3pm.'),
            h2('Daily target'),
            table(
              ['Target', 'Glasses', 'Litres'],
              [['My goal', '8', '2.0']],
            ),
            h2('This week'),
            table(
              ['Day', '1', '2', '3', '4', '5', '6', '7', '8', 'Hit target'],
              [
                ['Monday', '☐', '☐', '☐', '☐', '☐', '☐', '☐', '☐', '☐'],
                ['Tuesday', '☐', '☐', '☐', '☐', '☐', '☐', '☐', '☐', '☐'],
                ['Wednesday', '☐', '☐', '☐', '☐', '☐', '☐', '☐', '☐', '☐'],
                ['Thursday', '☐', '☐', '☐', '☐', '☐', '☐', '☐', '☐', '☐'],
                ['Friday', '☐', '☐', '☐', '☐', '☐', '☐', '☐', '☐', '☐'],
                ['Saturday', '☐', '☐', '☐', '☐', '☐', '☐', '☐', '☐', '☐'],
                ['Sunday', '☐', '☐', '☐', '☐', '☐', '☐', '☐', '☐', '☐'],
              ],
            ),
            h2('Make it easier'),
            bullets([
              'A glass of water before your morning coffee',
              'A bottle on the desk, always visible',
              'One glass with every meal',
              'Herbal tea counts',
            ]),
          ),
      },
      {
        slug: 'Mood Tracker',
        emoji: '🎨',
        title: 'Mood Tracker',
        build: () =>
          stack(
            callout(a3, 'One colour a day. After a month the patterns are impossible to miss.'),
            h2('Key'),
            table(
              ['Colour', 'Mood'],
              [
                ['🟩', 'Great'],
                ['🟦', 'Calm'],
                ['🟨', 'Okay'],
                ['🟧', 'Stressed'],
                ['🟥', 'Low'],
                ['⬜', 'Numb / flat'],
              ],
            ),
            h2('Monthly grid'),
            table(
              ['Week', 'M', 'T', 'W', 'T', 'F', 'S', 'S'],
              [
                ['Week 1', ' ', ' ', ' ', ' ', ' ', ' ', ' '],
                ['Week 2', ' ', ' ', ' ', ' ', ' ', ' ', ' '],
                ['Week 3', ' ', ' ', ' ', ' ', ' ', ' ', ' '],
                ['Week 4', ' ', ' ', ' ', ' ', ' ', ' ', ' '],
                ['Week 5', ' ', ' ', ' ', ' ', ' ', ' ', ' '],
              ],
            ),
            h2('Patterns I am noticing'),
            table(
              ['Trigger', 'Effect on mood', 'What helps'],
              [
                ['Poor sleep', ' ', ' '],
                ['Too much screen time', ' ', ' '],
                ['Skipping meals', ' ', ' '],
                ['Time outside', ' ', ' '],
                ['Seeing friends', ' ', ' '],
              ],
            ),
            callout(a1, 'If the grid stays red for weeks, that is data worth taking to someone. Please do.'),
          ),
      },
      {
        slug: 'Period Tracker',
        emoji: '🌸',
        title: 'Period Tracker',
        build: () =>
          stack(
            callout(a1, 'Cycle length, symptoms and predictions — plan around your energy instead of against it.'),
            h2('Cycle log'),
            table(
              ['Cycle start', 'Cycle end', 'Length', 'Flow', 'Symptoms', 'Notes'],
              [
                [' ', ' ', ' ', ' ', ' ', ' '],
                [' ', ' ', ' ', ' ', ' ', ' '],
                [' ', ' ', ' ', ' ', ' ', ' '],
              ],
            ),
            h2('Symptoms this cycle'),
            todos([
              'Cramps',
              'Headache',
              'Fatigue',
              'Bloating',
              'Mood changes',
              'Trouble sleeping',
              'Food cravings',
            ]),
            hr(),
            h2('Energy across the cycle'),
            table(
              ['Phase', 'Roughly', 'Energy', 'Good for'],
              [
                ['Menstrual', 'Days 1–5', 'Low', 'Rest, reflection, gentle movement'],
                ['Follicular', 'Days 6–13', 'Rising', 'New projects, planning'],
                ['Ovulation', 'Days 14–16', 'Peak', 'Social plans, big conversations'],
                ['Luteal', 'Days 17–28', 'Winding down', 'Finishing things, admin, tidying'],
              ],
            ),
            callout(a2, 'Everyone\'s cycle is different. Track yours for three months before trusting any pattern.'),
          ),
      },
      {
        slug: 'Symptom Tracker',
        emoji: '🩺',
        title: 'Symptom Tracker',
        build: () =>
          stack(
            callout(a3, 'Bring this to your appointment. "It happens sometimes" becomes a chart with dates.'),
            'Log severity consistently — a 1–10 scale you apply the same way each time.',
          ),
        db: {
          name: 'Symptom Log',
          headers: ['Date', 'Symptom', 'Severity /10', 'Duration', 'Possible trigger', 'What helped', 'Notes'],
          rows: [
            ['', '', '', '', '', '', ''],
            ['', '', '', '', '', '', ''],
          ],
        },
      },
      {
        slug: 'My Journal',
        emoji: '📖',
        title: 'My Journal',
        build: () =>
          stack(
            callout(a1, 'No structure, no rules, no audience. Create a sub-page per entry.'),
            h2('If the page feels too blank'),
            bullets([
              'What is taking up the most space in my head right now?',
              'What did today actually feel like?',
              'What do I keep avoiding?',
              'What went better than expected?',
              'What do I need more of? Less of?',
              'What would I tell a friend in my situation?',
              'What am I proud of that nobody noticed?',
            ]),
            hr(),
            h2('Entries'),
            '_Press Enter and type `/page` to start a new entry. Date the title — future you will want to find it._',
            callout(a2, 'Nobody is reading this. Write badly. That is the point.'),
          ),
      },
      {
        slug: 'My Gratitude Journal',
        emoji: '🙏',
        title: 'My Gratitude Journal',
        build: () =>
          stack(
            callout(a2, 'Three specific things. "My coffee this morning" beats "my health" every time.'),
            h2('This week'),
            table(
              ['Day', 'One', 'Two', 'Three'],
              [
                ['Monday', ' ', ' ', ' '],
                ['Tuesday', ' ', ' ', ' '],
                ['Wednesday', ' ', ' ', ' '],
                ['Thursday', ' ', ' ', ' '],
                ['Friday', ' ', ' ', ' '],
                ['Saturday', ' ', ' ', ' '],
                ['Sunday', ' ', ' ', ' '],
              ],
            ),
            hr(),
            h2('Bigger gratitude'),
            table(
              ['Prompt', 'Notes'],
              [
                ['A person I am grateful for', ' '],
                ['Something my body did for me', ' '],
                ['Something that went wrong and taught me something', ' '],
                ['Something small I would miss if it vanished', ' '],
              ],
            ),
            callout(a3, 'Specificity is the whole trick. Vague gratitude does nothing.'),
          ),
      },
      {
        slug: 'My Dream Journal',
        emoji: '🌙',
        title: 'My Dream Journal',
        build: () =>
          stack(
            callout(a1, 'Write within five minutes of waking or it is gone.'),
            h2('Dream log'),
            table(
              ['Date', 'Dream', 'Mood', 'People', 'Recurring themes', 'Vivid /10'],
              [
                [' ', ' ', ' ', ' ', ' ', ' '],
                [' ', ' ', ' ', ' ', ' ', ' '],
                [' ', ' ', ' ', ' ', ' ', ' '],
              ],
            ),
            h2('Recurring symbols'),
            table(
              ['Symbol', 'How often', 'What was happening in my life'],
              [
                [' ', ' ', ' '],
                [' ', ' ', ' '],
              ],
            ),
            toggle(
              'Remembering more of your dreams',
              'Keep this page open on your phone before bed. Do not move or check notifications when you wake — lie still and replay it first. Write fragments; they are enough to pull the rest back. Recall improves within a week or two of trying.',
            ),
          ),
      },
    ],
  };
}
