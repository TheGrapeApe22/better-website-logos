// ==UserScript==
// @name        gmail_grapes
// @namespace   better_website_logos
// @tag         better_website_logos
// @icon        https://assets.streamlinehq.com/image/private/w_512,h_512,ar_1/f_auto/v1/icons/2/grapes-r90n8vc4mxdmxua53ax34.png/grapes-tdoq6u9a0eoh7wvcoeqk9u.png
// @author      https://github.com/TheGrapeApe22

// @match       *://mail.google.com/*
// @grant       none
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/repeater.js
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/edit_elements.js
// ==/UserScript==

const CHEESE = 'https://assets.streamlinehq.com/image/private/w_512,h_512,ar_1/f_auto/v1/icons/2/grapes-r90n8vc4mxdmxua53ax34.png/grapes-tdoq6u9a0eoh7wvcoeqk9u.png';
// const THORIUM = "https://static.wikia.nocookie.net/mindustry-unofficial/images/4/48/Thorium.png";
const GRMAIL = 'https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/assets/icons/grmail.png';
const SELECTOR = 'img.gb_nd[role=presentation]';

setTabIcon(CHEESE);

// repeat((() => {
//   const logo = document.querySelector(SELECTOR);
//   if (logo)
//     Object.assign(logo, { src: GRMAIL, srcset: '' });
// }));

applyWhenAvailable(
  'img.gb_nd[role=presentation]',
  el => {
    setAttributePermanently(el, 'src', GRMAIL);
    setAttributePermanently(el, 'srcset', '');
  }
);