// ==UserScript==
// @name        schoology
// @namespace   better_website_logos
// @tag         better_website_logos
// @icon        https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/assets/icons/HD_beryl.webp
// @author      https://github.com/TheGrapeApe22

// @match       *://*.schoology.com/*
// @include https://accounts.google.com/*signin/accountchooser?*redirect_uri=*.schoology.com*
// @grant       none
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/utils.js
// ==/UserScript==

const ICON = Assets.BERYLLIUM;
const GOOLOGY = Assets.GOOLOGY;
const GOOLOGY_DARK = Assets.GOOLOGY_DARK;
const SCHOOLOGY_SUBSTITUTE = 'Goology';

Utils.setTabIcon(ICON);

// top left icon
Utils.replaceIcon(
  document.querySelector('a[data-sgy-sitenav="header-logo"] > svg'),
  Utils.createIcon(ICON, 'schoology_top_left_icon'),
  { matchOldHeight: true }
);

// right of top left logo, if extension enabled
const setGoologyPro = () => document.documentElement.style.setProperty('--background-url', `url(${GOOLOGY})`);
(new MutationObserver(setGoologyPro)).observe(document.documentElement, {attributeFilter: ['style']});
setGoologyPro();

// if not extension
Utils.applyWhenAvailable(
  '[data-sgy-sitenav="custom-header-logo"] > img',
  el => Utils.replaceIcon(el, Utils.createIcon(GOOLOGY_DARK, 'goology_top_left_logo', { height: '30px' }))
);

// tab title
Utils.filterText(document.querySelector('head > title'), 'Schoology', SCHOOLOGY_SUBSTITUTE);

// google signin stuff
Utils.applyWhenAvailable(
  '#yDmH0d > c-wiz > main > div.zIgDIc > c-wiz > div > img',
  el => Utils.replaceIcon(el, Utils.createIcon(ICON, 'google_signin_icon'), { matchOldWidth: true, matchOldHeight: true })
);

for (const selector of ['#headingSubtext > span > button', 'div.dMNVAe']) {
  Utils.filterText(document.querySelector(selector), 'Schoology', SCHOOLOGY_SUBSTITUTE);
}
