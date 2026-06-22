/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: WKND Adventures site-wide cleanup.
 * Removes non-authorable site chrome (skip link, header/nav, footer) so the
 * import contains only page-level authorable content. Header and footer are
 * auto-populated by the EDS header/footer blocks and must not be imported.
 *
 * All selectors verified against migration-work/cleaned.html:
 *   - a.skip-link            -> "Skip to main content" accessibility link
 *   - div.navbar             -> top navigation bar (logo, megamenu, mobile toggle)
 *   - footer.footer          -> site footer (inverse-footer, link columns, copyright)
 */
const TransformHook = { beforeTransform: 'beforeTransform', afterTransform: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.afterTransform) {
    // Non-authorable site chrome (selectors from captured DOM in cleaned.html)
    WebImporter.DOMUtils.remove(element, [
      'a.skip-link',
      'div.navbar',
      'footer.footer',
      // safe leftover element cleanup
      'noscript',
      'link',
    ]);
  }
}
