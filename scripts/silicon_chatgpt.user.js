// ==UserScript==
// @name        silicon_chatgpt
// @icon        https://static.wikia.nocookie.net/mindustry-unofficial/images/3/39/Silicon.png/revision/latest?cb=20250121032728
// @match       *://chatgpt.com/*
// @grant       none
// ==/UserScript==

CHEESE = "data:image/webp;base64,UklGRn4AAABXRUJQVlA4THIAAAAvH8AHEArIkeTGkfwa09aK9Xm1APZ8oxMCgcQrsDFmFggkikHtsG7/J2D/l2+F908wBPmIEYVgQCloaQQNCFQMBIZePAVG7rPAwP0lga8JfE1g4CrxvI1DY1uH0g0cClfbp0MSuM4+1bfb235nJ2v7jwQ="

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function spamReplace() {
  for (let i = 0; i < 2; i++) {
    await sleep(1000);

    // tab icon
    document.querySelectorAll('head > link[rel~="icon"]').forEach(item => {item.setAttribute("href", CHEESE);});
  }
}

spamReplace();