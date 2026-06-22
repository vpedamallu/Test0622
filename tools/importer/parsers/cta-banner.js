/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cta-banner
 * Base block: hero
 * Source: https://wknd-adventures.com/
 * Generated: 2026-06-22
 *
 * Hero convention: 1 column. Row 1 = block name. Optional row for a
 * background image, then a content row holding title, subheading, and CTA(s).
 * This CTA banner has no background image — centered heading + paragraph +
 * two buttons go in a single content cell.
 */
export default function parse(element, { document }) {
  const heading = element.querySelector('h1, h2, h3, [class*="heading"]');
  const paragraph = element.querySelector('p.paragraph-lg, p[class*="paragraph"], p');
  const ctaLinks = Array.from(
    element.querySelectorAll('.button-group a, a[class*="button"]'),
  );

  // Empty-block guard
  if (!heading && !paragraph && ctaLinks.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const contentCell = [];
  if (heading) contentCell.push(heading);
  if (paragraph) contentCell.push(paragraph);
  contentCell.push(...ctaLinks);

  const cells = [];
  // Single content row, single cell (1-column hero).
  cells.push([contentCell]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'cta-banner', cells });
  element.replaceWith(block);
}
