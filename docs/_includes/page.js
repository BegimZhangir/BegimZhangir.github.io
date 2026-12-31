// Footnote tooltips, the contents menu, and the header that slides away while
// scrolling down on small screens. Pages read fine without it.
function setUpPage(root, scroller) {
  var frame = scroller === window ? document.documentElement : scroller;
  var last = 0;
  function one(s) { return root.querySelector(s); }
  function all(s) { return Array.prototype.slice.call(root.querySelectorAll(s)); }
  function small() { return frame.clientWidth < 992; }

  function addTooltips() {
    all('a.footnote').forEach(function (a) {
      var note = root.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)));
      if (!note) return;
      var tip = document.createElement('span');
      tip.className = 'tooltip';
      tip.dataset.number = a.textContent;
      tip.setAttribute('aria-hidden', 'true');
      Array.prototype.forEach.call(note.children, function (p) {
        var part = document.createElement('span');
        part.innerHTML = p.innerHTML;
        part.querySelectorAll('.reversefootnote').forEach(function (x) { x.remove(); });
        part.querySelectorAll('a').forEach(function (x) { x.tabIndex = -1; });
        tip.appendChild(part);
      });
      a.after(tip);
    });
  }

  function setOpen(open) {
    var nav = one('.contents'), button = one('.contents-button');
    if (!nav) return;
    nav.dataset.open = open;
    button.setAttribute('aria-expanded', open);
    document.documentElement.style.overflow = open && small() && scroller === window ? 'hidden' : '';
  }

  function onScroll() {
    var y = scroller === window ? window.scrollY : scroller.scrollTop, header = one('.site-header');
    if (header) header.toggleAttribute('data-hidden', small() && y > 120 && y > last);
    last = y;
    var top = scroller === window ? 0 : scroller.getBoundingClientRect().top, current = null;
    all('.post-body h2[id]').forEach(function (h) { if (h.getBoundingClientRect().top - top < 140) current = h.id; });
    all('.contents a').forEach(function (a) {
      if (a.getAttribute('href') === '#' + current) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }

  root.addEventListener('click', function (e) {
    var button = e.target.closest('.contents-button');
    if (button) setOpen(button.getAttribute('aria-expanded') === 'false');
    else if (e.target.closest('.contents a') && small()) setOpen(false);
  });
  root.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    all('a.footnote').forEach(function (a) { if (a.matches(':hover, :focus')) a.dataset.dismissed = ''; });
    if (small()) setOpen(false);
  });
  ['pointerout', 'focusout'].forEach(function (type) {
    root.addEventListener(type, function (e) {
      var a = e.target.closest && e.target.closest('a.footnote');
      if (a) delete a.dataset.dismissed;
    });
  });
  scroller.addEventListener('scroll', onScroll, { passive: true });
  // Beside the text on wide screens the contents start open; on small ones, closed.
  var wasSmall = null;
  new ResizeObserver(function () {
    if (small() !== wasSmall) { wasSmall = small(); setOpen(!wasSmall); }
  }).observe(frame);
  return { refresh: function () { addTooltips(); onScroll(); } };
}
