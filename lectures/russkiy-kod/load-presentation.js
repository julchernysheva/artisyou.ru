/* Keep the autonomous source intact; initialise analytics in the rendered document. */
(async function () {
  'use strict';
  try {
    var response = await fetch(new URL('./source-20261212.html', location.href));
    if (!response.ok) throw new Error('Presentation source unavailable');
    var source = await response.text();
    var hook = 'document.write(markup);';
    if (source.split(hook).length !== 2) throw new Error('Unexpected presentation bootstrap');
    var analytics = '<script defer src="/assets/art-is-you/analytics.js?v=20261212-1" data-ay-analytics></script>';
    var encoded = JSON.stringify(analytics + '</head>').replace(/</g, '\\u003c');
    var replacement = 'document.write(markup.replace("</head>", ' + encoded + '));';
    source = source.replace(hook, replacement);
    document.open();
    document.write(source);
    document.close();
  } catch (error) {
    console.error('Unable to open Russian Code presentation:', error);
    var message = document.createElement('p');
    message.textContent = 'Не удалось открыть презентацию. Обновите страницу, чтобы повторить.';
    document.body.replaceChildren(message);
  }
})();
