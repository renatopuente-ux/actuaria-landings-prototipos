/* Optimización de la landing del estudio actuarial (30-dic-2026). Ver optimizacion.css. */
(function () {
  var en = (document.documentElement.lang || '').indexOf('en') === 0;
  var bar = document.querySelector('.mobile_bar .bar');
  if (bar && !bar.classList.contains('lp-bar')) {
    var wa = bar.querySelector('.bar_link_wa');
    var href = wa ? wa.getAttribute('href') : 'https://api.whatsapp.com/send/?phone=593979133351';
    var a = document.createElement('a');
    a.className = 'lp-bar-wa';
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener';
    a.setAttribute('aria-label', 'WhatsApp');
    a.textContent = '\uf232';
    var b = document.createElement('a');
    b.className = 'lp-bar-cta';
    b.href = '#form';
    b.textContent = en ? 'Get a quote' : 'Cotizar';
    bar.classList.add('lp-bar');
    bar.textContent = '';
    bar.appendChild(a);
    bar.appendChild(b);
  }
  document.addEventListener('click', function (e) {
    var c = e.target.closest('.beneficio_card, .process_grid .card_wrapper.is-step, .bridge_grid .card_wrapper.is-bridge');
    if (!c || e.target.closest('a, button')) return;
    var f = document.getElementById('form');
    if (f) f.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
})();
