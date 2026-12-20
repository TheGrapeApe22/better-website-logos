// ==UserScript==
// @name        discord_hydrogen
// @namespace   better_website_logos
// @tag         better_website_logos
// @icon        https://static.wikia.nocookie.net/mindustry-unofficial/images/e/ed/Hydrogen.png
// @author      https://github.com/TheGrapeApe22

// @match       *://discord.com/*
// @grant       none
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/utils.js
// ==/UserScript==

// hydrogen from mindustry
const ICON = 'data:image/webp;base64,UklGRugAAABXRUJQVlA4TNsAAAAvH8AHEAanESBJSv6BtDtHLjhcZzJP91Lgt420jeRfQdGjt/Lo0SQpbNu2+f9iplMG2UYSeZAxP8hATmQM3LZtJLuIc3vkFfefxIIlqyaWOUl+YF1La4harLGSYk24ZRlXwL/v5XBZLABAz+jzv+V7hDWjAEHNrLEY30AXUJpZ1B3rAFkARV47sd6459I31b9h5QFaYHkMqy/D8hgW6hDA3Kz/C6ADrPEwJwc0SllMnmrBwNX8rXO5tYtdAacBLuDSSYAVAAk428tdjKjRzr5Go+4TcYnrhZF+SRcA';

// tab icon
Utils.setTabIcon(ICON);

// top left icon
Utils.applyWhenAvailable(
  'div.childWrapper_JJ-hgR > svg',
  el => Utils.replaceIcon(el, Utils.createIcon(ICON, 'top_left_icon', {height: '26px'}))
);

// tab title
Utils.applyWhenAvailable(
  'head > title',
  el => Utils.filterText(el, "Discord", "Hydrogen", true)
);