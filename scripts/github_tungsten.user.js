// ==UserScript==
// @name        github_tungsten
// @namespace   better_website_logos
// @tag         better_website_logos
// @icon        https://static.wikia.nocookie.net/mindustry-unofficial/images/a/a3/Tungsten.png
// @author      https://github.com/TheGrapeApe22

// @match       *://github.com/*
// @grant       none
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/repeater.js
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/edit_elements.js
// ==/UserScript==

// tungsten from mindustry
const ICON = 'data:image/webp;base64,UklGRjoBAABXRUJQVlA4TC0BAAAvH8AHENegqG0kx8ufzBLb5/WCQ1HbSI75oziMvcw+FLVtJHn4Exs085y9Vwgh2cqC/A/yRYIMpEB6HkW2/GgUNnKy5+QJXztL7+XmuHXgIVionXt3rurDPO0LN8epB42DIIDYSJIiqZehFmapl/w3FLvrXm9ARP8ZuG3bSI56e6avOP9ZolRE0ugHE3mSRL/4KdpvUo5UrDB0bWHC2KDORDJkL2KfFkBdFPV9KXXyug8wIkStmy4BYZoCnuFTtqoLFtVlqG792tXIKML8fMs5NxGGUmz8jWVwTK1T3ga8oS8MQGHr9EWn23drqypjplYP4Nta1EXq2jWw0xLTwrHpXI4pvAiTToHxfK5+XFR1agnPV1MwPOp+MlEr20qxs5qNM2WL0+us6n755zkBAA==';

setTabIcon(ICON);

const selector = '[data-component="IconButton"] > svg.octicon.octicon-mark-github';

applyWhenAvailable(selector, el => {
  replaceIcon(el, createIcon(ICON, 'github_top_left_icon_1', {width: '32px'}))

  // one more time, because github fights back once and only once lol
  applyWhenAvailable(
    selector,
    el => replaceIcon(el, createIcon(ICON, 'github_top_left_icon_2', {width: '32px'}))
  );
});