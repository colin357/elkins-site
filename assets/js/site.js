(function () {
  var doc = document.documentElement;
  doc.classList.remove('no-js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  function setMenu(open) {
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('is-open', open);
  }
  menuBtn.addEventListener('click', function () { setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  /* ---------- Reveal on scroll ---------- */
  var rv = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    rv.forEach(function (el) { io.observe(el); });
  } else {
    rv.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Mission text fills in word by word ---------- */
  var fill = document.querySelector('[data-fill]');
  var words = [];
  if (fill) {
    (function split(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (t) {
            if (!t) return;
            if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(t)); return; }
            var s = document.createElement('span'); s.className = 'w'; s.textContent = t; frag.appendChild(s); words.push(s);
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1 && !n.classList.contains('mini-pill')) {
          split(n);
        }
      });
    })(fill);
    if (reduce) words.forEach(function (w) { w.classList.add('on'); });
  }
  function updateFill() {
    if (!fill || reduce) return;
    var r = fill.getBoundingClientRect(), vh = window.innerHeight;
    var p = (vh * 0.85 - r.top) / (r.height + vh * 0.35);
    p = Math.max(0, Math.min(1, p));
    var n = Math.round(p * words.length);
    for (var i = 0; i < words.length; i++) words[i].classList.toggle('on', i < n);
  }

  /* ---------- Horizontal steps ---------- */
  var wrap = document.querySelector('.steps-track-wrap');
  var row = document.querySelector('.steps-row');
  var meterBar = document.querySelector('.steps-meter .bar i');
  var meterCur = document.querySelector('.steps-meter .cur');
  var ghost = document.querySelector('.ghost-num');
  var line = document.querySelector('.steps-line i');
  var steps = document.querySelectorAll('.step');
  var hz = window.matchMedia('(min-width: 901px) and (min-height: 621px)');
  function updateSteps() {
    if (!wrap || !hz.matches) { if (row) row.style.transform = ''; return; }
    var r = wrap.getBoundingClientRect();
    var total = wrap.offsetHeight - window.innerHeight;
    var p = Math.max(0, Math.min(1, -r.top / total));
    var max = row.scrollWidth - window.innerWidth + parseFloat(getComputedStyle(row.parentNode).paddingLeft) * 2;
    row.style.transform = 'translate3d(' + (-p * Math.max(0, max)) + 'px,0,0)';
    var idx = Math.min(steps.length, Math.max(1, Math.ceil(p * steps.length + 0.0001)));
    var label = (idx < 10 ? '0' : '') + idx;
    if (meterCur) meterCur.textContent = label;
    if (ghost) ghost.textContent = label;
    if (meterBar) meterBar.style.width = (idx / steps.length * 100) + '%';
    if (line) line.style.width = (p * 100) + '%';
  }

  /* ---------- Scroll loop ---------- */
  var callbar = document.querySelector('.callbar');
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      updateFill(); updateSteps();
      if (callbar) callbar.classList.toggle('is-visible', window.scrollY > 700);
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------- Guides dialog ---------- */
  var dlg = document.getElementById('guide-dialog');
  if (dlg && typeof dlg.showModal === 'function') {
    document.querySelectorAll('[data-guide]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var tpl = document.getElementById(btn.getAttribute('data-guide'));
        var content = tpl.content.cloneNode(true);
        var h = content.querySelector('h3');
        document.getElementById('guide-title').textContent = h.textContent;
        h.remove();
        var body = document.getElementById('guide-body'); body.innerHTML = ''; body.appendChild(content);
        document.getElementById('guide-tag').textContent = tpl.getAttribute('data-tag');
        document.getElementById('guide-img').src = tpl.getAttribute('data-img');
        dlg.showModal();
      });
    });
    dlg.querySelector('.close').addEventListener('click', function () { dlg.close(); });
    dlg.querySelector('[data-close]').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  } else {
    // No <dialog> support: show the answers inline under the guides.
    document.querySelectorAll('[data-guide]').forEach(function (btn) {
      btn.addEventListener('click', function () { location.hash = '#contact'; });
    });
  }

  /* ---------- Payment calculator ---------- */
  var cPrice = document.getElementById('c-price');
  var cDown = document.getElementById('c-down');
  var cRate = document.getElementById('c-rate');
  var cLoan = document.getElementById('c-loan');
  var cOut = document.getElementById('c-out');
  var term = 30;
  var money = function (n) { return '$' + Math.round(n).toLocaleString('en-US'); };
  function calc() {
    var price = Math.max(0, +cPrice.value || 0);
    var down = Math.min(100, Math.max(0, +cDown.value || 0));
    var rate = Math.max(0, +cRate.value || 0) / 100 / 12;
    var loan = price * (1 - down / 100);
    var n = term * 12;
    var pmt = rate ? loan * rate / (1 - Math.pow(1 + rate, -n)) : loan / n;
    cLoan.value = money(loan);
    cOut.innerHTML = money(pmt) + '<span> /month</span>';
    document.querySelectorAll('.opt').forEach(function (o) { o.setAttribute('aria-pressed', String(+o.dataset.price === price)); });
  }
  if (cPrice) {
    [cPrice, cDown, cRate].forEach(function (el) { el.addEventListener('input', calc); });
    document.querySelectorAll('.opt').forEach(function (o) {
      o.addEventListener('click', function () { cPrice.value = o.dataset.price; calc(); });
    });
    document.querySelectorAll('.seg button').forEach(function (b) {
      b.addEventListener('click', function () {
        term = +b.dataset.term;
        document.querySelectorAll('.seg button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        calc();
      });
    });
    calc();
  }

  /* ---------- Footer year ---------- */
  var yr = document.querySelector('[data-year]');
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- Contact form ----------
     Until a form service is connected, this opens a pre-filled email.
     Set FORM_ENDPOINT to a form service or CRM webhook URL to POST leads directly. */
  var FORM_ENDPOINT = '';
  var TO = 'justin.elkins@fairwaymc.com';
  var form = document.getElementById('contact-form');
  var status = form.querySelector('.form-status');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = new FormData(form);
    var name = String(d.get('name') || '').trim();
    var phone = String(d.get('phone') || '').trim();
    if (!name || !phone) {
      status.textContent = 'Please add your name and a phone number so we can reach you.';
      (name ? form.phone : form.name).focus();
      return;
    }
    var first = name.split(' ')[0];
    if (FORM_ENDPOINT) {
      status.textContent = 'Sending…';
      fetch(FORM_ENDPOINT, { method: 'POST', body: d, headers: { Accept: 'application/json' } })
        .then(function (r) { if (!r.ok) throw new Error(); form.reset(); status.textContent = 'Thank you, ' + first + '! Someone from our team will be in touch soon.'; })
        .catch(function () { status.textContent = 'Something went wrong. Please call the branch at 706-320-4512.'; });
      return;
    }
    var body = [
      'Name: ' + name,
      'Phone: ' + phone,
      'Email: ' + (d.get('email') || ''),
      'Interested in: ' + (d.get('topic') || ''),
      'Preferred loan officer: ' + (d.get('officer') || 'Whoever is available'),
      '',
      String(d.get('message') || '')
    ].join('\n');
    window.location.href = 'mailto:' + TO + '?subject=' + encodeURIComponent('Website inquiry from ' + name) + '&body=' + encodeURIComponent(body);
    status.textContent = 'Thank you, ' + first + '! Your email app should open with your note ready to send.';
  });
})();
