// ==UserScript==
// @name        collegeboard
// @namespace   better_website_logos
// @tag         better_website_logos
// @icon        https://assets.streamlinehq.com/image/private/w_512,h_512,ar_1/f_auto/v1/icons/1/cheese-wedge-q0q6qtjkwiiw3et7lmiof.png/cheese-wedge-69k3zsn482n6y8ul49j4s.png
// @author      https://github.com/TheGrapeApe22

// @match       *://*.collegeboard.org/*
// @grant       none
// @require     https://raw.githubusercontent.com/TheGrapeApe22/better-website-logos/refs/heads/main/utils/utils.js
// ==/UserScript==

const ICON = Assets.CHEESE;
const COLLEGEBOARD_LOGO = Assets.CHEESEBOARD;
const AP_CLASSROOM = Assets.CHEESE_CLASSROOM;
const REPLACE_WORD = 'Cheese';
const AP_ONLY = Assets.CHEESE_ONLY_CB;

// const ICON = Assets.SHIT;
// const COLLEGEBOARD_LOGO = Assets.SHITBOARD;
// const AP_CLASSROOM = Assets.SHIT_CLASSROOM;
// const REPLACE_WORD = 'Shit';
// const AP_ONLY = Assets.SHIT_ONLY_CB;

const MATCH_WORDS = /AP|Advanced Placement|SAT|(?i:College)|(?i:Career)/g;

Utils.setTabIcon(ICON);

// the three cards on the homepage
Utils.attachStyle(
  `.org-icon::before { ${Utils.getPseudoElementString({image: ICON, scale: 0.5})} }`,
  'homepage_cards'
);

// the big central acorn in blue circle on login
Utils.attachStyle(`
  #okta-sign-in.auth-container h2.okta-form-title:after .okta-form-title.o-form-head::after { content: '' !important; }
  #okta-sign-in.auth-container h2.okta-form-title::before, #okta-sign-in.auth-container h3.okta-form-title::before {
    ${Utils.getPseudoElementString({image: ICON, scale: 0.9, overridePositioning: false})}
  }
`, 'big_login');

// ap.collegeboard.org, the acorn logo
Utils.attachStyle(
  `.cbw-widget .cbw-logo.cbw-acorn::before { ${Utils.getPseudoElementString({image: ICON, scale: 0.7})} }`,
  'ap_acorn'
);


// ap.collegeboard.org, the blue AP logo to the right of the acorn
Utils.attachStyle(`
  .cbw-widget .cbw-logo.cbw-ap::before { ${Utils.getPseudoElementString({image: AP_ONLY, scale: 0.9})} }`,
  'ap_blue_logo'
);

// top left collegeboard logo
Utils.attachStyle(
  `.cbw-widget .cbw-logo.cbw-cb::before { ${Utils.getPseudoElementString({image: COLLEGEBOARD_LOGO, scale: 0.9})} }`,
  'all_collegeboard'
);

// title
Utils.filterText(document.querySelector('head > title'), MATCH_WORDS, REPLACE_WORD);


// top left text part of logo, https://apclassroom.collegeboard.org
Utils.applyWhenAvailable(
  '[data-test-id="apc"]',
  (element) => {
    const is_black = element.classList.contains('fill-black');
    Utils.replaceIcon(
      element,
      Utils.createIcon(AP_CLASSROOM, 'ap_classroom_logo', {height: '20px', filter: `brightness(${is_black ? 0 : 100}%)`})
    );
  },
  true
);

// top left acorn, https://apclassroom.collegeboard.org
Utils.applyWhenAvailable(
  ':has(> #desc_logo)',
  el => Utils.replaceIcon(el, Utils.createIcon(ICON, 'acorn_ap_classroom', {height: '25px', paddingRight: '1rem'})),
  true
);

Utils.filterAllDocumentText(MATCH_WORDS, REPLACE_WORD);