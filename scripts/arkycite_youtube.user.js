// ==UserScript==
// @name        arkycite_youtube
// @namespace   better_website_logos
// @icon        https://static.wikia.nocookie.net/mindustry-unofficial/images/6/61/Arkycite.png
// @match       *://*.youtube.com/*
// @grant       none
// @author      https://github.com/TheGrapeApe22
// @tag         better_website_logos
// ==/UserScript==

CHEESE = "data:image/webp;base64,UklGRhwBAABXRUJQVlA4TBABAAAvH8AHEK+gpm0jKPw53vRiuKxHQk3bRlD4s7tvPxbNqKBtGyaoh3kc+gxEkrFBfC0h1aKHOkTdqxjJe0bUgAUOaKCAaEdn33R0znkBCBzGttVEGJ5fjKSl/1pXfjAUENF/Bm7bNpLttjc7X1G/JE+4tFiZCUzkbZkgyt8NplmFgJsG7poMJsNt8n668YMZXu2JzEs/9s7147VB1h7+ca67bO3BNep1ctpb+tYD4OXEELaGseMVaQkHZAOQI4GBP9ASNjD16ocpSHW79P0IiRJYrYvXZogRWs4VWI9jNZyMwL1tp9xH5WgyHJyksekHL0eF87JhV2Mp0u+ODTQrhyYUtZtqUk4Cv2pUaRqp1MdUAQ=="

// set tab icon
document.querySelectorAll('head > link[rel~="icon"]').forEach(item => {item.setAttribute("href", CHEESE);});


function replace() {
  const og_icon = document.querySelector("#yt-ringo2-svg_yt9");
  if (!og_icon)
    return false;

  const container = og_icon.parentElement;

  if (container.querySelector('img'))
    return true;

  container.style.display = 'grid';

  og_icon.style.gridArea = '1 / 1';
  og_icon.style.clipPath = 'inset(0 0 0 30px)';

  container.appendChild(Object.assign(document.createElement('img'), {
    src: CHEESE,
    id: 'new_cheese',
    style: 'height: 24px; grid-area: 1/1',
  }));
  return true;
}


const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
(async function () {
  for (let i = 0; i < 3; i++) {
    await sleep(2000);
    replace();
  }
})();