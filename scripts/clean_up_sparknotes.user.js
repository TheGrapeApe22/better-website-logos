// ==UserScript==
// @name        clean_up_sparknotes
// @match       *://*.sparknotes.com/*
// @icon        https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2AyHM5oEZVRm0Oto9OoL496TJHFb4aNCh9lYrU2U19CzVygptupKXrac&s=10
// @grant       none
// ==/UserScript==

// remove bloat
to_remove = [
  "div.layout-wrapper-2018__column.layout-wrapper-2018__column--right-rail.redesign-right-rail.right-otherpage",
  "div.more-like-this",
  "#modal-ageCoppa > div.coppa-age-modal.snplusmodal__overlay",
  "body > footer",
  "body > header.global-header",
  "body > header.TitleHeader_header.redesign_title_header.TitleHeader_header--nonplus-header.TitleHeader_header--studyGuide",
]

for (const selector of to_remove) {
  document.querySelector(selector).remove()
}

// make wider
document.querySelector(".redesign-main-content").style.maxWidth = "none";