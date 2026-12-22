// ==UserScript==
// @name        google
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
const LOGO = Assets.GOOGLE_CHEESE;
const GOOGLE_SUBSTITUTE = 'Cheese';

Utils.setTabIcon(ICON);

// tab title
Utils.filterText(document.querySelector('head > title'), 'Google', GOOGLE_SUBSTITUTE);

// login stuff
Utils.applyWhenAvailable(
  '.a19L2.TrZEUc',
  el => Utils.replaceIcon(el, Utils.createIcon(ICON, 'google_login_icon'), { matchOldWidth: true, matchOldHeight: true })
);
for (const selector of ['.WHUyzc', '[jsname="VdSJob"] > span']) {
  Utils.applyWhenAvailable(
    selector, el => Utils.filterText(el, 'Google', GOOGLE_SUBSTITUTE, true)
  );
}

// big google logo on https://www.google.com
Utils.applyWhenAvailable(
  'svg[aria-label="Google"]',
  el => Utils.replaceIcon(el, Utils.createIcon(LOGO, 'google_logo', {transform: 'translateY(-10px)'}), { matchOldWidth: true })
);

// left bar thing
Utils.applyWhenAvailable(
  '[aria-label="Go to Google home"]  > svg',
  el => Utils.replaceIcon(el, Utils.createIcon(ICON, 'google_home_icon'), { matchOldWidth: true })
);
Utils.applyWhenAvailable(
  '[aria-label="Google Search"] > svg',
  el => Utils.replaceIcon(el, Utils.createIcon(LOGO, 'google_search_icon'), { matchOldWidth: true })
);