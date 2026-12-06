// ==UserScript==
// @name        cheesy_docs
// @namespace   better_website_logos
// @tag         better_website_logos
// @icon        https://assets.streamlinehq.com/image/private/w_512,h_512,ar_1/f_auto/v1/icons/1/cheese-wedge-q0q6qtjkwiiw3et7lmiof.png/cheese-wedge-69k3zsn482n6y8ul49j4s.png
// @author      https://github.com/TheGrapeApe22

// @match       *://docs.google.com/*
// @grant       none
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/edit_elements.js
// ==/UserScript==

const CHEESE = 'https://assets.streamlinehq.com/image/private/w_512,h_512,ar_1/f_auto/v1/icons/1/cheese-wedge-q0q6qtjkwiiw3et7lmiof.png/cheese-wedge-69k3zsn482n6y8ul49j4s.png';

// set tab icon
setTabIcon(CHEESE);

// // replace icon in doc editor
// const editor_container = document.querySelector("#docs-branding-logo > div");
// if (editor_container) {
//   // remove old icon
//   editor_container.querySelector("div").remove();
//   // add cheese as child
//   editor_container.appendChild(createIcon(CHEESE, {width: '32px'}));
//   // center it
//   Object.assign(editor_container.style, {
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//   });
// }

const oldIcon = document.querySelector('#docs-branding-logo > div > div');
replaceIcon(
  oldIcon,
  createIcon(CHEESE, {width: '32px'})
);
if (oldIcon) {
  Object.assign(oldIcon.parentElement.style, {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  });
}

// fix icon in home page
const homepage_icon = document.querySelector('#gb > div.gb_8d.gb_be.gb_le > div.gb_fe.gb_Pd.gb_Qd > div.gb_hd > div > a > img');
if (homepage_icon) {
  homepage_icon.src = CHEESE;
  homepage_icon.srcset = CHEESE;
}