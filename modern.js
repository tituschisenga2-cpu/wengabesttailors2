/* Wenga shared features: menu, announcement bar, WhatsApp button, footer, scroll effects.
   Change phone numbers here and in contact.html only. */
(function () {
  var WA = [['0977 452 788', '260977452788'], ['0969 630 408', '260969630408'], ['0974 200 555', '260974200555'], ['0978 406 789', '260978406789']];
  var CALL = [['0966 003 777', '+260966003777'], ['0975 618 264', '+260975618264']];
  var EMAIL = 'tituschisenga2@gmail.com';
  var FB = 'https://www.facebook.com/profile.php?id=100067212668811';
  var PAGES = [['index', 'Home'], ['garment-design', 'Garment Design'], ['fashion-classes', 'Fashion Classes'], ['embroidery', 'Embroidery'], ['laundry', 'Laundry'], ['gallery', 'Gallery'], ['order', 'Order'], ['contact', 'Contact']];

  function norm(p) { p = (p || '').split('?')[0].split('#')[0].replace(/\/+$/, '').split('/').pop().replace(/\.html$/, ''); return p || 'index'; }
  var here = norm(location.pathname);

  // Menu button and active page
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('mainNav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.innerHTML = open ? '&times;' : '&#9776;';
    });
    Array.prototype.forEach.call(nav.querySelectorAll('a'), function (a) {
      if (norm(a.getAttribute('href')) === here) { a.classList.add('active'); }
      a.addEventListener('click', function () { nav.classList.remove('open'); });
    });
  }

  // Announcement bar
  var header = document.querySelector('header');
  if (header && !document.querySelector('.announce')) {
    var bar = document.createElement('div');
    bar.className = 'announce';
    bar.innerHTML = 'Now taking orders. Message us on WhatsApp or <a href="order.html">use the order form</a>.';
    header.parentNode.insertBefore(bar, header);
  }

  // Footer
  var foot = document.querySelector('footer');
  if (foot) {
    var links = PAGES.map(function (p) { return '<a href="' + p[0] + '.html">' + p[1] + '</a>'; }).join('');
    var wa = WA.map(function (n) { return '<a href="https://wa.me/' + n[1] + '">WhatsApp: ' + n[0] + '</a>'; }).join('');
    var call = CALL.map(function (n) { return '<a href="tel:' + n[1] + '">Call: ' + n[0] + '</a>'; }).join('');
    foot.className = 'site-footer';
    foot.innerHTML =
      '<div class="foot-grid">' +
      '<div><h4>Wenga Best Tailors &amp; Tuition Center</h4><p>Garment design, fashion classes, embroidery and laundry, all in one place.</p><p class="slogan">Leave legacy to the Tailors</p></div>' +
      '<div><h4>Pages</h4>' + links + '</div>' +
      '<div><h4>Contact us</h4>' + wa + call + '<a href="mailto:' + EMAIL + '">Email: ' + EMAIL + '</a><a href="' + FB + '">Facebook</a></div>' +
      '</div><div class="foot-bottom">&copy; 2026 Wenga Best Tailors &amp; Tuition Center - Embroidery Design &amp; Laundry</div>';
  }

  // Floating WhatsApp button
  if (!document.querySelector('.wa-float')) {
    var f = document.createElement('a');
    f.className = 'wa-float';
    f.href = 'https://wa.me/' + WA[0][1] + '?text=' + encodeURIComponent('Hello Wenga Best Tailors, I would like to ask about your services.');
    f.setAttribute('aria-label', 'Chat on WhatsApp');
    f.innerHTML = '<svg viewBox="0 0 32 32"><path d="M16.04 3C9.4 3 4 8.4 4 15.04c0 2.36.68 4.56 1.86 6.42L4 29l7.72-1.82a12 12 0 0 0 4.32.82C22.68 28 28 22.6 28 15.96 28 9.32 22.68 3 16.04 3zm0 22a9.9 9.9 0 0 1-5.04-1.38l-.36-.22-4.58 1.08 1.14-4.46-.24-.38A9.9 9.9 0 0 1 6 15.04C6 9.5 10.5 5 16.04 5S26 9.5 26 15.96 21.58 25 16.04 25zm5.46-7.4c-.3-.14-1.76-.86-2.04-.96-.28-.1-.48-.14-.68.14-.2.3-.78.96-.96 1.16-.18.2-.34.22-.64.08-.3-.14-1.26-.46-2.4-1.48-.88-.8-1.48-1.76-1.66-2.06-.18-.3-.02-.46.14-.6.14-.14.3-.34.44-.52.14-.18.2-.3.3-.5.1-.2.04-.38-.02-.52-.08-.14-.68-1.64-.92-2.24-.24-.58-.5-.5-.68-.5h-.58c-.2 0-.52.08-.8.38-.28.3-1.04 1.02-1.04 2.5s1.06 2.9 1.22 3.1c.14.2 2.1 3.2 5.08 4.48.7.3 1.26.48 1.7.62.72.22 1.36.2 1.88.12.58-.08 1.76-.72 2-1.42.24-.7.24-1.3.18-1.42-.08-.12-.28-.2-.58-.34z"/></svg>';
    document.body.appendChild(f);
  }

  // Scroll reveal
  var secs = document.querySelectorAll('section');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.08 });
    Array.prototype.forEach.call(secs, function (s) { s.classList.add('reveal'); io.observe(s); });
  }
})();
