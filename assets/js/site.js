// Small enhancements: theme toggle, abstract/BibTeX toggles, copy BibTeX,
// publication filter. The site works without this file.
(function () {
  var root = document.documentElement;

  // Theme toggle (the initial theme is set inline in <head>)
  var toggle = document.querySelector('.theme-toggle');
  if (toggle) {
    var label = function () {
      var dark = root.getAttribute('data-theme') === 'dark';
      toggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
      toggle.setAttribute('title', dark ? 'Switch to light theme' : 'Switch to dark theme');
    };
    label();
    toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      label();
    });
  }

  // Abstract / BibTeX panels: one open at a time per publication
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-toggle]');
    if (btn) {
      var panel = document.getElementById(btn.getAttribute('data-toggle'));
      if (!panel) return;
      var opening = panel.hidden;
      var pub = btn.closest('.pub');
      if (pub) {
        pub.querySelectorAll('[data-toggle]').forEach(function (other) {
          var p = document.getElementById(other.getAttribute('data-toggle'));
          if (p) p.hidden = true;
          other.setAttribute('aria-expanded', 'false');
        });
      }
      panel.hidden = !opening;
      btn.setAttribute('aria-expanded', opening ? 'true' : 'false');
      return;
    }

    var copy = e.target.closest('[data-copy]');
    if (copy) {
      var code = document.getElementById(copy.getAttribute('data-copy'));
      if (!code || !navigator.clipboard) return;
      navigator.clipboard.writeText(code.textContent).then(function () {
        copy.textContent = 'Copied';
        setTimeout(function () { copy.textContent = 'Copy'; }, 1500);
      });
    }
  });

  // Publication filter
  var filter = document.getElementById('pub-filter');
  if (filter) {
    var items = Array.prototype.slice.call(document.querySelectorAll('.pub-list .bibliography > li'));
    var headings = Array.prototype.slice.call(document.querySelectorAll('.pub-list h2.bibliography'));
    var empty = document.querySelector('.pub-empty');
    var text = items.map(function (li) {
      var body = li.querySelector('.pub-body');
      var clone = body ? body.cloneNode(true) : li.cloneNode(true);
      clone.querySelectorAll('.pub-extra, .pub-links').forEach(function (n) { n.remove(); });
      return clone.textContent.toLowerCase();
    });
    filter.addEventListener('input', function () {
      var terms = filter.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
      var shown = 0;
      items.forEach(function (li, i) {
        var match = terms.every(function (t) { return text[i].indexOf(t) !== -1; });
        li.hidden = !match;
        if (match) shown++;
      });
      // hide a year heading when none of its papers match
      headings.forEach(function (h) {
        var list = h.nextElementSibling;
        var any = list && list.querySelector('li:not([hidden])');
        h.hidden = !any;
        if (list) list.hidden = !any;
      });
      if (empty) empty.hidden = shown !== 0;
    });
  }
})();
