// ==UserScript==
// @name        tungsten_github
// @namespace   better_website_logos
// @tag         better_website_logos
// @icon        https://static.wikia.nocookie.net/mindustry-unofficial/images/a/a3/Tungsten.png/revision/latest?cb=20220601235940
// @author      https://github.com/TheGrapeApe22

// @match       *://github.com/*
// @grant       none
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/repeater.js
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/edit_elements.js
// ==/UserScript==

const CHEESE = 'data:image/webp;base64,UklGRjoBAABXRUJQVlA4TC0BAAAvH8AHENegqG0kx8ufzBLb5/WCQ1HbSI75oziMvcw+FLVtJHn4Exs085y9Vwgh2cqC/A/yRYIMpEB6HkW2/GgUNnKy5+QJXztL7+XmuHXgIVionXt3rurDPO0LN8epB42DIIDYSJIiqZehFmapl/w3FLvrXm9ARP8ZuG3bSI56e6avOP9ZolRE0ugHE3mSRL/4KdpvUo5UrDB0bWHC2KDORDJkL2KfFkBdFPV9KXXyug8wIkStmy4BYZoCnuFTtqoLFtVlqG792tXIKML8fMs5NxGGUmz8jWVwTK1T3ga8oS8MQGHr9EWn23drqypjplYP4Nta1EXq2jWw0xLTwrHpXI4pvAiTToHxfK5+XFR1agnPV1MwPOp+MlEr20qxs5qNM2WL0+us6n755zkBAA==';

// function replace() {
  

//   // replace svg
//   const old_icon = document.querySelector('svg.octicon.octicon-mark-github')
//   if (!old_icon) return false;

//   old_icon.parentElement.prepend(createIcon(CHEESE, {width: '32px'}));
//   old_icon.remove();

//   return true;
// }

repeat(() => {
  setTabIcon(CHEESE);
  
  replaceIcon(
    document.querySelector('svg.octicon.octicon-mark-github'),
    createIcon(CHEESE, {width: '32px'})
  );
});