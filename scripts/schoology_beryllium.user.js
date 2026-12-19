// ==UserScript==
// @name        schoology_beryllium
// @namespace   better_website_logos
// @tag         better_website_logos
// @icon        https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/assets/icons/HD_beryl.webp
// @author      https://github.com/TheGrapeApe22

// @match       *://*.schoology.com/*
// @include https://accounts.google.com/*signin/accountchooser?*redirect_uri=*.schoology.com*
// @grant       none
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/repeater.js
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/edit_elements.js
// ==/UserScript==

const CHEESE = 'https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/assets/icons/HD_beryl.webp';
const GOOLOGY = 'https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/assets/icons/goology.png';
const GOOLOGY_DARK = 'https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/assets/icons/goology_dark.png';

setTabIcon(CHEESE);

// top left logo
replaceIcon(
  document.querySelector('a[data-sgy-sitenav="header-logo"] > svg'),
  createIcon(CHEESE, 'schoology_top_left_icon', {width: '32px'})
);

// right of top left logo
// document.documentElement.style.setProperty('--background-url', `url(${GOOLOGY})`);
const setGoologyPro = () => document.documentElement.style.setProperty('--background-url', `url(${GOOLOGY})`);
(new MutationObserver(setGoologyPro)).observe(document.documentElement, {attributeFilter: ['style']});
setGoologyPro();

// repeat(() => {

  // replaceIcon(
  //   document.querySelector('[data-sgy-sitenav="custom-header-logo"] > img'),
  //   createIcon(GOOLOGY_DARK, 'goology_top_left_logo', {height: '30px'})
  // );
// });

applyWhenAvailable(
  '[data-sgy-sitenav="custom-header-logo"] > img',
  el => replaceIcon(el, createIcon(GOOLOGY_DARK, 'goology_top_left_logo', {height: '30px'}))
);

// tab title
replaceText(['head > title'], "Schoology", "Goology")

// google signin stuff
const oldIcon = document.querySelector('#yDmH0d > c-wiz > main > div.zIgDIc > c-wiz > div > img');
if (oldIcon) {
  replaceIcon(
    oldIcon,
    createIcon(CHEESE, 'google_signin_icon', {
      width: `${oldIcon.clientWidth}px`,
      maxHeight: `${oldIcon.clientHeight}px`
    })
  );
}

replaceText(
  ['#headingSubtext > span > button', 'div.dMNVAe'],
  "Schoology",
  'Cheese'
);