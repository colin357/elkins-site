(function () {
  document.documentElement.classList.remove('no-js');

  var header = document.querySelector('.header');
  var callbar = document.querySelector('.callbar');
  var onScroll = function () {
    var y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 8);
    if (callbar) callbar.classList.toggle('is-visible', y > 600);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('nav');
  var setMenu = function (open) {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  };
  toggle.addEventListener('click', function () {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  // Reveal on scroll
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('is-in'); });
  }

  // Footer year
  var yr = document.querySelector('[data-year]');
  if (yr) yr.textContent = new Date().getFullYear();

  // Contact form: opens a pre-filled email to Justin.
  // To collect leads without the visitor's mail app, point FORM_ENDPOINT at a
  // form service (Formspree, Netlify Forms, a CRM webhook) and it will POST there instead.
  var FORM_ENDPOINT = '';
  var TO = 'justin.elkins@fairwaymc.com';
  var form = document.getElementById('contact-form');
  var status = form.querySelector('.form-status');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = new FormData(form);
    var name = (d.get('name') || '').trim();
    var phone = (d.get('phone') || '').trim();
    if (!name || !phone) {
      status.textContent = 'Please add your name and a phone number so we can reach you.';
      (name ? form.phone : form.name).focus();
      return;
    }

    if (FORM_ENDPOINT) {
      status.textContent = 'Sending…';
      fetch(FORM_ENDPOINT, { method: 'POST', body: d, headers: { Accept: 'application/json' } })
        .then(function (r) {
          if (!r.ok) throw new Error();
          form.reset();
          status.textContent = 'Thank you, ' + name.split(' ')[0] + '! One of us will be in touch soon.';
        })
        .catch(function () {
          status.textContent = 'Something went wrong. Please call or text us at 303-990-7439.';
        });
      return;
    }

    var body = [
      'Name: ' + name,
      'Phone: ' + phone,
      'Email: ' + (d.get('email') || ''),
      'Interested in: ' + (d.get('topic') || ''),
      '',
      (d.get('message') || '')
    ].join('\n');
    window.location.href = 'mailto:' + TO +
      '?subject=' + encodeURIComponent('Website inquiry from ' + name) +
      '&body=' + encodeURIComponent(body);
    status.textContent = 'Thank you, ' + name.split(' ')[0] + '! Your email app should open with your note ready to send.';
  });
})();
