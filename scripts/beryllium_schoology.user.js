// ==UserScript==
// @name        beryllium_schoology
// @namespace   better_website_logos
// @tag         better_website_logos
// @icon        https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/assets/icons/HD_beryl.webp
// @author      https://github.com/TheGrapeApe22

// @match       *://*.schoology.com/*
// @grant       none
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/edit_elements.js
// ==/UserScript==

const CHEESE = 'https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/assets/icons/HD_beryl.webp';

setTabIcon(CHEESE);

replaceIcon(
  document.querySelector('a[data-sgy-sitenav="header-logo"] > svg'),
  createIcon(CHEESE, {width: '32px'})
);