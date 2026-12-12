// Row 2152 / decision 560: on the not-found page, recognise a person's invitation link — /l/i/<CODE> — and show the
// invitation instead. No code is shown. The line and the one store button follow the phone (iPhone / Android); on a
// computer both buttons and no line. The code stays in the address only; nothing is sent anywhere yet.
(function () {
  var m = /^\/l\/i\/([ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6})\/?$/i.exec(location.pathname);
  if (!m) return;
  var nf = document.querySelector('[data-not-found]'), inv = document.querySelector('[data-invite-link]');
  if (!inv) return;
  if (nf) nf.hidden = true;
  inv.hidden = false;
  document.title = 'Invited to Jeevanto';
  var ua = navigator.userAgent || '';
  var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var android = !ios && /Android/.test(ua);
  function show(sel, on) { var el = inv.querySelector(sel); if (el) el.hidden = !on; }
  show('[data-line-ios]', ios);
  show('[data-line-android]', android);
  show('[data-store-ios]', ios || !android);
  show('[data-store-android]', android || !ios);
  inv.setAttribute('data-phone', ios ? 'ios' : android ? 'android' : 'computer');
})();
