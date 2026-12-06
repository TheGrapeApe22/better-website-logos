// ==UserScript==
// @name        thorium_gmail
// @namespace   better_website_logos
// @tag         better_website_logos
// @icon        https://static.wikia.nocookie.net/mindustry-unofficial/images/4/48/Thorium.png/revision/latest?cb=20210123102458
// @author      https://github.com/TheGrapeApe22

// @match       *://mail.google.com/*
// @grant       none
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/repeater.js
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/edit_elements.js
// ==/UserScript==

CHEESE = "https://static.wikia.nocookie.net/mindustry-unofficial/images/4/48/Thorium.png/revision/latest?cb=20210123102458"
SELECTOR = "img.gb_nd[role=presentation]"

setTabIcon(CHEESE);

repeat((() => {
  overlayIcon(
    document.querySelector(SELECTOR),
    createIcon(CHEESE, {height: '40px'}),
    { cropLeft: '40px' }
  );
}));