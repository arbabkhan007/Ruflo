import { h2, bullets, todos, callout, table, quote, hr, stack, toggle } from '../lib/blocks.mjs';

export function wellnessSection(ctx) {
  const { theme } = ctx;
  const [a1, a2, a3] = theme.accents;

  return {
    key: 'Wellness',
    emoji: '🏃',
    title: 'Wellness',
    blurb: 'Training, food and the small daily things that add up to feeling good.',
    hub: () =>
      stack(
        callout(a1, 'Consistency over intensity. Always.'),
        h2('Move'),
        bullets([
          '**Workout Planner** — the week\'s training laid out in advance.',
          '**My Workouts** — your library of sessions, ready to reuse.',
          '**Fitness Challenge** — a 30-day push when motivation dips.',
          '**Fitness Progress** — measurements, lifts and how clothes fit.',
        ]),
        h2('Eat'),
        bullets([
          '**Recipe Book** — the meals you actually cook.',
          '**Meal Planner** — decide once a week, not seven times.',
          '**Kitchen Inventory** — stop buying a fourth jar of paprika.',
          '**Grocery List** — built straight from the meal plan.',
        ]),
        hr(),
        quote('Take care of your body. It is the only place you have to live. — Jim Rohn'),
      ),
    pages: [
      {
        slug: 'Workout Planner',
        emoji: '💪',
        title: 'Workout Planner',
        build: () =>
          stack(
            callout(a1, 'Plan the week on Sunday. Showing up is the whole game.'),
            h2('This week'),
            table(
              ['Day', 'Session', 'Focus', 'Duration', 'Done'],
              [
                ['Monday', 'Strength', 'Lower body', '45 min', '☐'],
                ['Tuesday', 'Cardio', 'Easy run', '30 min', '☐'],
                ['Wednesday', 'Rest', 'Walk + stretch', '20 min', '☐'],
                ['Thursday', 'Strength', 'Upper body', '45 min', '☐'],
                ['Friday', 'Mobility', 'Yoga', '30 min', '☐'],
                ['Saturday', 'Cardio', 'Long walk or hike', '60 min', '☐'],
                ['Sunday', 'Rest', 'Full rest', '—', '☐'],
              ],
            ),
            h2('Weekly targets'),
            todos([
              'Three strength sessions',
              'Two cardio sessions',
              '8,000 steps a day',
              'Stretch every evening',
            ]),
            hr(),
            toggle(
              'Building a week that works',
              'Two or three strength sessions with a rest day between, plus two easy cardio sessions, covers almost everyone\'s needs. If the week falls apart, do one session. One is infinitely more than zero.',
            ),
          ),
      },
      {
        slug: 'My Workouts',
        emoji: '🏋️',
        title: 'My Workouts',
        build: () =>
          stack(
            callout(a2, 'Your own session library. Build it once, reuse it forever.'),
            'Log the weight and reps each time so progressive overload is visible.',
          ),
        db: {
          name: 'My Workouts',
          headers: ['Exercise', 'Type', 'Muscle group', 'Sets', 'Reps', 'Weight', 'Notes'],
          rows: [
            ['Goblet squat', 'Strength', 'Legs', '3', '10', '', ''],
            ['Romanian deadlift', 'Strength', 'Hamstrings', '3', '10', '', ''],
            ['Push-up', 'Strength', 'Chest', '3', 'Max', 'Bodyweight', ''],
            ['Dumbbell row', 'Strength', 'Back', '3', '12', '', ''],
            ['Plank', 'Core', 'Core', '3', '45 sec', 'Bodyweight', ''],
          ],
        },
      },
      {
        slug: 'Fitness Challenge',
        emoji: '🔥',
        title: 'Fitness Challenge',
        build: () =>
          stack(
            callout(a3, 'Thirty days. One box a day. No zero days.'),
            h2('Pick your challenge'),
            bullets([
              '**30-day movement** — 30 minutes of anything, every day.',
              '**Step ladder** — add 500 steps to your daily target each week.',
              '**Strength streak** — three sessions a week for eight weeks.',
              '**Flexibility** — ten minutes of stretching daily.',
            ]),
            h2('Thirty-day grid'),
            table(
              ['Week', '1', '2', '3', '4', '5', '6', '7'],
              [
                ['Week 1', '☐', '☐', '☐', '☐', '☐', '☐', '☐'],
                ['Week 2', '☐', '☐', '☐', '☐', '☐', '☐', '☐'],
                ['Week 3', '☐', '☐', '☐', '☐', '☐', '☐', '☐'],
                ['Week 4', '☐', '☐', '☐', '☐', '☐', '☐', '☐'],
                ['Week 5', '☐', '☐', '—', '—', '—', '—', '—'],
              ],
            ),
            h2('Rules I am setting for myself'),
            bullets(['Minimum that still counts: ', 'Rest day policy: ', 'Reward at the end: ']),
          ),
      },
      {
        slug: 'Fitness Progress',
        emoji: '📏',
        title: 'Fitness Progress',
        build: () =>
          stack(
            callout(a1, 'The scale is one data point among many. Track how you feel and how clothes fit too.'),
            h2('Measurements'),
            table(
              ['Date', 'Weight', 'Chest', 'Waist', 'Hips', 'Arms', 'Thighs'],
              [
                [' ', ' ', ' ', ' ', ' ', ' ', ' '],
                [' ', ' ', ' ', ' ', ' ', ' ', ' '],
                [' ', ' ', ' ', ' ', ' ', ' ', ' '],
              ],
            ),
            h2('Strength milestones'),
            table(
              ['Lift', 'Starting', 'Current', 'Goal'],
              [
                ['Squat', ' ', ' ', ' '],
                ['Deadlift', ' ', ' ', ' '],
                ['Bench / push-up', ' ', ' ', ' '],
                ['Pull-up', ' ', ' ', ' '],
              ],
            ),
            h2('Non-scale victories'),
            todos([
              'Stairs without getting winded',
              'Slept better this week',
              'Clothes fitting differently',
              'More energy in the afternoon',
              'Lifted something heavy without help',
            ]),
          ),
      },
      {
        slug: 'Recipe Book',
        emoji: '🍳',
        title: 'Recipe Book',
        build: () =>
          stack(
            callout(a2, 'Only the recipes you have actually made and would make again.'),
            'Tag by time so you can filter for "under 20 minutes" on a bad day.',
          ),
        db: {
          name: 'Recipe Book',
          headers: ['Recipe', 'Meal', 'Time', 'Servings', 'Rating', 'Source', 'Notes'],
          rows: [
            ['One-pan lemon chicken', 'Dinner', '35 min', '4', '5', '', 'Double the sauce'],
            ['Overnight oats', 'Breakfast', '5 min', '1', '4', '', 'Prep three at once'],
            ['Chickpea curry', 'Dinner', '25 min', '4', '5', '', 'Freezes well'],
            ['Halloumi salad', 'Lunch', '15 min', '2', '4', '', ''],
          ],
        },
      },
      {
        slug: 'Meal Planner',
        emoji: '🍽️',
        title: 'Meal Planner',
        build: () =>
          stack(
            callout(a3, 'Plan seven dinners on Sunday and the week stops being a daily negotiation.'),
            h2('This week\'s meals'),
            table(
              ['Day', 'Breakfast', 'Lunch', 'Dinner', 'Snack'],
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
            h2('Prep ahead'),
            todos([
              'Batch-cook a grain',
              'Chop vegetables for the first three days',
              'Make breakfasts for the week',
              'Defrost anything needed for Monday',
            ]),
            hr(),
            callout(a1, 'Leave one night blank for leftovers or takeaway. A plan with no slack breaks by Wednesday.'),
          ),
      },
      {
        slug: 'Kitchen Inventory',
        emoji: '🥫',
        title: 'Kitchen Inventory',
        build: () =>
          stack(
            callout(a1, 'Check before you shop. Saves money, saves a fourth jar of paprika.'),
            'Update as you unpack the shopping — it takes about a minute.',
          ),
        db: {
          name: 'Kitchen Inventory',
          headers: ['Item', 'Location', 'Quantity', 'Expiry', 'Restock'],
          rows: [
            ['Olive oil', 'Pantry', '1', '', 'No'],
            ['Rice', 'Pantry', '2 kg', '', 'No'],
            ['Frozen peas', 'Freezer', '1 bag', '', 'No'],
            ['Eggs', 'Fridge', '6', '', 'Yes'],
          ],
        },
      },
      {
        slug: 'Grocery List',
        emoji: '🛒',
        title: 'Grocery List',
        build: () =>
          stack(
            callout(a2, 'Grouped by aisle, so you walk the shop once.'),
            h2('Fresh'),
            todos(['', '', '', '']),
            h2('Pantry'),
            todos(['', '', '', '']),
            h2('Chilled + frozen'),
            todos(['', '', '', '']),
            h2('Household'),
            todos(['', '', '']),
            hr(),
            table(
              ['Budget', 'Spent', 'Difference'],
              [[' ', ' ', ' ']],
            ),
            callout(a3, 'Never shop hungry. It is the oldest advice for a reason.'),
          ),
      },
    ],
  };
}
