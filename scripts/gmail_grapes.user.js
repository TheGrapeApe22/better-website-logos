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

// grapes emoji
const ICON = 'https://assets.streamlinehq.com/image/private/w_512,h_512,ar_1/f_auto/v1/icons/2/grapes-r90n8vc4mxdmxua53ax34.png/grapes-tdoq6u9a0eoh7wvcoeqk9u.png';
// grmail icon
const LOGO = 'https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/assets/icons/grmail.png';

setTabIcon(ICON);

// top left logo
applyWhenAvailable(
  'img.gb_nd[role=presentation]',
  el => el.src = LOGO
);

// big gmail logo on loading screen
applyWhenAvailable(
  '#loading > div > div:not(.msg) > img',
  el => el.src = ICON
);

// google workspace logo on the bottom of loading screen
applyWhenAvailable(
  '#loading > div > div.msg > img',
  el => {
    el.src = LOGO;
    el.style.filter = 'brightness(50%)';
  }
);