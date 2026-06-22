/* eslint-disable */
/* global WebImporter */
/**
 * Parser for columns-feature
 * Base block: columns
 * Source: https://wknd-adventures.com/
 * Generated: 2026-06-22
 *
 * Library convention: flexible columns. Row 1 = block name.
 * Subsequent rows have as many cells as visual columns.
 * Source is a 2-column featured article: image | (tag + heading + paragraph + CTA).
 */
export default function parse(element, { document }) {
  const article = element.querySelector('.featured-article') || element;

  // Column 1: image
  const image = article.querySelector('.featured-article-image img, img');

  // Column 2: text content (everything that is not the image wrapper)
  const tag = article.querySelector('.tag, p[class*="tag"]');
  const heading = article.querySelector('h2, h3, [class*="heading"]');
  const paragraph = article.querySelector('p.paragraph-lg, p[class*="paragraph"], .utility-text-secondary');
  const ctaLinks = Array.from(article.querySelectorAll('.featured-article-footer a, a[class*="button"]'));

  // Empty-block guard
  if (!image && !heading && !paragraph) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const contentCell = [];
  if (tag) contentCell.push(tag);
  if (heading) contentCell.push(heading);
  if (paragraph) contentCell.push(paragraph);
  contentCell.push(...ctaLinks);

  const cells = [];
  // Single content row, 2 columns: image | content
  cells.push([image || '', contentCell]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-feature', cells });
  element.replaceWith(block);
}
