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

  container.appendChild(createImage(CHEESE, {height: '40px'}));
  return true;
}


repeat(replace);