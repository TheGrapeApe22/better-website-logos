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

const CHEESE = 'https://assets.streamlinehq.com/image/private/w_512,h_512,ar_1/f_auto/v1/icons/1/cheese-wedge-q0q6qtjkwiiw3et7lmiof.png/cheese-wedge-69k3zsn482n6y8ul49j4s.png';

setTabIcon(CHEESE);

// fix icon in doc editor page
const oldIcon = document.querySelector('#docs-branding-logo > div > div');
if (oldIcon) {
  Object.assign(oldIcon.parentElement.style, {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  });
}
replaceIcon(
  oldIcon,
  createIcon(CHEESE, {width: '32px'})
);

// fix icon in home page
// TODO: persistent
const homeIcon = document.querySelector('[aria-label="Docs"] > img');
// if (homeIcon) {
//   homeIcon.src = CHEESE;
//   homeIcon.srcset = CHEESE;
// }
replaceAttributePersistent(homeIcon, 'src', CHEESE);
replaceAttributePersistent(homeIcon, 'srcset', CHEESE);