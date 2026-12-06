// ==UserScript==
// @name        chatgpt_silicon
// @namespace   better_website_logos
// @tag         better_website_logos
// @icon        https://static.wikia.nocookie.net/mindustry-unofficial/images/3/39/Silicon.png/revision/latest?cb=20250121032728
// @author      https://github.com/TheGrapeApe22

// @match       *://chatgpt.com/*
// @grant       none
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/repeater.js
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/edit_elements.js
// ==/UserScript==

const CHEESE = 'data:image/webp;base64,UklGRn4AAABXRUJQVlA4THIAAAAvH8AHEArIkeTGkfwa09aK9Xm1APZ8oxMCgcQrsDFmFggkikHtsG7/J2D/l2+F908wBPmIEYVgQCloaQQNCFQMBIZePAVG7rPAwP0lga8JfE1g4CrxvI1DY1uH0g0cClfbp0MSuM4+1bfb235nJ2v7jwQ=';

repeat(() => {
  setTabIcon(CHEESE);
});