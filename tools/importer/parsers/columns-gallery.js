/* eslint-disable */
/* global WebImporter */
/**
 * Parser for columns-gallery
 * Base block: columns
 * Source: https://wknd-adventures.com/
 * Generated: 2026-06-22
 *
 * Library convention: flexible columns. Row 1 = block name.
 * Subsequent rows have one cell per visual column.
 *
 * This variant has two instances per page:
 *   1. A 3-column grid of gallery images (div.grid-images).
 *   2. A single wide image (div.utility-margin-top-lg).
 * The parser runs against whichever element matched, so it extracts the
 * gallery images within the matched element and lays each out as its own
 * column in a single row.
 */
export default function parse(element, { document }) {
  // All gallery images within the matched element.
  let images = Array.from(
    element.querySelectorAll('img.gallery-img, img[class*="gallery"]'),
  );
  // Fallback: any images if no gallery-img class present.
  if (images.length === 0) {
    images = Array.from(element.querySelectorAll('img'));
  }

  // Empty-block guard
  if (images.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];
  // Single row, one column per image.
  cells.push(images.map((img) => img));

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-gallery', cells });
  element.replaceWith(block);
}
