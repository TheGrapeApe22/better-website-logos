// ==UserScript==
// @name        google_graphite
// @namespace   better_website_logos
// @tag         better_website_logos
// @icon        https://static.wikia.nocookie.net/mindustry-unofficial/images/2/22/Graphite.png/revision/latest?cb=20210123102320
// @author      https://github.com/TheGrapeApe22

// @match       *://www.google.com/*
// @match       *://accounts.google.com/*
// @grant       none
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/edit_elements.js
// ==/UserScript==

const CHEESE = 'https://static.wikia.nocookie.net/mindustry-unofficial/images/2/22/Graphite.png/revision/latest?cb=20210123102320';

setTabIcon(CHEESE);

const oldIcon = document.querySelector('.a19L2.TrZEUc');
replaceIcon(
  oldIcon,
  createIcon(CHEESE, {
    width: `${oldIcon.clientWidth}px`,
    maxHeight: `${oldIcon.clientHeight}px`
  }, 'new_cheese_google')
);