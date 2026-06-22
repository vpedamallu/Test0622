/* eslint-disable */
/* global WebImporter */
/**
 * Parser for accordion-faq
 * Base block: accordion
 * Source: https://wknd-adventures.com/
 * Generated: 2026-06-22
 *
 * Library convention: 2 columns. Row 1 = block name.
 * Each subsequent row is one accordion item: [Title, Content].
 * Source: .faq-item with a .faq-question button (question text in first
 * span, plus a decorative .faq-icon span) and a .faq-answer body.
 */
export default function parse(element, { document }) {
  const items = Array.from(
    element.querySelectorAll('.faq-item, [class*="faq-item"]'),
  );

  // Empty-block guard
  if (items.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];

  items.forEach((item) => {
    // Title: text of the question button, ignoring the decorative icon span.
    const button = item.querySelector('.faq-question, button, [class*="question"]');
    let title = '';
    if (button) {
      const labelSpan = button.querySelector('span:not(.faq-icon):not([class*="icon"])');
      title = ((labelSpan || button).textContent || '').trim();
    }

    // Content: the answer body.
    const answer = item.querySelector('.faq-answer, [class*="answer"]');
    const contentCell = [];
    if (answer) {
      // Preserve the answer element's content.
      contentCell.push(...answer.childNodes);
    }

    cells.push([title, contentCell.length ? contentCell : '']);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'accordion-faq', cells });
  element.replaceWith(block);
}
