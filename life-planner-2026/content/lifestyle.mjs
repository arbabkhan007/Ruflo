import { h2, bullets, todos, callout, table, quote, hr, stack, toggle } from '../lib/blocks.mjs';

export function lifestyleSection(ctx) {
  const { theme } = ctx;
  const [a1, a2, a3] = theme.accents;

  return {
    key: 'Lifestyle',
    emoji: '🎬',
    title: 'Lifestyle',
    blurb: 'Books, film, travel and the list of things worth doing while you are here.',
    hub: () =>
      stack(
        callout(a1, 'Productivity systems are easy to over-build. This section is the reminder to enjoy things.'),
        h2('Inside'),
        bullets([
          '**TV + Films** — the watchlist, and what you thought afterwards.',
          '**Reading Journal** — books, ratings and the lines worth keeping.',
          '**Reading Challenge** — a yearly target and the progress bar to match.',
          '**Adventures** — upcoming trips, places visited and a packing list that reuses itself.',
          '**Bucket List** — the big ones, broken into things you could start this year.',
        ]),
        hr(),
        quote('The purpose of life is to live it, to taste experience to the utmost. — Eleanor Roosevelt'),
      ),
    pages: [
      {
        slug: 'TV + Films',
        emoji: '📺',
        title: 'TV + Films',
        build: () =>
          stack(
            callout(a1, 'End the twenty-minute "what should we watch" negotiation.'),
            'Keep a few entries at "Want to watch" so there is always an answer ready.',
          ),
        db: {
          name: 'TV and Films',
          headers: ['Title', 'Type', 'Genre', 'Status', 'Rating', 'Platform', 'Thoughts'],
          rows: [
            ['', 'Film', 'Drama', 'Want to watch', '', '', ''],
            ['', 'Series', 'Comedy', 'Watching', '', '', ''],
            ['', 'Film', 'Documentary', 'Watched', '', '', ''],
          ],
        },
      },
      {
        slug: 'Reading Journal',
        emoji: '📚',
        title: 'Reading Journal',
        build: () =>
          stack(
            callout(a2, 'A book you abandoned still counts as reading. Mark it "did not finish" and move on.'),
            'Add favourite quotes in the notes column — future you will be grateful.',
          ),
        db: {
          name: 'Reading Journal',
          headers: ['Title', 'Author', 'Genre', 'Status', 'Rating', 'Started', 'Finished', 'Notes'],
          rows: [
            ['', '', 'Fiction', 'Want to read', '', '', '', ''],
            ['', '', 'Non-fiction', 'Reading', '', '', '', ''],
            ['', '', 'Memoir', 'Finished', '', '', '', ''],
          ],
        },
      },
      {
        slug: 'Reading Challenge',
        emoji: '🎯',
        title: 'Reading Challenge',
        build: () =>
          stack(
            callout(a3, 'Twelve books a year is one a month. Twenty-four is one a fortnight. Pick honestly.'),
            h2('My 2026 target'),
            table(
              ['Target', 'Read so far', 'On track', 'Pages this year'],
              [[' ', ' ', ' ', ' ']],
            ),
            h2('Monthly progress'),
            table(
              ['Month', 'Books', 'Favourite of the month'],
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
            h2('Mix it up'),
            todos([
              'A book published this year',
              'A book that has been on the shelf for over a year',
              'A book outside your usual genre',
              'A book someone recommended',
              'A re-read of an old favourite',
              'A book under 200 pages',
            ]),
          ),
      },
      {
        slug: 'Adventures',
        emoji: '✈️',
        title: 'Adventures',
        build: () =>
          stack(
            callout(a1, 'Upcoming trips, places visited and a packing list you never rewrite from scratch.'),
            h2('Upcoming trips'),
            table(
              ['Destination', 'Dates', 'Budget', 'Booked', 'Notes'],
              [
                [' ', ' ', ' ', '☐', ' '],
                [' ', ' ', ' ', '☐', ' '],
              ],
            ),
            h2('Places visited'),
            table(
              ['Place', 'Year', 'With', 'Highlight', 'Return?'],
              [
                [' ', ' ', ' ', ' ', ' '],
                [' ', ' ', ' ', ' ', ' '],
              ],
            ),
            hr(),
            h2('The reusable packing list'),
            toggle(
              'Essentials',
              todos([
                'Passport / ID',
                'Tickets and booking confirmations',
                'Wallet, cards, some cash',
                'Phone + charger',
                'Travel adapter',
                'Medication',
                'Insurance details',
              ]),
            ),
            toggle(
              'Clothes',
              todos([
                'Outfits — one per day, plus one spare',
                'Underwear + socks',
                'Sleepwear',
                'Something warm',
                'Something waterproof',
                'Comfortable walking shoes',
              ]),
            ),
            toggle(
              'Toiletries',
              todos([
                'Toothbrush + toothpaste',
                'Skincare',
                'Deodorant',
                'Sun cream',
                'Hairbrush',
                'Any prescriptions',
              ]),
            ),
            toggle(
              'Before you leave the house',
              todos([
                'Bins out',
                'Heating and plugs off',
                'Windows locked',
                'Plants watered or a neighbour asked',
                'Someone knows your itinerary',
              ]),
            ),
          ),
      },
      {
        slug: 'Bucket List',
        emoji: '🌍',
        title: 'Bucket List',
        build: () =>
          stack(
            callout(a2, 'A bucket list only works if something on it has a date next to it.'),
            'Pick three for this year and move them into Goals.',
          ),
        db: {
          name: 'Bucket List',
          headers: ['Dream', 'Category', 'Why it matters', 'Rough cost', 'Target year', 'Status'],
          rows: [
            ['See the northern lights', 'Travel', '', '', '', 'Someday'],
            ['Learn to cook one dish perfectly', 'Skill', '', '', '2026', 'This year'],
            ['Run a half marathon', 'Challenge', '', '', '', 'Someday'],
            ['Learn a language to conversational', 'Skill', '', '', '', 'Someday'],
          ],
        },
      },
    ],
  };
}
