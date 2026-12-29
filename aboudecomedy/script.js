/* Aboude Comedy — Links: logo wobble on tap, share */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var logo = document.getElementById('logo');

  function wobble() {
    if (reduce || !logo) return;
    logo.classList.remove('wobble');
    void logo.offsetWidth;                       // restart the animation
    logo.classList.add('wobble');
  }
  if (logo) {
    logo.addEventListener('click', wobble);
    logo.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); wobble(); }
    });
  }

  /* Share */
  var btn = document.getElementById('share');
  var toast = document.getElementById('toast');
  function note(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(note.t);
    note.t = setTimeout(function () { toast.classList.remove('show'); }, 2200);
  }
  if (btn) btn.addEventListener('click', function () {
    var data = { title: 'Aboude Comedy', url: location.href.split('?')[0] };
    if (navigator.share) navigator.share(data).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(data.url).then(function () { note('Link copied ✨'); }, function () { note(data.url); });
    else note(data.url);
  });
})();
