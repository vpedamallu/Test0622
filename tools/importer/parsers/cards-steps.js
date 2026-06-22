/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cards-steps
 * Base block: cards (no images variant)
 * Source: https://wknd-adventures.com/
 * Generated: 2026-06-22
 *
 * Library convention (Cards "no images"): 1 column. Row 1 = block name.
 * Each subsequent row is one card in a single cell: heading, description,
 * optional CTA.
 * Source: .editorial-index-item with a step number span, a heading, and a
 * paragraph. The number is preserved as leading text in the card cell.
 */
export default function parse(element, { document }) {
  const items = Array.from(
    element.querySelectorAll('.editorial-index-item, [class*="index-item"]'),
  );

  // Empty-block guard
  if (items.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];

  items.forEach((item) => {
    const contentCell = [];

    // Step number (e.g. "01") — preserve as leading text.
    const number = item.querySelector('.editorial-index-number, [class*="number"]');
    if (number && (number.textContent || '').trim()) {
      const numP = document.createElement('p');
      numP.textContent = (number.textContent || '').trim();
      contentCell.push(numP);
    }

    // Heading and paragraph(s).
    const heading = item.querySelector('h2, h3, h4, [class*="heading"]');
    if (heading) contentCell.push(heading);

    const paragraphs = Array.from(item.querySelectorAll('p'));
    paragraphs.forEach((p) => contentCell.push(p));

    cells.push([contentCell]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-steps', cells });
  element.replaceWith(block);
}
