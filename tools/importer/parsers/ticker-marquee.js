/* eslint-disable */
/* global WebImporter */
/**
 * Parser for ticker-marquee
 * Base block: columns (custom scrolling marquee — no library convention)
 * Source: https://wknd-adventures.com/
 * Generated: 2026-06-22
 *
 * Source structure: a .ticker-track containing activity-name <span>s
 * separated by <span class="ticker-sep">·</span>. The list is duplicated
 * once to create a seamless scroll loop; we keep only the unique set.
 *
 * Output: columns block. Row 1 = block name. Row 2 = one cell per
 * activity name (each name becomes a column).
 */
export default function parse(element, { document }) {
  const track = element.querySelector('.ticker-track') || element;

  // All activity-name spans, excluding the middot separators.
  const nameSpans = Array.from(
    track.querySelectorAll(':scope > span'),
  ).filter((span) => !span.classList.contains('ticker-sep'));

  // Collect unique names in order (the source duplicates the list for the loop).
  const seen = new Set();
  const names = [];
  nameSpans.forEach((span) => {
    const text = (span.textContent || '').trim();
    if (text && !seen.has(text)) {
      seen.add(text);
      names.push(text);
    }
  });

  // Empty-block guard
  if (names.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];
  // Single content row: one column per activity name.
  cells.push(names.map((name) => {
    const p = document.createElement('p');
    p.textContent = name;
    return p;
  }));

  const block = WebImporter.Blocks.createBlock(document, { name: 'ticker-marquee', cells });
  element.replaceWith(block);
}
