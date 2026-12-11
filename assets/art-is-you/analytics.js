/* ART.IS.YOU analytics — 2026-12-12 */
(function () {
  'use strict';
  if (!/^(www\.)?artisyou\.ru$/.test(location.hostname) || window.self !== window.top || window.__ayAnalyticsStarted) return;
  window.__ayAnalyticsStarted = true;
  function load(src) {
    var tag = document.createElement('script');
    tag.async = true;
    tag.src = src;
    document.head.appendChild(tag);
  }

  window.ym = window.ym || function () { (window.ym.a = window.ym.a || []).push(arguments); };
  window.ym.l = window.ym.l || Date.now();
  window.ym(108421740, 'init', { accurateTrackBounce: true, trackLinks: true, clickmap: false, webvisor: false });
  load('https://mc.yandex.ru/metrika/tag.js');

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  load('https://www.googletagmanager.com/gtm.js?id=GTM-PC54F7QS');
})();
