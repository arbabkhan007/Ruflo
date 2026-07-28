/**
 * Small helpers for composing Notion-friendly Markdown blocks.
 * Everything here returns plain Markdown strings that survive Notion's importer.
 */

export const h1 = (t) => `# ${t}`;
export const h2 = (t) => `## ${t}`;
export const h3 = (t) => `### ${t}`;
export const p = (t) => t;
export const quote = (t) => `> ${t}`;
export const hr = () => `---`;

export const bullets = (items) => items.map((i) => `- ${i}`).join('\n');
export const numbered = (items) => items.map((i, n) => `${n + 1}. ${i}`).join('\n');
export const todos = (items) => items.map((i) => `- [ ] ${i}`).join('\n');

/** A Notion callout renders nicely from a blockquote led by an emoji. */
export const callout = (emoji, text) => `> ${emoji} **${text}**`;

/** Toggle-style section. Notion converts <details> into a toggle block. */
export const toggle = (summary, body) =>
  `<details>\n<summary>${summary}</summary>\n\n${body}\n\n</details>`;

/** Markdown table from a header array and array-of-arrays rows. */
export function table(headers, rows) {
  const head = `| ${headers.join(' | ')} |`;
  const sep = `| ${headers.map(() => '---').join(' | ')} |`;
  const body = rows.map((r) => `| ${r.join(' | ')} |`).join('\n');
  return [head, sep, body].join('\n');
}

/** Relative link that Notion resolves into a real page mention on import. */
export const pageLink = (label, relPath) => `[${label}](${encodeURI(relPath)})`;

/** Join blocks with a blank line between them, dropping empties. */
export const stack = (...blocks) => blocks.flat().filter(Boolean).join('\n\n');
