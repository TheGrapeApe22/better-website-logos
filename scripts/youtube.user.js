// ==UserScript==
// @name        youtube_arkycite
// @namespace   better_website_logos
// @tag         better_website_logos
// @icon        https://static.wikia.nocookie.net/mindustry-unofficial/images/6/61/Arkycite.png
// @author      https://github.com/TheGrapeApe22

// @match       *://*.youtube.com/*
// @grant       none
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/utils.js
// ==/UserScript==

// arkycite from mindustry
const ICON = Assets.ARKYCITE;

Utils.setTabIcon(ICON);

Utils.applyWhenAvailable(
  '#logo-icon > span > div > svg',
  el => Utils.overlayIcon(el, Utils.createIcon(ICON, 'youtube_top_left_icon', {height: '24px'}), '30px')
);