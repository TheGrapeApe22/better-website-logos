// ==UserScript==
// @name        hydrogen discord
// @namespace   better_website_logos
// @icon        https://static.wikia.nocookie.net/mindustry-unofficial/images/e/ed/Hydrogen.png
// @match       *://discord.com/*
// @grant       none
// @author      https://github.com/TheGrapeApe22
// @tag         better_website_logos
// ==/UserScript==

const CHEESE = 'data:image/webp;base64,UklGRugAAABXRUJQVlA4TNsAAAAvH8AHEAanESBJSv6BtDtHLjhcZzJP91Lgt420jeRfQdGjt/Lo0SQpbNu2+f9iplMG2UYSeZAxP8hATmQM3LZtJLuIc3vkFfefxIIlqyaWOUl+YF1La4harLGSYk24ZRlXwL/v5XBZLABAz+jzv+V7hDWjAEHNrLEY30AXUJpZ1B3rAFkARV47sd6459I31b9h5QFaYHkMqy/D8hgW6hDA3Kz/C6ADrPEwJwc0SllMnmrBwNX8rXO5tYtdAacBLuDSSYAVAAk428tdjKjRzr5Go+4TcYnrhZF+SRcA';

// tab icon
const iconElement = document.querySelector('link[rel=icon]');

(new MutationObserver((mutations) => {
  if (iconElement.href != CHEESE)
    iconElement.href = CHEESE;
})).observe(iconElement, {attributeFilter: ['href']});


// top left logo
function replace() {
  const container = document.querySelector('div.childWrapper_JJ-hgR.childWrapperNoHoverBg_JJ-hgR');
  if (!container) return false;

  container.querySelector('svg').remove();
  container.appendChild(Object.assign(document.createElement('img'), {
    src: CHEESE,
    id: 'new_cheese',
    style: 'height: 26px',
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