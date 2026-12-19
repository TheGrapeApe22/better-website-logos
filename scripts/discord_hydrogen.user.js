// ==UserScript==
// @name        discord_hydrogen
// @namespace   better_website_logos
// @tag         better_website_logos
// @icon        https://static.wikia.nocookie.net/mindustry-unofficial/images/e/ed/Hydrogen.png
// @author      https://github.com/TheGrapeApe22

// @match       *://discord.com/*
// @grant       none
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/repeater.js
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/edit_elements.js
// ==/UserScript==

const CHEESE = 'data:image/webp;base64,UklGRugAAABXRUJQVlA4TNsAAAAvH8AHEAanESBJSv6BtDtHLjhcZzJP91Lgt420jeRfQdGjt/Lo0SQpbNu2+f9iplMG2UYSeZAxP8hATmQM3LZtJLuIc3vkFfefxIIlqyaWOUl+YF1La4harLGSYk24ZRlXwL/v5XBZLABAz+jzv+V7hDWjAEHNrLEY30AXUJpZ1B3rAFkARV47sd6459I31b9h5QFaYHkMqy/D8hgW6hDA3Kz/C6ADrPEwJwc0SllMnmrBwNX8rXO5tYtdAacBLuDSSYAVAAk428tdjKjRzr5Go+4TcYnrhZF+SRcA';

// tab icon
// setTabIcon(CHEESE);
// const tabIcon = document.querySelector('link[rel=icon]');
setAttributePermanently(document.querySelector('link[rel=icon]'), 'href', CHEESE);

applyWhenAvailable(
  'div.childWrapper_JJ-hgR > svg',
  el => replaceIcon(el, createIcon(CHEESE, 'topLeftIcon', {height: '26px'}))
);

// tab title
// const title = document.querySelector('head > title');
// title.innerText = title.innerText.replaceAll("Discord", "Hydrogen");

// (new MutationObserver(() => {
//   const replace = title.innerText.replaceAll("Discord", "Hydrogen");
//   if (title.innerText != replace)
//     title.innerText = replace;
// })).observe(title, {characterData: true, childList: true, subtree: true});

applyWhenAvailable(
  'head > title',
  el => filterText(el, "Discord", "Hydrogen", true)
);