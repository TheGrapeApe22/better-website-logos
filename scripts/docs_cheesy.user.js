// ==UserScript==
// @name        docs_cheesy
// @namespace   better_website_logos
// @tag         better_website_logos
// @icon        https://assets.streamlinehq.com/image/private/w_512,h_512,ar_1/f_auto/v1/icons/1/cheese-wedge-q0q6qtjkwiiw3et7lmiof.png/cheese-wedge-69k3zsn482n6y8ul49j4s.png
// @author      https://github.com/TheGrapeApe22

// @match       *://docs.google.com/*
// @grant       none
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/edit_elements.js
// ==/UserScript==

// cheese
const ICON = 'https://assets.streamlinehq.com/image/private/w_512,h_512,ar_1/f_auto/v1/icons/1/cheese-wedge-q0q6qtjkwiiw3et7lmiof.png/cheese-wedge-69k3zsn482n6y8ul49j4s.png';

setTabIcon(ICON);

// fix icon in doc editor page

applyWhenAvailable('#docs-branding-logo > div > div', oldDiv => {
  Object.assign(oldDiv.parentElement.style, {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  });
  
  replaceIcon(oldDiv, createIcon(ICON, 'docs_editor_icon', {width: '32px'}));
});

// fix icon in home page
const homeIcon = document.querySelector('[aria-label="Docs"] > img');
setAttributePermanently(homeIcon, 'src', ICON);
setAttributePermanently(homeIcon, 'srcset', '');