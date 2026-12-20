// ==UserScript==
// @name        docs_cheesy
// @namespace   better_website_logos
// @tag         better_website_logos
// @icon        https://assets.streamlinehq.com/image/private/w_512,h_512,ar_1/f_auto/v1/icons/1/cheese-wedge-q0q6qtjkwiiw3et7lmiof.png/cheese-wedge-69k3zsn482n6y8ul49j4s.png
// @author      https://github.com/TheGrapeApe22

// @match       *://docs.google.com/*
// @grant       none
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/utils.js
// ==/UserScript==

// cheese
const ICON = 'https://assets.streamlinehq.com/image/private/w_512,h_512,ar_1/f_auto/v1/icons/1/cheese-wedge-q0q6qtjkwiiw3et7lmiof.png/cheese-wedge-69k3zsn482n6y8ul49j4s.png';

Utils.setTabIcon(ICON);

// fix icon in doc editor page

Utils.applyWhenAvailable('#docs-branding-logo > div > div', oldDiv => {
  Object.assign(oldDiv.parentElement.style, {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  });
  
  Utils.replaceIcon(oldDiv, Utils.createIcon(ICON, 'docs_editor_icon', {width: '32px'}));
});

// fix icon in home page
Utils.applyWhenAvailable('[aria-label="Docs"] > img', homeIcon => {
  Utils.setAttribute(homeIcon, 'src', ICON, true);
});

// fix little doc icon on each list item
const s = document.createElement('style');
s.textContent = `
  .docs-homescreen-img::before {
    content: "";
    display: inline-block;
    background-image: url(${ICON});
    background-size: cover;
    width: 20px;
    height: 20px;
  }

  .docs-homescreen-docs-type-2026-24 {
    left: 0px !important;
  }
`;
document.head.appendChild(s);