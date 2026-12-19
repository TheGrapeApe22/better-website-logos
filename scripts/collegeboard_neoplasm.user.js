// ==UserScript==
// @name        collegeboard_neoplasm
// @namespace   better_website_logos
// @tag         better_website_logos
// @icon        https://static.wikia.nocookie.net/mindustry-unofficial/images/f/fe/Neoplasm.png
// @author      https://github.com/TheGrapeApe22

// @match       *://*.collegeboard.org/*
// @grant       none
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/repeater.js
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/edit_elements.js
// ==/UserScript==

const CHEESE = 'data:image/webp;base64,UklGRo4AAABXRUJQVlA4TIEAAAAvH8AHEA5HbSRJEowltrwGdFUfNUMg4xMSCyb+ErGlsU8gkIaEBpih/k9AXvx/YIR2joF0zHEvC+b4TFbMcfYrnbEtDxU4cAkP/VzgCsAIbQOwlcL6IdxTWe9FAawT9ld8g0ADoO65QAWw7tiz9pZ2Dljsc8dL2UnS5XCRtuS45KMA';

const is_small = ([
  'prod.idp.collegeboard.org',
  'www.collegeboard.org'
].includes(window.location.hostname));

setTabIcon(CHEESE);

// replace the annoying text icon
const s = document.createElement('style');
s.textContent = `.okta-form-title.o-form-head::after { content: "🍇" !important; font-size: 40px !important; }`;
document.head.appendChild(s);

repeat(() => {
  replaceIcon(
    document.querySelector("#desc_logo?")?.parentElement,
    createIcon(CHEESE, 'thing1', {height: '30px'})
  );
  replaceIcon(
    document.querySelector('[data-test-id="logo"]')?.parentElement,
    createIcon(CHEESE, 'thing2', {height: '30px'})
  );

  // WHYYY IS THIS A THING.
  const shadowDoc = document.querySelector("cbw-header")?.shadowRoot;
  if (!shadowDoc) return false;
  if (shadowDoc.querySelector('#new_cheese')) return true;

  return overlayIcon(
    shadowDoc.querySelector('h1.cbw-main-logo.cbw-acorn.cbw-hidden-xs > .cbw-logo > *'),
    createIcon(CHEESE, 'thing3', {
      height: `${is_small ? 20 : 30}px`,
      margin: `0px 0px 2px ${is_small ? 12 : 8}px`,
      backgroundColor: 'var(--cb-color-text-primary)',
    })
  );
});