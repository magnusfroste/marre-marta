/* Röst från Shipholm: färdiga MP3-filer i /ljud, med webbläsarens röst som reserv.
 *
 * ljud/lines.js fyller window.__ROST = { "exakt mening": "filnamn" }.
 * speak()-funktionen i appen frågar först __rost(text) och hoppar över
 * webbläsarens talsyntes när filen finns.
 *
 *   window.__rost(text)      -> true om en fil spelades
 *   window.__rost(text, true) -> samma, men stoppar det som spelas först
 *   window.__rostStopp()      -> stoppar pågående fil (och det som väntar)
 *   window.__rostEfter(text)  -> som __rost, men väntar tills raden som hörs är slut
 *   window.__rostOmTyst(text) -> säger raden bara om inget annat hörs just nu
 *   window.__rostFinns(text)  -> true om texten har en fil
 */
(function () {
  var ROST = (window.__ROST = window.__ROST || {});
  var inne = null, senast = 0;
  var ko = []; /* rader som väntar på att den som hörs ska bli klar */

  function stopp() {
    ko = [];
    if (inne) {
      try { inne.pause(); } catch (e) {}
      try { inne.currentTime = 0; } catch (e) {}
      inne = null;
    }
  }
  window.__rostStopp = stopp;
  window.__rostFinns = function (text) { return !!(text && ROST[text.trim()]); };

  window.__rost = function (text, nu) {
    if (!text) return false;
    var id = ROST[String(text).trim()];
    if (!id) return false;
    stopp(); /* en röst i taget – annars pratar två filer i munnen på varandra */
    try {
      var a = new Audio('ljud/' + id + '.mp3');
      a.preload = 'auto';
      a.addEventListener('ended', function () { if (inne === a) { inne = null; nasta(); } });
      a.addEventListener('error', function () { if (inne === a) { inne = null; nasta(); } });
      inne = a;
      senast = Date.now();
      var p = a.play();
      if (p && p.catch) p.catch(function () { /* tyst: ljud kräver ett tryck först */ });
      return true;
    } catch (e) {
      return false;
    }
  };

  function nasta() {
    var text = ko.shift();
    if (!text) return;
    var vantar = ko;
    window.__rost(text); /* __rost tömmer kön – resten ska vänta på den här raden */
    ko = vantar;
  }

  /* En rad som kommer av sig själv (inte av ett tryck) får inte klippa den som hörs: den ställs i kö. */
  window.__rostEfter = function (text) {
    if (!text || !ROST[String(text).trim()]) return false;
    if (inne && !inne.paused && !inne.ended) {
      if (ko.indexOf(text) < 0) ko.push(text); /* samma rad två gånger i kön säger inget nytt */
      return true;
    }
    return window.__rost(text);
  };

  /* En rad som bara gäller just nu (en varning) sägs inte alls om en annan rad hörs. */
  window.__rostOmTyst = function (text) {
    if (!text || !ROST[String(text).trim()]) return false;
    if (inne && !inne.paused && !inne.ended) return true;
    return window.__rost(text);
  };

  /* Ett tryck på sidan låser upp ljudet i iOS/Safari: spela en tyst fil en gång. */
  function ljudStart() {
    try {
      var a = new Audio('ljud/' + (window.__ROST_TYST || Object.keys(ROST)[0] && ROST[Object.keys(ROST)[0]] || '') + '.mp3');
      a.volume = 0;
      var p = a.play();
      if (p && p.catch) p.catch(function () {});
      setTimeout(function () { try { a.pause(); } catch (e) {} }, 60);
    } catch (e) {}
    window.removeEventListener('pointerdown', ljudStart);
  }
  window.addEventListener('pointerdown', ljudStart, { once: true });
})();