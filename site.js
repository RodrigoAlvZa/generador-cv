/* =========================================================
   Funciones comunes a todas las páginas:
   analítica sin cookies, enlaces de donación, datos legales y recursos.
   Se configura en config.js
   ========================================================= */
(function () {
  'use strict';

  const cfg = window.CV_CONFIG || {};
  const get = (path) => path.split('.').reduce((o, k) => (o && o[k] != null ? o[k] : ''), cfg);
  const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  /* ---------- Analítica: Umami (sin cookies, datos anónimos) ---------- */
  if (cfg.umamiWebsiteId) {
    const s = document.createElement('script');
    s.defer = true;
    s.src = 'https://cloud.umami.is/script.js';
    s.setAttribute('data-website-id', cfg.umamiWebsiteId);
    if (cfg.umamiDomains) s.setAttribute('data-domains', cfg.umamiDomains);
    s.setAttribute('data-do-not-track', 'true');
    document.head.appendChild(s);
  }

  /**
   * Registra un evento anónimo (p. ej. "Descargar PDF").
   * Nunca se envía el contenido del CV: solo el nombre del evento y datos genéricos.
   */
  window.cvTrack = function (name, data) {
    try {
      if (window.umami && typeof window.umami.track === 'function') {
        window.umami.track(name, data);
      }
    } catch (e) { /* la analítica nunca debe romper la web */ }
  };

  function init() {
    // Enlaces con data-track="Nombre del evento"
    document.addEventListener('click', (e) => {
      const el = e.target.closest('[data-track]');
      if (el) window.cvTrack(el.getAttribute('data-track'));
    });

    // Donaciones: los elementos [data-donate] solo aparecen si hay URL configurada
    document.querySelectorAll('[data-donate]').forEach((el) => {
      if (!cfg.donationUrl) { el.hidden = true; return; }
      const a = el.matches('a') ? el : el.querySelector('a');
      if (a) {
        a.href = cfg.donationUrl;
        a.target = '_blank';
        a.rel = 'noopener';
        if (!a.textContent.trim()) a.textContent = cfg.donationLabel || 'Apoyar el proyecto';
      }
      el.hidden = false;
    });

    // Datos del titular para páginas legales: <span data-cfg="titular.nombre">
    document.querySelectorAll('[data-cfg]').forEach((el) => {
      const v = get(el.getAttribute('data-cfg'));
      if (v) {
        if (el.matches('a[data-mailto]')) el.href = 'mailto:' + v;
        el.textContent = v;
      }
      const row = el.closest('[data-cfg-row]');
      if (row) row.hidden = !v;
    });

    // Año actual en el pie
    document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

    // Página de recursos
    const list = document.getElementById('recursos-list');
    if (list) {
      const items = Array.isArray(cfg.recursos) ? cfg.recursos.filter((r) => r && r.titulo && r.url) : [];
      if (!items.length) {
        list.innerHTML = '<p class="muted">Muy pronto añadiremos aquí cursos, libros y herramientas recomendadas para tu búsqueda de empleo.</p>';
      } else {
        const groups = {};
        items.forEach((r) => { (groups[r.categoria || 'Otros'] = groups[r.categoria || 'Otros'] || []).push(r); });
        list.innerHTML = Object.keys(groups).map((cat) =>
          '<h2>' + esc(cat) + '</h2><div class="cards">' + groups[cat].map((r) =>
            '<a class="res-card" href="' + esc(r.url) + '" target="_blank" rel="' + (r.afiliado ? 'sponsored ' : '') + 'noopener" data-track="Recurso: ' + esc(r.titulo) + '">' +
            '<strong>' + esc(r.titulo) + '</strong>' +
            (r.descripcion ? '<span>' + esc(r.descripcion) + '</span>' : '') +
            (r.afiliado ? '<em>Enlace de afiliado</em>' : '') +
            '</a>').join('') + '</div>').join('');
        const note = document.getElementById('afiliados-aviso');
        if (note && items.some((r) => r.afiliado)) note.hidden = false;
      }
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
