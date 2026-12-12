// Rows 2152 / 2195, decisions 560 + 561: on the not-found page, recognise a person's invitation link — /l/i/<CODE> —
// or a founder's code link — /l/c/<CODE> — and show that page instead. No code is shown. The line and the one store
// button follow the phone (iPhone / Android); on a computer both buttons and no line. Play's button carries the code as
// the install referrer (row 2181: jv_i= or jv_c=), so on Android the app opens with it filled in. An invitation's code
// also goes to the name door, which answers a first name or «Someone»; a founder's code goes nowhere else.
(function () {
  var path = location.pathname, kind, code, m;
  if ((m = /^\/l\/i\/([ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6})\/?$/i.exec(path))) { kind = 'i'; code = m[1].toUpperCase(); }
  else if ((m = /^\/l\/c\/([A-Za-z0-9]{6,12})\/?$/.exec(path))) {
    code = m[1].toUpperCase();
    // a founder's code: the random six of the alphabet, or a chosen word of 7–12 letters and digits (row 2189)
    if (!/^(?:[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6}|[A-Z0-9]{7,12})$/.test(code)) return;
    kind = 'c';
  } else return;
  var nf = document.querySelector('[data-not-found]');
  var page = document.querySelector(kind === 'i' ? '[data-invite-link]' : '[data-code-link]');
  if (!page) return;
  if (nf) nf.hidden = true;
  page.hidden = false;
  document.title = kind === 'i' ? 'Invited to Jeevanto' : 'A code for Jeevanto';
  var ua = navigator.userAgent || '';
  var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var android = !ios && /Android/.test(ua);
  function show(sel, on) { var el = page.querySelector(sel); if (el) el.hidden = !on; }
  show('[data-line-ios]', ios);
  show('[data-line-android]', android);
  show('[data-store-ios]', ios || !android);
  show('[data-store-android]', android || !ios);
  page.setAttribute('data-phone', ios ? 'ios' : android ? 'android' : 'computer');
  // Only the code travels, nothing about the visitor.
  var play = page.querySelector('[data-store-android] a');
  if (play && /^https:\/\/play\.google\.com\//.test(play.href)) {
    play.href += (play.href.indexOf('?') < 0 ? '?' : '&') + 'referrer=' + encodeURIComponent('jv_' + kind + '=' + code);
  }
  if (kind !== 'i') return;
  // The inviter's first name (decision 560), from the same rate-limited door /invited uses; «Someone» stays for an
  // unknown code, a refusal or no answer — the page never shows an error for a name.
  var who = page.querySelector('[data-inviter]');
  if (who && window.jvDoor) {
    window.jvDoor('invite_name', { code: code }).then(function (res) {
      var n = res && res.status === 200 && res.body && res.body.ok && typeof res.body.name === 'string' ? res.body.name.trim() : '';
      if (n) who.textContent = n;
    });
  }
})();
