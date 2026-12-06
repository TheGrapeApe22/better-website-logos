// ==UserScript==
// @name        arkycite_youtube
// @namespace   better_website_logos
// @tag         better_website_logos
// @icon        https://static.wikia.nocookie.net/mindustry-unofficial/images/6/61/Arkycite.png
// @author      https://github.com/TheGrapeApe22

// @match       *://*.youtube.com/*
// @grant       none
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/repeater.js
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/edit_elements.js
// ==/UserScript==

CHEESE = "data:image/webp;base64,UklGRhwBAABXRUJQVlA4TBABAAAvH8AHEK+gpm0jKPw53vRiuKxHQk3bRlD4s7tvPxbNqKBtGyaoh3kc+gxEkrFBfC0h1aKHOkTdqxjJe0bUgAUOaKCAaEdn33R0znkBCBzGttVEGJ5fjKSl/1pXfjAUENF/Bm7bNpLttjc7X1G/JE+4tFiZCUzkbZkgyt8NplmFgJsG7poMJsNt8n668YMZXu2JzEs/9s7147VB1h7+ca67bO3BNep1ctpb+tYD4OXEELaGseMVaQkHZAOQI4GBP9ASNjD16ocpSHW79P0IiRJYrYvXZogRWs4VWI9jNZyMwL1tp9xH5WgyHJyksekHL0eF87JhV2Mp0u+ODTQrhyYUtZtqUk4Cv2pUaRqp1MdUAQ=="

setTabIcon(CHEESE);

// function replace() {
  // const og_icon = document.querySelector("#yt-ringo2-svg_yt9");
  // if (!og_icon)
  //   return false;

  // const container = og_icon.parentElement;

  // if (container.querySelector('img'))
  //   return true;

  // container.style.display = 'grid';

  // og_icon.style.gridArea = '1 / 1';
  // og_icon.style.clipPath = 'inset(0 0 0 30px)';

  // container.appendChild(createIcon(CHEESE, {height: '24px'}));
  // return true;
// }

repeat((() => {
  overlayIcon(
    document.querySelector("#yt-ringo2-svg_yt9"),
    createIcon(CHEESE, {height: '24px'}),
    { cropLeft: '30px' }
  );
}));