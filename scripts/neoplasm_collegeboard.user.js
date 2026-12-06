// ==UserScript==
// @name        neoplasm_collegeboard
// @namespace   better_website_logos
// @tag         better_website_logos
// @icon        https://static.wikia.nocookie.net/mindustry-unofficial/images/f/fe/Neoplasm.png
// @author      https://github.com/TheGrapeApe22

// @match       *://*.collegeboard.org/*
// @grant       none
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/repeater.js
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/edit_elements.js
// ==/UserScript==

CHEESE = "data:image/webp;base64,UklGRo4AAABXRUJQVlA4TIEAAAAvH8AHEA5HbSRJEowltrwGdFUfNUMg4xMSCyb+ErGlsU8gkIaEBpih/k9AXvx/YIR2joF0zHEvC+b4TFbMcfYrnbEtDxU4cAkP/VzgCsAIbQOwlcL6IdxTWe9FAawT9ld8g0ADoO65QAWw7tiz9pZ2Dljsc8dL2UnS5XCRtuS45KMA"

setTabIcon(CHEESE);

function replace() {
  if (document.querySelector('#new_cheese')) return true;

  const desc = document.querySelector("#desc_logo");
  if (!desc)
    return false;

  const og_icon = desc.parentElement;
  og_icon.parentElement.prepend(createIcon(CHEESE, {height: '30px'}));
  og_icon.remove();

  return true;
}

function overlay() {
  const shadowThing = document.querySelector("cbw-header"); // WHYYY IS THIS A THING.
  if (!shadowThing) return false;

  // const shadowDoc = shadowThing.shadowRoot;
  // if (shadowDoc.querySelector('#new_cheese')) return true;

  // const container = shadowDoc.querySelector('h1.cbw-main-logo.cbw-acorn.cbw-hidden-xs > .cbw-logo'); // amazing refined super flexible selector
  // if (!container) return false;

  // container.style.display = 'grid';
  // container.style.alignItems = 'center';

  // const is_small = (['prod.idp.collegeboard.org', 'www.collegeboard.org'].includes(window.location.hostname));

  // container.append(createIcon(CHEESE, {
  //   height: `${is_small ? 20 : 30}px`,
  //   margin: `0px 0px 2px ${is_small ? 12 : 8}px`,
  //   backgroundColor: 'var(--cb-color-text-primary)',
  // }));

  overlayIcon(
    shadowThing.shadowRoot.querySelector('h1.cbw-main-logo.cbw-acorn.cbw-hidden-xs > .cbw-logo > *'),
    createIcon(CHEESE, {
      height: `${is_small ? 20 : 30}px`,
      margin: `0px 0px 2px ${is_small ? 12 : 8}px`,
      backgroundColor: 'var(--cb-color-text-primary)',
    }),
    { doc: shadowThing.shadowRoot }
  );

  return true;
}


repeat(() => {
  replace();
  overlay();
});