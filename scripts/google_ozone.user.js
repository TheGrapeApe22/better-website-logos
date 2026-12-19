// ==UserScript==
// @name        google_ozone
// @namespace   better_website_logos
// @tag         better_website_logos
// @icon        https://static.wikia.nocookie.net/mindustry-unofficial/images/d/de/Ozone.png/revision/latest
// @author      https://github.com/TheGrapeApe22

// @match       *://www.google.com/*
// @match       *://accounts.google.com/*
// @grant       none
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/repeater.js
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/edit_elements.js
// ==/UserScript==

const CHEESE = 'https://static.wikia.nocookie.net/mindustry-unofficial/images/d/de/Ozone.png/revision/latest';

setTabIcon(CHEESE);

applyWhenAvailable(
  '.a19L2.TrZEUc',
  el => replaceIcon(el, createIcon(CHEESE, 'google_login_icon'), true)
);

// function doStuff() {
//   replaceText(
//     ['.WHUyzc', '[jsname="VdSJob"] > span'],
//     'Google',
//     'Ozone'
//   )  
// }

const text_selectors = [
  '.WHUyzc',
  '[jsname="VdSJob"] > span'
];

text_selectors.forEach(selector =>
  applyWhenAvailable(
    selector, el => filterText(el, 'Google', 'Ozone', true)
  )
);

// doStuff();
// document.addEventListener("click", () => { repeat(doStuff); });