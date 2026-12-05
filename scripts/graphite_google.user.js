// ==UserScript==
// @name        graphite_google
// @icon        https://static.wikia.nocookie.net/mindustry-unofficial/images/2/22/Graphite.png/revision/latest?cb=20210123102320
// @match       *://www.google.com/*
// @grant       none
// ==/UserScript==

CHEESE = "https://static.wikia.nocookie.net/mindustry-unofficial/images/2/22/Graphite.png/revision/latest?cb=20210123102320"

document.querySelectorAll('head > link[rel~="icon"]').forEach(item => {item.setAttribute("href", CHEESE);});