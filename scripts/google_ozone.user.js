// ==UserScript==
// @name        google_ozone
// @namespace   better_website_logos
// @tag         better_website_logos
// @icon        https://static.wikia.nocookie.net/mindustry-unofficial/images/d/de/Ozone.png/revision/latest
// @author      https://github.com/TheGrapeApe22

// @match       *://www.google.com/*
// @match       *://accounts.google.com/*
// @grant       none
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/utils.js
// ==/UserScript==

const ICON = Assets.OZONE;

Utils.setTabIcon(ICON);

Utils.applyWhenAvailable(
  '.a19L2.TrZEUc',
  el => Utils.replaceIcon(el, Utils.createIcon(ICON, 'google_login_icon'), {matchOldWidth: true})
);

for (const selector of ['.WHUyzc', '[jsname="VdSJob"] > span']) {
  Utils.applyWhenAvailable(
    selector, el => Utils.filterText(el, 'Google', 'Ozone', true)
  );
}

Utils.applyWhenAvailable(
  'svg[aria-label="Google"]',
  el => Utils.replaceIcon(el, Utils.createIcon(ICON, 'google_logo', {transform: 'translateY(-10px)'}), {matchOldWidth: true})
);