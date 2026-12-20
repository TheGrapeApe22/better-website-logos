// ==UserScript==
// @name        github
// @namespace   better_website_logos
// @tag         better_website_logos
// @icon        https://static.wikia.nocookie.net/mindustry-unofficial/images/a/a3/Tungsten.png
// @author      https://github.com/TheGrapeApe22

// @match       *://github.com/*
// @grant       none
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/utils.js
// ==/UserScript==

// tungsten from mindustry
const ICON = Assets.TUNGSTEN;

Utils.setTabIcon(ICON);

const selector = '[data-component="IconButton"] > svg.octicon.octicon-mark-github';

Utils.applyWhenAvailable(selector, el => {
  Utils.replaceIcon(el, Utils.createIcon(ICON, 'github_top_left_icon_1', {width: '32px'}));

  // one more time, because github fights back once and only once lol
  // Utils.applyWhenAvailable(
  //   selector,
  //   el => Utils.replaceIcon(el, Utils.createIcon(ICON, 'github_top_left_icon_2', {width: '32px'}))
  // );
}, true);