(function () {
  var en = (document.documentElement.lang || '').indexOf('en') === 0;
  var t = en ? ['How it works', 'FAQ', 'Get a quote'] : ['Cómo funciona', 'Preguntas', 'Cotiza tu estudio'];
  if (en) [].forEach.call(document.querySelectorAll('a[href^="/post/"]'), function (a) {
    a.setAttribute('href', '/en' + a.getAttribute('href'));
  });
  var marca = document.querySelector('.navbar-logo-left .navbar-brand');
  if (marca) {
    marca.setAttribute('href', location.pathname);
    marca.setAttribute('aria-label', document.title);
  }
  [].forEach.call(document.querySelectorAll('[data-actuaria-cotizar]'), function (el) {
    el.setAttribute('data-servicio', 'estudio');
  });
  var menu = document.querySelector('.navbar-logo-left .nav-menu-two');
  if (!menu) return;
  var primero = menu.firstElementChild;
  [['#como-funciona', t[0]], ['#preguntas', t[1]]].forEach(function (e) {
    var li = document.createElement('li');
    li.className = 'list-item lp_nav_item';
    var a = document.createElement('a');
    a.href = e[0];
    a.className = 'link_navbar-blog';
    a.textContent = e[1];
    li.appendChild(a);
    menu.insertBefore(li, primero);
  });
  var frente = menu.querySelector('.secondary-button-neo');
  var dorso = menu.querySelector('.secondary-button-neo-back');
  if (frente) {
    frente.setAttribute('href', '#form');
    if (frente.firstChild && frente.firstChild.nodeType === 3) frente.firstChild.nodeValue = t[2] + ' ';
    var glifo = frente.querySelector('.text-span-4');
    if (glifo) glifo.textContent = '';
  }
  if (dorso) {
    dorso.setAttribute('href', '#form');
    dorso.textContent = t[2];
  }
})();
