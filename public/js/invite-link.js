// Row 2152 (decision 543 R1): on the not-found page, recognise a person's invitation link — /l/i/<CODE> — and show the
// invitation instead. The code stays in the address; nothing is sent anywhere, and no name is looked up yet (the
// invite_name door knows kin invite codes only; a personal code's name is a later door).
(function () {
  var m = /^\/l\/i\/([ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6})\/?$/i.exec(location.pathname);
  if (!m) return;
  var nf = document.querySelector('[data-not-found]'), inv = document.querySelector('[data-invite-link]');
  if (!inv) return;
  if (nf) nf.hidden = true;
  inv.hidden = false;
  document.title = 'Invited to Jeevanto';
  var btn = inv.querySelector('[data-copy-link]'), done = inv.querySelector('[data-copied]');
  if (btn) btn.addEventListener('click', function () {
    var url = 'https://jeevanto.com/l/i/' + m[1].toUpperCase();
    (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(function () {
      if (done) done.hidden = false;
    }, function () { window.prompt('Copy the link', url); });
  });
})();
