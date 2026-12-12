// Row 2152 / decision 560: on the not-found page, recognise a person's invitation link — /l/i/<CODE> — and show the
// invitation instead. No code is shown. The line and the one store button follow the phone (iPhone / Android); on a
// computer both buttons and no line. The code goes only to the name door, which answers a first name or «Someone».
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
  // Row 2181 (decision 560): the Play button carries the code as Play's install referrer, so on Android the app opens
  // with the invitation filled in after install. Only the code travels, nothing about the visitor.
  var play = inv.querySelector('[data-store-android] a');
  if (play && /^https:\/\/play\.google\.com\//.test(play.href)) {
    play.href += (play.href.indexOf('?') < 0 ? '?' : '&') + 'referrer=' + encodeURIComponent('jv_i=' + m[1].toUpperCase());
  }
  // The inviter's first name (decision 560), from the same rate-limited door /invited uses; «Someone» stays for an
  // unknown code, a refusal or no answer — the page never shows an error for a name.
  var who = inv.querySelector('[data-inviter]');
  if (who && window.jvDoor) {
    window.jvDoor('invite_name', { code: m[1].toUpperCase() }).then(function (res) {
      var n = res && res.status === 200 && res.body && res.body.ok && typeof res.body.name === 'string' ? res.body.name.trim() : '';
      if (n) who.textContent = n;
    });
  }
})();
