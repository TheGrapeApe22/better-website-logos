// ==UserScript==
// @name        graphite_google
// @namespace   better_website_logos
// @icon        https://static.wikia.nocookie.net/mindustry-unofficial/images/2/22/Graphite.png/revision/latest?cb=20210123102320
// @match       *://www.google.com/*
// @grant       none
// @author      https://github.com/TheGrapeApe22
// @tag         better_website_logos
// ==/UserScript==

CHEESE = "https://static.wikia.nocookie.net/mindustry-unofficial/images/2/22/Graphite.png/revision/latest?cb=20210123102320"

document.querySelectorAll('head > link[rel~="icon"]').forEach(item => {item.setAttribute("href", CHEESE);});