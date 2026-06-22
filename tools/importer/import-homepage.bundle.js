/* eslint-disable */
var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // tools/importer/import-homepage.js
  var import_homepage_exports = {};
  __export(import_homepage_exports, {
    default: () => import_homepage_default
  });

  // tools/importer/parsers/hero-full.js
  function parse(element, { document }) {
    const bgImage = element.querySelector('.hero-bg img, img[fetchpriority="high"], img[class*="bg"]');
    const tag = element.querySelector('.tag, p[class*="tag"]');
    const heading = element.querySelector('h1, h2, [class*="heading"]');
    const lead = element.querySelector('.hero-lead, p[class*="lead"], .paragraph-xl');
    const ctaLinks = Array.from(element.querySelectorAll('.button-group a, a[class*="button"]'));
    if (!heading && !lead && ctaLinks.length === 0 && !bgImage) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [];
    if (bgImage) {
      cells.push([bgImage]);
    }
    const contentCell = [];
    if (tag) contentCell.push(tag);
    if (heading) contentCell.push(heading);
    if (lead) contentCell.push(lead);
    contentCell.push(...ctaLinks);
    cells.push([contentCell]);
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-full", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-feature.js
  function parse2(element, { document }) {
    const article = element.querySelector(".featured-article") || element;
    const image = article.querySelector(".featured-article-image img, img");
    const tag = article.querySelector('.tag, p[class*="tag"]');
    const heading = article.querySelector('h2, h3, [class*="heading"]');
    const paragraph = article.querySelector('p.paragraph-lg, p[class*="paragraph"], .utility-text-secondary');
    const ctaLinks = Array.from(article.querySelectorAll('.featured-article-footer a, a[class*="button"]'));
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
    cells.push([image || "", contentCell]);
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-feature", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/tabs-cards.js
  function parse3(element, { document }) {
    const menuButtons = Array.from(
      element.querySelectorAll('.tab-menu .tab-menu-link, .tab-menu button, [role="tab"]')
    );
    const panes = Array.from(
      element.querySelectorAll('.tab-pane, [role="tabpanel"]')
    );
    if (panes.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [];
    panes.forEach((pane, index) => {
      const button = menuButtons[index];
      const label = button ? (button.textContent || "").trim() : pane.id || `Tab ${index + 1}`;
      const grid = pane.querySelector('.grid-layout, [class*="grid"]') || pane;
      const cards = Array.from(grid.querySelectorAll(":scope > a.article-card, :scope > .article-card, a.article-card"));
      const contentCell = [];
      if (cards.length > 0) {
        cards.forEach((card) => contentCell.push(card));
      } else {
        contentCell.push(...pane.childNodes);
      }
      cells.push([label, contentCell]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "tabs-cards", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/ticker-marquee.js
  function parse4(element, { document }) {
    const track = element.querySelector(".ticker-track") || element;
    const nameSpans = Array.from(
      track.querySelectorAll(":scope > span")
    ).filter((span) => !span.classList.contains("ticker-sep"));
    const seen = /* @__PURE__ */ new Set();
    const names = [];
    nameSpans.forEach((span) => {
      const text = (span.textContent || "").trim();
      if (text && !seen.has(text)) {
        seen.add(text);
        names.push(text);
      }
    });
    if (names.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [];
    cells.push(names.map((name) => {
      const p = document.createElement("p");
      p.textContent = name;
      return p;
    }));
    const block = WebImporter.Blocks.createBlock(document, { name: "ticker-marquee", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/accordion-faq.js
  function parse5(element, { document }) {
    const items = Array.from(
      element.querySelectorAll('.faq-item, [class*="faq-item"]')
    );
    if (items.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [];
    items.forEach((item) => {
      const button = item.querySelector('.faq-question, button, [class*="question"]');
      let title = "";
      if (button) {
        const labelSpan = button.querySelector('span:not(.faq-icon):not([class*="icon"])');
        title = ((labelSpan || button).textContent || "").trim();
      }
      const answer = item.querySelector('.faq-answer, [class*="answer"]');
      const contentCell = [];
      if (answer) {
        contentCell.push(...answer.childNodes);
      }
      cells.push([title, contentCell.length ? contentCell : ""]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "accordion-faq", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-steps.js
  function parse6(element, { document }) {
    const items = Array.from(
      element.querySelectorAll('.editorial-index-item, [class*="index-item"]')
    );
    if (items.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [];
    items.forEach((item) => {
      const contentCell = [];
      const number = item.querySelector('.editorial-index-number, [class*="number"]');
      if (number && (number.textContent || "").trim()) {
        const numP = document.createElement("p");
        numP.textContent = (number.textContent || "").trim();
        contentCell.push(numP);
      }
      const heading = item.querySelector('h2, h3, h4, [class*="heading"]');
      if (heading) contentCell.push(heading);
      const paragraphs = Array.from(item.querySelectorAll("p"));
      paragraphs.forEach((p) => contentCell.push(p));
      cells.push([contentCell]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-steps", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-gallery.js
  function parse7(element, { document }) {
    let images = Array.from(
      element.querySelectorAll('img.gallery-img, img[class*="gallery"]')
    );
    if (images.length === 0) {
      images = Array.from(element.querySelectorAll("img"));
    }
    if (images.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [];
    cells.push(images.map((img) => img));
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-gallery", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cta-banner.js
  function parse8(element, { document }) {
    const heading = element.querySelector('h1, h2, h3, [class*="heading"]');
    const paragraph = element.querySelector('p.paragraph-lg, p[class*="paragraph"], p');
    const ctaLinks = Array.from(
      element.querySelectorAll('.button-group a, a[class*="button"]')
    );
    if (!heading && !paragraph && ctaLinks.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const contentCell = [];
    if (heading) contentCell.push(heading);
    if (paragraph) contentCell.push(paragraph);
    contentCell.push(...ctaLinks);
    const cells = [];
    cells.push([contentCell]);
    const block = WebImporter.Blocks.createBlock(document, { name: "cta-banner", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/wknd-adventures-cleanup.js
  var TransformHook = { beforeTransform: "beforeTransform", afterTransform: "afterTransform" };
  function transform(hookName, element, payload) {
    if (hookName === TransformHook.afterTransform) {
      WebImporter.DOMUtils.remove(element, [
        "a.skip-link",
        "div.navbar",
        "footer.footer",
        // safe leftover element cleanup
        "noscript",
        "link"
      ]);
    }
  }

  // tools/importer/transformers/wknd-adventures-sections.js
  var TransformHook2 = { beforeTransform: "beforeTransform", afterTransform: "afterTransform" };
  function transform2(hookName, element, payload) {
    if (hookName !== TransformHook2.afterTransform) return;
    const sections = payload && payload.template && payload.template.sections;
    if (!Array.isArray(sections) || sections.length < 2) return;
    const doc = element.ownerDocument;
    for (let i = sections.length - 1; i >= 0; i -= 1) {
      const section = sections[i];
      if (!section || !section.selector) continue;
      const sectionEl = element.querySelector(section.selector);
      if (!sectionEl) continue;
      if (section.style) {
        const metaBlock = WebImporter.Blocks.createBlock(doc, {
          name: "Section Metadata",
          cells: { style: section.style }
        });
        sectionEl.after(metaBlock);
      }
      if (i > 0 && sectionEl.previousElementSibling) {
        sectionEl.before(doc.createElement("hr"));
      }
    }
  }

  // tools/importer/import-homepage.js
  var PAGE_TEMPLATE = {
    name: "homepage",
    description: "WKND Adventures homepage with hero, featured story, activity tabs, ticker strip, intro text, FAQ accordion, how-we-work steps, field-notes gallery, and CTA section",
    urls: [
      "https://wknd-adventures.com/"
    ],
    blocks: [
      {
        name: "hero-full",
        instances: ["#main-content > section.hero-section.hero-section--full"]
      },
      {
        name: "columns-feature",
        instances: ["#main-content > section.section.secondary-section:nth-of-type(2) > div.container"]
      },
      {
        name: "tabs-cards",
        instances: ["#main-content > section.section:nth-of-type(3) div.tab-container"]
      },
      {
        name: "ticker-marquee",
        instances: ["#main-content > div.ticker-strip"]
      },
      {
        name: "accordion-faq",
        instances: ["#main-content > section.section:nth-of-type(5) div.faq-list"]
      },
      {
        name: "cards-steps",
        instances: ["#main-content > section.section.secondary-section:nth-of-type(6) div.editorial-index"]
      },
      {
        name: "columns-gallery",
        instances: [
          "#main-content > section.section.inverse-section:nth-of-type(7) div.grid-images",
          "#main-content > section.section.inverse-section:nth-of-type(7) > div.container > div.utility-margin-top-lg"
        ]
      },
      {
        name: "cta-banner",
        instances: ["#main-content > section.section.accent-section"]
      }
    ],
    sections: [
      {
        id: "rc2",
        name: "hero",
        selector: "#main-content > section.hero-section.hero-section--full",
        style: null,
        blocks: ["hero-full"],
        defaultContent: []
      },
      {
        id: "rc3",
        name: "featured-story",
        selector: "#main-content > section.section.secondary-section:nth-of-type(2)",
        style: "secondary",
        blocks: ["columns-feature"],
        defaultContent: []
      },
      {
        id: "rc4",
        name: "activity-tabs",
        selector: "#main-content > section.section:nth-of-type(3)",
        style: "light",
        blocks: ["tabs-cards"],
        defaultContent: ["#main-content > section.section:nth-of-type(3) div.section-heading"]
      },
      {
        id: "rc5",
        name: "ticker-strip",
        selector: "#main-content > div.ticker-strip",
        style: null,
        blocks: ["ticker-marquee"],
        defaultContent: []
      },
      {
        id: "rc6",
        name: "intro-text",
        selector: "#main-content > section.section.inverse-section:nth-of-type(4)",
        style: "inverse",
        blocks: [],
        defaultContent: ["#main-content > section.section.inverse-section:nth-of-type(4) > div.container"]
      },
      {
        id: "rc7",
        name: "faq-accordion",
        selector: "#main-content > section.section:nth-of-type(5)",
        style: "light",
        blocks: ["accordion-faq"],
        defaultContent: ["#main-content > section.section:nth-of-type(5) div.section-heading"]
      },
      {
        id: "rc8",
        name: "how-we-work",
        selector: "#main-content > section.section.secondary-section:nth-of-type(6)",
        style: "secondary",
        blocks: ["cards-steps"],
        defaultContent: ["#main-content > section.section.secondary-section:nth-of-type(6) div.section-heading"]
      },
      {
        id: "rc9",
        name: "field-notes-gallery",
        selector: "#main-content > section.section.inverse-section:nth-of-type(7)",
        style: "inverse",
        blocks: ["columns-gallery"],
        defaultContent: ["#main-content > section.section.inverse-section:nth-of-type(7) div.section-heading"]
      },
      {
        id: "rc10",
        name: "cta",
        selector: "#main-content > section.section.accent-section",
        style: "accent",
        blocks: ["cta-banner"],
        defaultContent: []
      }
    ]
  };
  var parsers = {
    "hero-full": parse,
    "columns-feature": parse2,
    "tabs-cards": parse3,
    "ticker-marquee": parse4,
    "accordion-faq": parse5,
    "cards-steps": parse6,
    "columns-gallery": parse7,
    "cta-banner": parse8
  };
  var transformers = [
    transform,
    ...PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [transform2] : []
  ];
  function executeTransformers(hookName, element, payload) {
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), {
      template: PAGE_TEMPLATE
    });
    transformers.forEach((transformerFn) => {
      try {
        transformerFn.call(null, hookName, element, enhancedPayload);
      } catch (e) {
        console.error(`Transformer failed at ${hookName}:`, e);
      }
    });
  }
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
            section: blockDef.section || null
          });
        });
      });
    });
    console.log(`Found ${pageBlocks.length} block instances on page`);
    return pageBlocks;
  }
  var import_homepage_default = {
    transform: (payload) => {
      const {
        document,
        url,
        html,
        params
      } = payload;
      const main = document.body;
      executeTransformers("beforeTransform", main, payload);
      const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);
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
      executeTransformers("afterTransform", main, payload);
      const hr = document.createElement("hr");
      main.appendChild(hr);
      WebImporter.rules.createMetadata(main, document);
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      const path = WebImporter.FileUtils.sanitizePath(
        new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html$/, "") || "/index"
      );
      return [{
        element: main,
        path,
        report: {
          title: document.title,
          template: PAGE_TEMPLATE.name,
          blocks: pageBlocks.map((b) => b.name)
        }
      }];
    }
  };
  return __toCommonJS(import_homepage_exports);
})();
