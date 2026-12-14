/* Enjoy Padel: contor propriu pentru reclame (fără cookie-uri de la terți).
   Ține minte de pe ce reclamă a venit omul (utm_source / utm_campaign / utm_content sau fbclid)
   și trimite la server: vizita, click pe WhatsApp, apel, formular trimis. */
(function () {
  var W = 'https://netopia-pay.edivacariu.workers.dev/t';
  var now = Date.now(), p = new URLSearchParams(location.search);
  function get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var src = get('ep_src');
  if (p.get('utm_source') || p.get('fbclid')) {
    src = { src: (p.get('utm_source') || 'facebook').toLowerCase(), camp: p.get('utm_campaign') || '(fără nume)', ad: p.get('utm_content') || '', t: now };
    set('ep_src', src);
  } else if (src && now - src.t > 30 * 864e5) { src = null; try { localStorage.removeItem('ep_src'); } catch (e) {} }
  var vid = get('ep_vid');
  if (!vid) { vid = Math.random().toString(36).slice(2) + now.toString(36); set('ep_vid', vid); }
  var page = location.pathname.replace(/\.html$/, '').replace(/\/index$/, '/') || '/';
  function send(ev) {
    var b = JSON.stringify({ ev: ev, page: page, src: src ? src.src : 'direct', camp: src ? src.camp : '', ad: src ? src.ad : '', sid: vid });
    try { if (navigator.sendBeacon && navigator.sendBeacon(W, new Blob([b], { type: 'text/plain' }))) return; } catch (e) {}
    try { fetch(W, { method: 'POST', body: b, keepalive: true, mode: 'no-cors' }); } catch (e) {}
  }
  window.epTrack = send;
  send('view');
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a'); if (!a) return;
    var h = a.getAttribute('href') || '';
    if (h.indexOf('wa.me/') > -1) send('wa');
    else if (h.indexOf('tel:') === 0) send('tel');
  }, true);
})();
