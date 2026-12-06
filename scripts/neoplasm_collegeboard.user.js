// ==UserScript==
// @name        neoplasm_collegeboard
// @namespace   better_website_logos
// @icon        https://static.wikia.nocookie.net/mindustry-unofficial/images/f/fe/Neoplasm.png
// @match       *://*.collegeboard.org/*
// @grant       none
// @author      https://github.com/TheGrapeApe22
// @tag         better_website_logos
// ==/UserScript==

CHEESE = "data:image/webp;base64,UklGRo4AAABXRUJQVlA4TIEAAAAvH8AHEA5HbSRJEowltrwGdFUfNUMg4xMSCyb+ErGlsU8gkIaEBpih/k9AXvx/YIR2joF0zHEvC+b4TFbMcfYrnbEtDxU4cAkP/VzgCsAIbQOwlcL6IdxTWe9FAawT9ld8g0ADoO65QAWw7tiz9pZ2Dljsc8dL2UnS5XCRtuS45KMA"

// set tab icon
document.querySelectorAll('head > link[rel~="icon"]').forEach(item => {item.setAttribute("href", CHEESE);});


function replace() {
  if (document.querySelector('#new_cheese')) return true;

  const desc = document.querySelector("#desc_logo");
  if (!desc)
    return false;

  const og_icon = desc.parentElement;
  og_icon.parentElement.prepend(Object.assign(document.createElement('img'), {
    src: CHEESE,
    id: 'new_cheese',
    style: 'height: 30px;',
  }));
  og_icon.remove();

  return true;
}

async function overlay() {
  const shadowDoc = document.querySelector("cbw-header").shadowRoot; // WHYYY IS THIS A THING.

  if (shadowDoc.querySelector('#new_cheese')) return true;

  const container = shadowDoc.querySelector('h1.cbw-main-logo.cbw-acorn.cbw-hidden-xs > .cbw-logo'); // amazing refined super flexible selector
  if (!container)
    return false;

  container.style.display = 'grid';
  container.style.alignItems = 'center';

  const is_small = (['prod.idp.collegeboard.org', 'www.collegeboard.org'].includes(window.location.hostname));

  container.append(Object.assign(document.createElement('img'), {
    src: CHEESE,
    id: 'new_cheese',
    style: `height: ${is_small ? 20 : 30}px; grid-area: 1/1; z-index: 999; margin: 0px 0px 2px ${is_small ? 12 : 8}px; background-color: var(--cb-color-text-primary)`,
  }));

  return true;
}


const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
(async function () {
  for (let i = 0; i < 3; i++) {
    await sleep(2000);
    replace();
    overlay();
  }
})();