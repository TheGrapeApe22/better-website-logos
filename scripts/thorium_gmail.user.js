// ==UserScript==
// @name        thorium_gmail
// @namespace   better_website_logos
// @icon        https://static.wikia.nocookie.net/mindustry-unofficial/images/4/48/Thorium.png/revision/latest?cb=20210123102458
// @match       *://mail.google.com/*
// @grant       none
// @author      https://github.com/TheGrapeApe22
// @tag         better_website_logos
// ==/UserScript==

CHEESE = "https://static.wikia.nocookie.net/mindustry-unofficial/images/4/48/Thorium.png/revision/latest?cb=20210123102458"

// set tab icon
document.querySelectorAll('head > link[rel~="icon"]').forEach(item => {item.setAttribute("href", CHEESE);});


function replace() {
  const container = document.querySelector("#gb > div.gb_8d.gb_be.gb_le.gb_pd > div.gb_fe.gb_Pd.gb_Qd > div.gb_hd > div > a");
  if (!container)
    return false;

  container.style.display = 'grid';

  const og_icon = container.querySelector('img');
  og_icon.style.gridArea = '1 / 1';
  og_icon.style.clipPath = 'inset(0 0 0 40px)';

  container.appendChild(Object.assign(document.createElement('img'), {
    src: CHEESE,
    id: 'new_cheese',
    style: 'height: 40px; grid-area: 1/1',
  }));
  return true;
}


const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
(async function () {
  for (let i = 0; i < 2; i++) {
    await sleep(1000);
    replace();
  }
})();