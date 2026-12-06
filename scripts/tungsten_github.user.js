// ==UserScript==
// @name        tungsten_github
// @namespace   better_website_logos
// @icon        https://static.wikia.nocookie.net/mindustry-unofficial/images/a/a3/Tungsten.png/revision/latest?cb=20220601235940
// @match       *://github.com/*
// @grant       none
// @author      https://github.com/TheGrapeApe22
// @tag         better_website_logos
// ==/UserScript==

CHEESE = "data:image/webp;base64,UklGRjoBAABXRUJQVlA4TC0BAAAvH8AHENegqG0kx8ufzBLb5/WCQ1HbSI75oziMvcw+FLVtJHn4Exs085y9Vwgh2cqC/A/yRYIMpEB6HkW2/GgUNnKy5+QJXztL7+XmuHXgIVionXt3rurDPO0LN8epB42DIIDYSJIiqZehFmapl/w3FLvrXm9ARP8ZuG3bSI56e6avOP9ZolRE0ugHE3mSRL/4KdpvUo5UrDB0bWHC2KDORDJkL2KfFkBdFPV9KXXyug8wIkStmy4BYZoCnuFTtqoLFtVlqG792tXIKML8fMs5NxGGUmz8jWVwTK1T3ga8oS8MQGHr9EWn23drqypjplYP4Nta1EXq2jWw0xLTwrHpXI4pvAiTToHxfK5+XFR1agnPV1MwPOp+MlEr20qxs5qNM2WL0+us6n755zkBAA=="


function replace() {
  // tab icon
  document.querySelectorAll('head > link[rel~="icon"]').forEach(item => {item.setAttribute("href", CHEESE);});

  // replace svg
  const old_icon = document.querySelector('svg.octicon.octicon-mark-github')
  if (!old_icon) return false;

  old_icon.parentElement.prepend(Object.assign(document.createElement('img'), {
    src: CHEESE,
    id: 'new_cheese',
    style: 'width: 32px;',
  }));
  old_icon.remove();

  return true;
}


const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

(async function () {
  for (let i = 0; i < 2; i++) {
    await sleep(2000);
    replace();
  }
})();