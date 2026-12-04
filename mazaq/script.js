/* Mazaq — Links: "first taste" logo animation (replay on tap) + share */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var logo = document.getElementById('logo');

  function stagger() {
    // Arabic strokes right → left, then the magenta marks, then the Latin letters left → right
    Array.prototype.forEach.call(logo.querySelectorAll('.ar'), function (p, i) { p.style.setProperty('--d', (0.15 + i * 0.32).toFixed(2) + 's'); });
    Array.prototype.forEach.call(logo.querySelectorAll('.mk'), function (p, i) { p.style.setProperty('--d', (1.05 + i * 0.1).toFixed(2) + 's'); });
    Array.prototype.forEach.call(logo.querySelectorAll('.lt'), function (p, i) { p.style.setProperty('--d', (1.35 + i * 0.08).toFixed(2) + 's'); });
  }
  function play() {
    if (reduce || !logo) return;
    logo.classList.remove('play');
    void logo.getBoundingClientRect();
    stagger();
    logo.classList.add('play');
  }
  if (logo) {
    play();
    logo.addEventListener('click', play);
    logo.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(); }
    });
  }

  var btn = document.getElementById('share');
  var toast = document.getElementById('toast');
  function note(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(note.t);
    note.t = setTimeout(function () { toast.classList.remove('show'); }, 2200);
  }
  if (btn) btn.addEventListener('click', function () {
    var data = { title: 'Mazaq Resto Café | مذاق', url: location.href.split('?')[0] };
    if (navigator.share) navigator.share(data).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(data.url).then(function () { note('Link copied'); }, function () { note(data.url); });
    else note(data.url);
  });
})();
