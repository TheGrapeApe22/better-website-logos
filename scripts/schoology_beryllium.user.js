// ==UserScript==
// @name        schoology_beryllium
// @namespace   better_website_logos
// @tag         better_website_logos
// @icon        https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/assets/icons/HD_beryl.webp
// @author      https://github.com/TheGrapeApe22

// @match       *://*.schoology.com/*
// @include https://accounts.google.com/*signin/accountchooser?*redirect_uri=*.schoology.com*
// @grant       none
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/edit_elements.js
// ==/UserScript==

const CHEESE = 'https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/assets/icons/HD_beryl.webp';
const REPLACE_TEXT = 'Cheese'

setTabIcon(CHEESE);

replaceIcon(
  document.querySelector('a[data-sgy-sitenav="header-logo"] > svg'),
  createIcon(CHEESE, {width: '32px'})
);

// google signin stuff
const oldIcon = document.querySelector('#yDmH0d > c-wiz > main > div.zIgDIc > c-wiz > div > img');
replaceIcon(
  oldIcon,
  createIcon(CHEESE, {
    width: `${oldIcon.clientWidth}px`,
    maxHeight: `${oldIcon.clientHeight}px`
  })
);

replaceText(
  document.querySelector('#headingSubtext > span > button'),
  "Schoology",
  REPLACE_TEXT
);

replaceText(
  document.querySelector("div.dMNVAe"),
  "Schoology",
  REPLACE_TEXT
);