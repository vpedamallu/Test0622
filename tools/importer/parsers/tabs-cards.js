/* eslint-disable */
/* global WebImporter */
/**
 * Parser for tabs-cards
 * Base block: tabs
 * Source: https://wknd-adventures.com/
 * Generated: 2026-06-22
 *
 * Library convention: 2 columns. Row 1 = block name.
 * Each subsequent row is one tab: [Tab Label, Tab Content].
 * Tab content here is a 3-column grid of article cards
 * (image, tag, title, description). Cards are kept as plain
 * content (no nested blocks) inside the tab content cell.
 */
export default function parse(element, { document }) {
  // Tab labels from the tab menu
  const menuButtons = Array.from(
    element.querySelectorAll('.tab-menu .tab-menu-link, .tab-menu button, [role="tab"]'),
  );
  // Tab panes (content)
  const panes = Array.from(
    element.querySelectorAll('.tab-pane, [role="tabpanel"]'),
  );

  // Empty-block guard
  if (panes.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];

  panes.forEach((pane, index) => {
    // Tab label: prefer matching menu button by index, else pane id text
    const button = menuButtons[index];
    const label = button ? (button.textContent || '').trim() : (pane.id || `Tab ${index + 1}`);

    // Tab content: the grid of article cards within the pane
    const grid = pane.querySelector('.grid-layout, [class*="grid"]') || pane;
    const cards = Array.from(grid.querySelectorAll(':scope > a.article-card, :scope > .article-card, a.article-card'));

    const contentCell = [];
    if (cards.length > 0) {
      cards.forEach((card) => contentCell.push(card));
    } else {
      // Fallback: push the whole pane content
      contentCell.push(...pane.childNodes);
    }

    cells.push([label, contentCell]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'tabs-cards', cells });
  element.replaceWith(block);
}
