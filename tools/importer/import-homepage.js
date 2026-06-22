/* eslint-disable */
/* global WebImporter */

// PARSER IMPORTS
import heroFullParser from './parsers/hero-full.js';
import columnsFeatureParser from './parsers/columns-feature.js';
import tabsCardsParser from './parsers/tabs-cards.js';
import tickerMarqueeParser from './parsers/ticker-marquee.js';
import accordionFaqParser from './parsers/accordion-faq.js';
import cardsStepsParser from './parsers/cards-steps.js';
import columnsGalleryParser from './parsers/columns-gallery.js';
import ctaBannerParser from './parsers/cta-banner.js';

// TRANSFORMER IMPORTS
import cleanupTransformer from './transformers/wknd-adventures-cleanup.js';
import sectionsTransformer from './transformers/wknd-adventures-sections.js';

// PAGE TEMPLATE CONFIGURATION - Embedded from page-templates.json
const PAGE_TEMPLATE = {
  name: 'homepage',
  description: 'WKND Adventures homepage with hero, featured story, activity tabs, ticker strip, intro text, FAQ accordion, how-we-work steps, field-notes gallery, and CTA section',
  urls: [
    'https://wknd-adventures.com/',
  ],
  blocks: [
    {
      name: 'hero-full',
      instances: ['#main-content > section.hero-section.hero-section--full'],
    },
    {
      name: 'columns-feature',
      instances: ['#main-content > section.section.secondary-section:nth-of-type(2) > div.container'],
    },
    {
      name: 'tabs-cards',
      instances: ['#main-content > section.section:nth-of-type(3) div.tab-container'],
    },
    {
      name: 'ticker-marquee',
      instances: ['#main-content > div.ticker-strip'],
    },
    {
      name: 'accordion-faq',
      instances: ['#main-content > section.section:nth-of-type(5) div.faq-list'],
    },
    {
      name: 'cards-steps',
      instances: ['#main-content > section.section.secondary-section:nth-of-type(6) div.editorial-index'],
    },
    {
      name: 'columns-gallery',
      instances: [
        '#main-content > section.section.inverse-section:nth-of-type(7) div.grid-images',
        '#main-content > section.section.inverse-section:nth-of-type(7) > div.container > div.utility-margin-top-lg',
      ],
    },
    {
      name: 'cta-banner',
      instances: ['#main-content > section.section.accent-section'],
    },
  ],
  sections: [
    {
      id: 'rc2', name: 'hero', selector: '#main-content > section.hero-section.hero-section--full', style: null, blocks: ['hero-full'], defaultContent: [],
    },
    {
      id: 'rc3', name: 'featured-story', selector: '#main-content > section.section.secondary-section:nth-of-type(2)', style: 'secondary', blocks: ['columns-feature'], defaultContent: [],
    },
    {
      id: 'rc4', name: 'activity-tabs', selector: '#main-content > section.section:nth-of-type(3)', style: 'light', blocks: ['tabs-cards'], defaultContent: ['#main-content > section.section:nth-of-type(3) div.section-heading'],
    },
    {
      id: 'rc5', name: 'ticker-strip', selector: '#main-content > div.ticker-strip', style: null, blocks: ['ticker-marquee'], defaultContent: [],
    },
    {
      id: 'rc6', name: 'intro-text', selector: '#main-content > section.section.inverse-section:nth-of-type(4)', style: 'inverse', blocks: [], defaultContent: ['#main-content > section.section.inverse-section:nth-of-type(4) > div.container'],
    },
    {
      id: 'rc7', name: 'faq-accordion', selector: '#main-content > section.section:nth-of-type(5)', style: 'light', blocks: ['accordion-faq'], defaultContent: ['#main-content > section.section:nth-of-type(5) div.section-heading'],
    },
    {
      id: 'rc8', name: 'how-we-work', selector: '#main-content > section.section.secondary-section:nth-of-type(6)', style: 'secondary', blocks: ['cards-steps'], defaultContent: ['#main-content > section.section.secondary-section:nth-of-type(6) div.section-heading'],
    },
    {
      id: 'rc9', name: 'field-notes-gallery', selector: '#main-content > section.section.inverse-section:nth-of-type(7)', style: 'inverse', blocks: ['columns-gallery'], defaultContent: ['#main-content > section.section.inverse-section:nth-of-type(7) div.section-heading'],
    },
    {
      id: 'rc10', name: 'cta', selector: '#main-content > section.section.accent-section', style: 'accent', blocks: ['cta-banner'], defaultContent: [],
    },
  ],
};

// PARSER REGISTRY
const parsers = {
  'hero-full': heroFullParser,
  'columns-feature': columnsFeatureParser,
  'tabs-cards': tabsCardsParser,
  'ticker-marquee': tickerMarqueeParser,
  'accordion-faq': accordionFaqParser,
  'cards-steps': cardsStepsParser,
  'columns-gallery': columnsGalleryParser,
  'cta-banner': ctaBannerParser,
};

// TRANSFORMER REGISTRY
const transformers = [
  cleanupTransformer,
  ...(PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [sectionsTransformer] : []),
];

/**
 * Execute all page transformers for a specific hook
 */
function executeTransformers(hookName, element, payload) {
  const enhancedPayload = {
    ...payload,
    template: PAGE_TEMPLATE,
  };
  transformers.forEach((transformerFn) => {
    try {
      transformerFn.call(null, hookName, element, enhancedPayload);
    } catch (e) {
      console.error(`Transformer failed at ${hookName}:`, e);
    }
  });
}

/**
 * Find all blocks on the page based on the embedded template configuration
 */
function findBlocksOnPage(document, template) {
  const pageBlocks = [];
  template.blocks.forEach((blockDef) => {
    blockDef.instances.forEach((selector) => {
      const elements = document.querySelectorAll(selector);
      if (elements.length === 0) {
        console.warn(`Block "${blockDef.name}" selector not found: ${selector}`);
      }
      elements.forEach((element) => {
        pageBlocks.push({
          name: blockDef.name,
          selector,
          element,
          section: blockDef.section || null,
        });
      });
    });
  });
  console.log(`Found ${pageBlocks.length} block instances on page`);
  return pageBlocks;
}

export default {
  transform: (payload) => {
    const {
      document, url, html, params,
    } = payload;

    const main = document.body;

    // 1. beforeTransform transformers
    executeTransformers('beforeTransform', main, payload);

    // 2. Find blocks on page
    const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);

    // 3. Parse each block
    pageBlocks.forEach((block) => {
      if (!block.element.parentNode) return;
      const parser = parsers[block.name];
      if (parser) {
        try {
          parser(block.element, { document, url, params });
        } catch (e) {
          console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
        }
      } else {
        console.warn(`No parser found for block: ${block.name}`);
      }
    });

    // 4. afterTransform transformers (cleanup + section breaks/metadata)
    executeTransformers('afterTransform', main, payload);

    // 5. WebImporter built-in rules
    const hr = document.createElement('hr');
    main.appendChild(hr);
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    // 6. Generate sanitized path
    const path = WebImporter.FileUtils.sanitizePath(
      new URL(params.originalURL).pathname.replace(/\/$/, '').replace(/\.html$/, '') || '/index',
    );

    return [{
      element: main,
      path,
      report: {
        title: document.title,
        template: PAGE_TEMPLATE.name,
        blocks: pageBlocks.map((b) => b.name),
      },
    }];
  },
};
