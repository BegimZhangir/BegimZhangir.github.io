// Opens a footnote beside its number on hover, tap or Enter. Without this
// script the numbers link to the notes at the end of the page.
(function (root) {
  var note, link, pinned, timer;
  function close() {
    clearTimeout(timer);
    if (!note) return;
    note.remove();
    link.removeAttribute('aria-expanded');
    note = link = null;
    pinned = false;
  }
  function open(a) {
    clearTimeout(timer);
    if (a === link) return;
    close();
    var source = root.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)));
    if (!source) return;
    note = document.createElement('aside');
    link = a;
    note.className = 'note';
    source.childNodes.forEach(function (n) { note.appendChild(n.cloneNode(true)); });
    note.querySelectorAll('.reversefootnote').forEach(function (n) { n.remove(); });
    a.closest('.post-body > *').after(note);
    a.setAttribute('aria-expanded', 'true');
    var at = a.getBoundingClientRect(), box = a.closest('article').getBoundingClientRect();
    var above = at.bottom + note.offsetHeight + 16 > innerHeight && at.top - note.offsetHeight > 16;
    note.style.top = (above ? at.top - note.offsetHeight - 8 : at.bottom + 8) - box.top + 'px';
    note.style.left = Math.max(0, Math.min(at.left - box.left - 24, box.width - note.offsetWidth)) + 'px';
  }
  function number(e) { return e.target.closest && e.target.closest('a.footnote'); }
  root.addEventListener('click', function (e) {
    var a = number(e);
    if (a) {
      e.preventDefault();
      if (a === link && pinned) close(); else { open(a); pinned = true; }
    } else if (note && !note.contains(e.target)) close();
  });
  root.addEventListener('pointerover', function (e) {
    if (e.pointerType !== 'mouse') return;
    var a = number(e);
    clearTimeout(timer);
    if (a) { if (!pinned || a !== link) timer = setTimeout(open, 60, a); }
    else if (note && !pinned && !note.contains(e.target)) timer = setTimeout(close, 250);
  });
  root.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && note) { var a = link; close(); a.focus(); }
  });
  addEventListener('resize', close);
})(document);
