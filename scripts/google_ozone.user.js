// ==UserScript==
// @name        google_ozone
// @namespace   better_website_logos
// @tag         better_website_logos
// @icon        https://static.wikia.nocookie.net/mindustry-unofficial/images/d/de/Ozone.png/revision/latest
// @author      https://github.com/TheGrapeApe22

// @match       *://www.google.com/*
// @match       *://accounts.google.com/*
// @grant       none
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/repeater.js
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/edit_elements.js
// ==/UserScript==

const CHEESE = 'https://static.wikia.nocookie.net/mindustry-unofficial/images/d/de/Ozone.png/revision/latest';

setTabIcon(CHEESE);

function doStuff() {
  const oldIcon = document.querySelector('.a19L2.TrZEUc');
  if (oldIcon) {
    replaceIcon(
      oldIcon,
      createIcon(CHEESE, {
        width: `${oldIcon.clientWidth}px`,
        maxHeight: `${oldIcon.clientHeight}px`
      }, 'new_cheese_google')
    );
  }

  replaceText(
    ['.WHUyzc', '[jsname="VdSJob"] > span'],
    'Google',
    'Ozone'
  )
}

doStuff();

document.addEventListener("click", (event) => { repeat(doStuff); });
