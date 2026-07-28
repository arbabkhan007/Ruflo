/**
 * Theme definitions for the 2026 Life Planner.
 * Each theme drives cover art, accent language and the callout emoji set
 * used across every generated page.
 */

export const THEMES = {
  neutral: {
    key: 'neutral',
    name: 'Neutral',
    tagline: 'Oatmeal, sand and soft cream',
    cover: 'cover-neutral.jpg',
    notionColor: 'default',
    palette: {
      base: '#EDE6DA',
      soft: '#F6F1E8',
      deep: '#8C7B65',
      ink: '#3D362C',
    },
    accents: ['🤍', '🕊️', '🥛', '🪵'],
    bullet: '◦',
    divider: '· · · · · · · · · · · · · · · · · · · ·',
  },
  rose: {
    key: 'rose',
    name: 'Rose',
    tagline: 'Blush, mauve and warm clay',
    cover: 'cover-rose.jpg',
    notionColor: 'pink',
    palette: {
      base: '#F0DCDC',
      soft: '#FAF0EF',
      deep: '#A87070',
      ink: '#4A3234',
    },
    accents: ['🌸', '🤍', '🍓', '🕯️'],
    bullet: '◦',
    divider: '· · · · · · · · · · · · · · · · · · · ·',
  },
  sage: {
    key: 'sage',
    name: 'Sage',
    tagline: 'Eucalyptus, moss and off-white',
    cover: 'cover-sage.jpg',
    notionColor: 'green',
    palette: {
      base: '#DCE5DA',
      soft: '#F1F5EF',
      deep: '#6F8467',
      ink: '#2F3A2C',
    },
    accents: ['🌿', '🫒', '🍃', '🪴'],
    bullet: '◦',
    divider: '· · · · · · · · · · · · · · · · · · · ·',
  },
  mocha: {
    key: 'mocha',
    name: 'Mocha',
    tagline: 'Espresso, taupe and milk foam',
    cover: 'cover-mocha.jpg',
    notionColor: 'brown',
    palette: {
      base: '#E3D5C8',
      soft: '#F5EDE5',
      deep: '#7A5C45',
      ink: '#3A2A1E',
    },
    accents: ['🤎', '☕', '🍂', '🧸'],
    bullet: '◦',
    divider: '· · · · · · · · · · · · · · · · · · · ·',
  },
};

export const THEME_KEYS = Object.keys(THEMES);
