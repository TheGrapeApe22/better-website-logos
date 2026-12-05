// ==UserScript==
// @name        beryllium_schoology
// @namespace   better_website_logos
// @icon        https://media.discordapp.net/attachments/1082479802713382953/1271044154192826418/HD_beryl.png?ex=6b13df9d&is=6b128e1d&hm=3ab4def891ca0a364b746d098dad64bb52f2a0ebb26b8d6470f041fdf27a0c2b&format=webp&quality=lossless
// @match       *://fuhsd.schoology.com/*
// @grant       none
// @author      https://github.com/TheGrapeApe22
// ==/UserScript==

CHEESE = "https://media.discordapp.net/attachments/1082479802713382953/1271044154192826418/HD_beryl.png?ex=6b13df9d&is=6b128e1d&hm=3ab4def891ca0a364b746d098dad64bb52f2a0ebb26b8d6470f041fdf27a0c2b&format=webp&quality=lossless"

// tab icon
document.querySelectorAll('head > link[rel~="icon"]').forEach(item => {item.setAttribute("href", CHEESE);});

// replace svg
container = document.querySelector('#header > header > nav > ul._2trRU._2K08O.fSqCh._1tpub.Header-ul-left-32oc0 > li:nth-child(1) > a')
container.querySelector('svg').remove()
container.prepend(Object.assign(document.createElement('img'), {
  src: CHEESE,
  id: 'new_cheese',
  style: 'width: 32px;',
}));