/* eslint-disable */
/* global WebImporter */
/**
 * Parser for hero-full
 * Base block: hero
 * Source: https://wknd-adventures.com/
 * Generated: 2026-06-22
 *
 * Library convention: 1 column, 3 rows.
 *   Row 1: block name
 *   Row 2: background image (optional)
 *   Row 3: title (heading) + subheading + CTA link(s)
 */
export default function parse(element, { document }) {
  // Background image (optional) — source uses .hero-bg img
  const bgImage = element.querySelector('.hero-bg img, img[fetchpriority="high"], img[class*="bg"]');

  // Content extraction from .hero-content
  const tag = element.querySelector('.tag, p[class*="tag"]');
  const heading = element.querySelector('h1, h2, [class*="heading"]');
  const lead = element.querySelector('.hero-lead, p[class*="lead"], .paragraph-xl');
  const ctaLinks = Array.from(element.querySelectorAll('.button-group a, a[class*="button"]'));

  // Empty-block guard
  if (!heading && !lead && ctaLinks.length === 0 && !bgImage) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];

  // Row 2: background image (only if present)
  if (bgImage) {
    cells.push([bgImage]);
  }

  // Row 3: single cell holding all content elements (1-column block)
  const contentCell = [];
  if (tag) contentCell.push(tag);
  if (heading) contentCell.push(heading);
  if (lead) contentCell.push(lead);
  contentCell.push(...ctaLinks);
  cells.push([contentCell]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-full', cells });
  element.replaceWith(block);
}
