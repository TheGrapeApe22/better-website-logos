// ==UserScript==
// @name        youtube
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

// '#start #logo > div.ytd-topbar-logo-renderer > ytd-logo.ytd-topbar-logo-renderer > yt-icon#logo-icon.ytd-logo > span.yt-icon-shape.ytSpecIconShapeHost > div > svg',
// THIS SOMEHOW STILL CATCHES DUPLICATES.

// rip why does youtube have so many copies of the exact same logo structure?? EVEN DOWN TO THE IDs.
// except the last svg ID. haha promises go brrr
for (let i = 1; i <= 16; i++) {
  Utils.applyWhenAvailable(
    `#yt-ringo2-svg_yt${i}`,
    el => Utils.overlayIcon(el, Utils.createIcon(ICON, 'youtube_top_left_icon', {height: '24px'}), '30px')
  );
}