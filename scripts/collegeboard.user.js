// ==UserScript==
// @name        collegeboard
// @namespace   better_website_logos
// @tag         better_website_logos
// @icon        https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/assets/icons/poop_emoji.png
// @author      https://github.com/TheGrapeApe22

// @match       *://*.collegeboard.org/*
// @grant       none
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/utils.js
// ==/UserScript==

const ICON = Assets.POOP;
const COLLEGEBOARD_LOGO = Assets.CHEESEBOARD;
const AP_CLASSROOM = Assets.SHIT_CLASSROOM;
const MATCH_WORDS = /AP|Advanced Placement|SAT|(?i:College)|(?i:Career)/g;
const REPLACE_WORD = 'Shit';

Utils.setTabIcon(ICON);

// the three cards on the homepage
Utils.attachStyle(`
  .org-icon::before {
    content: '' !important;
    background: url('${ICON}') center center / 100% auto no-repeat !important;
    display: block;
    width: 100%;
    height: 100%;
    transform: scale(0.5);
    position: static !important;
  }
  `, 'homepage_cards');

// the big central acorn in blue circle on login
Utils.attachStyle(`
  .okta-form-title.o-form-head::after {
    content: "💩" !important;
    font-size: 40px !important;
  }
  #okta-sign-in.auth-container h2.okta-form-title:after {
    content: '💩' !important;
  }
`, 'big_login');

// ap.collegeboard.org, the acorn logo
Utils.attachStyle(`
  .cbw-widget .cbw-logo.cbw-acorn::before {
    content: '💩' !important;
    font-size: 30px !important;
    margin: -3px 0px 0px 3px;
  }
`, 'ap_acorn');


// ap.collegeboard.org, the blue AP logo to the right of the acorn
Utils.attachStyle(`
  .cbw-widget .cbw-logo.cbw-ap::before {
    content: url(${AP_CLASSROOM});
    position: absolute !important;
    transform: scale(.15) !important;
    transform-origin: top left;
    margin: .2rem;
  }
`, 'ap_blue_logo');

// top left collegeboard logo
Utils.attachStyle(`
  cbw-widget .cbw-logo.cbw-cb::before {
    content: '';
    background: url('${COLLEGEBOARD_LOGO}') center center / 90% auto no-repeat !important;
    display: block;
    width: 100%;
    height: 100%;
    position: static !important;
  }
`, 'all_collegeboard');

// title
Utils.filterText(document.querySelector('head > title'), MATCH_WORDS, REPLACE_WORD);


// ap classroom text part of logo
Utils.applyWhenAvailable(
  '[data-test-id="apc"]',
  (element) => {
    const is_black = element.classList.contains('fill-black');
    Utils.replaceIcon(
      element,
      Utils.createIcon(AP_CLASSROOM, 'ap_classroom_logo', {height: '20px', filter: `brightness(${is_black ? 0 : 100}%)`})
    );
  }
);

// top left acorn, https://apclassroom.collegeboard.org
Utils.applyWhenAvailable(
  ':has(> #desc_logo)',
  el => Utils.replaceIcon(el, Utils.createIcon(ICON, {height: '25px', paddingRight: '1rem'}, 'acorn_classroom'))
);
// i forgot what this was
Utils.applyWhenAvailable(
  '[data-test-id="logo"]',
  el => Utils.replaceIcon(el, Utils.createIcon(ICON, {height: '30px'}, 'idk'))
);

Utils.filterAllDocumentText(MATCH_WORDS, REPLACE_WORD);