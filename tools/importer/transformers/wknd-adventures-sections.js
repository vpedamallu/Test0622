/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: WKND Adventures section breaks and section metadata.
 *
 * Driven by payload.template.sections (from page-templates.json). For each
 * section, this:
 *   - inserts an <hr> before the section element when it is not the first
 *     section (and an element precedes it), creating an EDS section break;
 *   - appends a "Section Metadata" block (with a `style` cell) after the
 *     section element when the section has a non-null `style`.
 *
 * Sections are processed in reverse order so DOM insertions for later
 * sections do not shift the matches for earlier ones.
 *
 * Section selectors are sourced from page-templates.json, which was built
 * from the captured DOM in migration-work/cleaned.html.
 */
const TransformHook = { beforeTransform: 'beforeTransform', afterTransform: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName !== TransformHook.afterTransform) return;

  const sections = payload && payload.template && payload.template.sections;
  if (!Array.isArray(sections) || sections.length < 2) return;

  const doc = element.ownerDocument;

  // Reverse order: later DOM mutations won't shift earlier section matches.
  for (let i = sections.length - 1; i >= 0; i -= 1) {
    const section = sections[i];
    if (!section || !section.selector) continue;

    const sectionEl = element.querySelector(section.selector);
    if (!sectionEl) continue;

    // Section Metadata block for sections that declare a style.
    if (section.style) {
      const metaBlock = WebImporter.Blocks.createBlock(doc, {
        name: 'Section Metadata',
        cells: { style: section.style },
      });
      sectionEl.after(metaBlock);
    }

    // Section break (<hr>) before every non-first section that has a preceding element.
    if (i > 0 && sectionEl.previousElementSibling) {
      sectionEl.before(doc.createElement('hr'));
    }
  }
}
