/* =========================================================
   Generador de CV compatible con ATS · JavaScript puro
   Todo ocurre en el navegador: sin backend ni registro.
   ========================================================= */
(function () {
  'use strict';

  const STORAGE_KEY = 'generador-cv-ats:v1';
  const TEMPLATES = ['harvard', 'minimal', 'tecnica'];

  /* ---------- Esquema de datos ---------- */
  const PERSONAL_FIELDS = [
    { k: 'nombre', l: 'Nombre completo', ph: 'Ej. Lucía Martín Herrera', full: true },
    { k: 'titulo', l: 'Título profesional', ph: 'Ej. Desarrolladora Full Stack', full: true },
    { k: 'email', l: 'Email', ph: 'nombre@correo.com', type: 'email' },
    { k: 'telefono', l: 'Teléfono', ph: '+34 600 000 000', type: 'tel' },
    { k: 'ubicacion', l: 'Ubicación', ph: 'Ciudad, País' },
    { k: 'linkedin', l: 'LinkedIn', ph: 'linkedin.com/in/usuario' },
    { k: 'github', l: 'GitHub', ph: 'github.com/usuario' },
    { k: 'web', l: 'Portfolio / Web', ph: 'tusitio.dev' }
  ];

  const LISTS = {
    experiencia: {
      add: 'Añadir experiencia',
      empty: 'Nueva experiencia',
      fields: [
        { k: 'puesto', l: 'Puesto', ph: 'Ej. Desarrollador Backend' },
        { k: 'empresa', l: 'Empresa', ph: 'Ej. Empresa S.L.' },
        { k: 'ubicacion', l: 'Ubicación', ph: 'Ciudad o «Remoto»', full: true },
        { k: 'inicio', l: 'Inicio', ph: 'Ej. ene. 2022' },
        { k: 'fin', l: 'Fin', ph: 'Ej. Actualidad' },
        { k: 'descripcion', l: 'Logros y responsabilidades', ph: 'Un logro por línea. Empieza con un verbo y cuantifica: «Reduje el tiempo de carga un 40 %».', textarea: true, rows: 5, hint: 'Cada línea se convierte en una viñeta.' }
      ],
      title: (e) => [e.puesto, e.empresa].filter(Boolean).join(' · ')
    },
    educacion: {
      add: 'Añadir formación',
      empty: 'Nueva formación',
      fields: [
        { k: 'titulo', l: 'Titulación', ph: 'Ej. Grado en Ingeniería Informática', full: true },
        { k: 'centro', l: 'Centro / Universidad', ph: 'Ej. Universidad de…' },
        { k: 'ubicacion', l: 'Ubicación', ph: 'Ciudad' },
        { k: 'inicio', l: 'Inicio', ph: 'Ej. 2018' },
        { k: 'fin', l: 'Fin', ph: 'Ej. 2022' },
        { k: 'descripcion', l: 'Detalles (opcional)', ph: 'Nota media, TFG, menciones, asignaturas destacadas… una por línea.', textarea: true, rows: 3 }
      ],
      title: (e) => [e.titulo, e.centro].filter(Boolean).join(' · ')
    },
    proyectos: {
      add: 'Añadir proyecto',
      empty: 'Nuevo proyecto',
      fields: [
        { k: 'nombre', l: 'Nombre del proyecto', ph: 'Ej. App de gestión de tareas' },
        { k: 'fecha', l: 'Fecha', ph: 'Ej. 2024' },
        { k: 'tecnologias', l: 'Tecnologías', ph: 'Ej. React, Node.js, PostgreSQL', full: true },
        { k: 'enlace', l: 'Enlace (GitHub, demo…)', ph: 'github.com/usuario/proyecto', full: true },
        { k: 'descripcion', l: 'Descripción', ph: 'Qué hace, tu papel y resultados. Una idea por línea.', textarea: true, rows: 4 }
      ],
      title: (e) => e.nombre || ''
    }
  };

  function emptyState() {
    const personal = {};
    PERSONAL_FIELDS.forEach((f) => { personal[f.k] = ''; });
    return {
      template: 'harvard',
      personal,
      resumen: '',
      experiencia: [],
      educacion: [],
      proyectos: [],
      habilidades: '',
      idiomas: ''
    };
  }

  function emptyItem(listName) {
    const item = {};
    LISTS[listName].fields.forEach((f) => { item[f.k] = ''; });
    return item;
  }

  const str = (v) => (v == null ? '' : String(v));

  /** Valida y normaliza cualquier objeto (p. ej. un JSON importado). */
  function normalize(raw) {
    const base = emptyState();
    if (!raw || typeof raw !== 'object') return base;
    if (TEMPLATES.includes(raw.template)) base.template = raw.template;
    const p = raw.personal && typeof raw.personal === 'object' ? raw.personal : {};
    PERSONAL_FIELDS.forEach((f) => { base.personal[f.k] = str(p[f.k]); });
    base.resumen = str(raw.resumen);
    base.habilidades = str(raw.habilidades);
    base.idiomas = str(raw.idiomas);
    Object.keys(LISTS).forEach((name) => {
      const arr = Array.isArray(raw[name]) ? raw[name] : [];
      base[name] = arr
        .filter((o) => o && typeof o === 'object')
        .map((o) => {
          const item = emptyItem(name);
          Object.keys(item).forEach((k) => { item[k] = str(o[k]); });
          return item;
        });
    });
    return base;
  }

  /* ---------- Datos de ejemplo ---------- */
  const SAMPLE = {
    template: 'harvard',
    personal: {
      nombre: 'Lucía Martín Herrera',
      titulo: 'Desarrolladora Full Stack · React y Node.js',
      email: 'lucia.martin@ejemplo.com',
      telefono: '+34 600 123 456',
      ubicacion: 'Madrid, España',
      linkedin: 'linkedin.com/in/lucia-martin-ejemplo',
      github: 'github.com/lucia-ejemplo',
      web: 'lucia-ejemplo.dev'
    },
    resumen: 'Desarrolladora full stack con más de 4 años de experiencia creando aplicaciones web escalables con React, TypeScript, Node.js y PostgreSQL. Orientada a producto, con experiencia liderando migraciones técnicas y mejorando el rendimiento y la accesibilidad. Me motiva aportar en arquitectura frontend y calidad de código.',
    experiencia: [
      {
        puesto: 'Desarrolladora Full Stack',
        empresa: 'Nubia Software',
        ubicacion: 'Madrid (híbrido)',
        inicio: 'mar. 2022',
        fin: 'Actualidad',
        descripcion: 'Migré una SPA de AngularJS a React y TypeScript, reduciendo el tiempo de carga un 45\u00a0%.\nDiseñé una API REST con Node.js y PostgreSQL que da servicio a más de 30 000 usuarios activos.\nImplanté tests E2E con Playwright y CI en GitHub Actions, reduciendo un 30\u00a0% las incidencias.\nMentoricé a 3 desarrolladores junior mediante revisiones de código y pair programming.'
      },
      {
        puesto: 'Desarrolladora Frontend',
        empresa: 'Estudio Kora Digital',
        ubicacion: 'Valencia',
        inicio: 'jun. 2020',
        fin: 'feb. 2022',
        descripcion: 'Desarrollé interfaces accesibles (WCAG 2.1 AA) para clientes del sector retail y educativo.\nCreé una librería de componentes que agilizó un 25\u00a0% el desarrollo de nuevas páginas.'
      }
    ],
    educacion: [
      {
        titulo: 'Grado en Ingeniería Informática',
        centro: 'Universitat Politècnica de València',
        ubicacion: 'Valencia',
        inicio: '2016',
        fin: '2020',
        descripcion: 'Nota media: 8,4 / 10.\nTrabajo Fin de Grado: aplicación de rutas ciclistas seguras con React Native (Matrícula de Honor).'
      }
    ],
    proyectos: [
      {
        nombre: 'RutaVerde',
        fecha: '2020',
        tecnologias: 'React Native, Expo, Node.js, Mapbox',
        enlace: 'github.com/lucia-ejemplo/rutaverde',
        descripcion: 'App móvil para planificar rutas ciclistas seguras a partir de datos abiertos municipales.\nMás de 1 200 descargas y una valoración media de 4,7 en las tiendas de aplicaciones.'
      },
      {
        nombre: 'Presupuesta',
        fecha: '2023',
        tecnologias: 'Next.js, TypeScript, Prisma, PostgreSQL',
        enlace: 'lucia-ejemplo.dev/presupuesta',
        descripcion: 'Gestor de finanzas personales de código abierto con importación de extractos bancarios en CSV.\nTests unitarios con Vitest (cobertura del 85\u00a0%) y despliegue continuo.'
      }
    ],
    habilidades: 'Lenguajes: JavaScript, TypeScript, Python, SQL\nFrontend: React, Next.js, HTML5, CSS3, Tailwind CSS, accesibilidad (WCAG)\nBackend: Node.js, Express, REST, GraphQL, PostgreSQL, Redis\nHerramientas: Git, Docker, GitHub Actions, AWS (Cloud Practitioner), Playwright, Jest',
    idiomas: 'Español: Nativo\nInglés: Profesional (C1)\nValenciano: Avanzado'
  };

  /* ---------- Estado y persistencia ---------- */
  let state = emptyState();
  let saveTimer = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return normalize(JSON.parse(raw));
    } catch (err) {
      console.warn('No se pudieron leer los datos guardados:', err);
    }
    return null;
  }

  function saveNow() {
    clearTimeout(saveTimer);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      const t = new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
      $saveStatus.textContent = 'Guardado automáticamente en este navegador · ' + t;
    } catch (err) {
      $saveStatus.textContent = 'No se pudo guardar en este navegador (¿modo privado?). Exporta un JSON como copia.';
    }
  }

  function scheduleSave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveNow, 300);
  }

  /* ---------- Utilidades ---------- */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $editor = $('#editor');
  const $form = $('#form');
  const $cv = $('#cv');
  const $wrap = $('#page-wrap');
  const $pane = $('#preview-pane');
  const $saveStatus = $('#save-status');
  const $pageCount = $('#page-count');
  const $toast = $('#toast');
  const $file = $('#file-import');

  function esc(s) {
    return str(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function lines(text) {
    return str(text)
      .split(/\r?\n/)
      .map((l) => l.replace(/^\s*[-–•*·]\s+/, '').trim())
      .filter(Boolean);
  }

  function toHref(value) {
    const v = str(value).trim();
    if (!v) return '';
    if (/^(https?:|mailto:)/i.test(v)) return v;
    return 'https://' + v;
  }

  function displayUrl(value) {
    return str(value).trim().replace(/^https?:\/\/(www\.)?/i, '').replace(/\/+$/, '');
  }

  function linkHTML(value) {
    return '<a href="' + esc(toHref(value)) + '">' + esc(displayUrl(value)) + '</a>';
  }

  function slugify(s) {
    return str(s)
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }

  let toastTimer = null;
  function toast(msg) {
    $toast.textContent = msg;
    $toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $toast.classList.remove('show'), 2600);
  }

  function isEmptyItem(item) {
    return Object.keys(item).every((k) => !str(item[k]).trim());
  }

  function hasContent() {
    const p = state.personal;
    return Object.keys(p).some((k) => p[k].trim()) ||
      state.resumen.trim() || state.habilidades.trim() || state.idiomas.trim() ||
      Object.keys(LISTS).some((n) => state[n].some((it) => !isEmptyItem(it)));
  }

  /* =========================================================
     Formulario
     ========================================================= */
  let uid = 0;

  function fieldHTML(opts) {
    const id = 'f' + (++uid);
    const ph = opts.ph ? ' placeholder="' + esc(opts.ph) + '"' : '';
    const control = opts.textarea
      ? '<textarea id="' + id + '" rows="' + (opts.rows || 4) + '"' + ph + ' ' + opts.attrs + '>' + esc(opts.value) + '</textarea>'
      : '<input id="' + id + '" type="' + (opts.type || 'text') + '" value="' + esc(opts.value) + '"' + ph + ' ' + opts.attrs + ' autocomplete="off">';
    return '<div class="field' + (opts.full ? ' full' : '') + '">' +
      '<label for="' + id + '">' + esc(opts.l) + '</label>' + control +
      (opts.hint ? '<p class="hint">' + esc(opts.hint) + '</p>' : '') +
      '</div>';
  }

  function sectionHTML(key, title, body, open, withCount) {
    return '<details class="section" data-section="' + key + '"' + (open ? ' open' : '') + '>' +
      '<summary><span class="summary-label">' + esc(title) +
      (withCount ? '<span class="count" data-count="' + key + '"></span>' : '') +
      '</span></summary><div class="section-body">' + body + '</div></details>';
  }

  function renderForm() {
    uid = 0;
    const personal = '<div class="grid">' + PERSONAL_FIELDS.map((f) => fieldHTML(Object.assign({}, f, {
      attrs: 'data-key="personal.' + f.k + '"',
      value: state.personal[f.k]
    }))).join('') + '</div>';

    const resumen = '<div class="grid">' + fieldHTML({
      l: 'Resumen', full: true, textarea: true, rows: 5,
      ph: '3–4 líneas sobre tu perfil, experiencia clave y lo que buscas.',
      hint: 'Consejo ATS: incluye las palabras clave de la oferta a la que te presentas.',
      attrs: 'data-key="resumen"', value: state.resumen
    }) + '</div>';

    const listBody = (name) =>
      '<div class="list" data-list-container="' + name + '"></div>' +
      '<button type="button" class="btn add" data-add="' + name + '">+ ' + esc(LISTS[name].add) + '</button>';

    const skills = '<div class="grid">' +
      fieldHTML({
        l: 'Habilidades', full: true, textarea: true, rows: 5,
        ph: 'Lenguajes: JavaScript, Python\nHerramientas: Git, Docker',
        hint: 'Una línea por grupo. Usa «Categoría: elementos» para destacar la categoría.',
        attrs: 'data-key="habilidades"', value: state.habilidades
      }) +
      fieldHTML({
        l: 'Idiomas', full: true, textarea: true, rows: 3,
        ph: 'Español: Nativo\nInglés: B2',
        hint: 'Un idioma por línea, con su nivel.',
        attrs: 'data-key="idiomas"', value: state.idiomas
      }) + '</div>';

    $form.innerHTML =
      sectionHTML('personal', 'Datos personales', personal, true) +
      sectionHTML('resumen', 'Resumen profesional', resumen, true) +
      sectionHTML('experiencia', 'Experiencia laboral', listBody('experiencia'), true, true) +
      sectionHTML('educacion', 'Educación', listBody('educacion'), false, true) +
      sectionHTML('proyectos', 'Proyectos', listBody('proyectos'), false, true) +
      sectionHTML('habilidades', 'Habilidades e idiomas', skills, false);

    Object.keys(LISTS).forEach(renderList);
  }

  function cardTitle(name, item) {
    return LISTS[name].title(item);
  }

  function renderList(name) {
    const container = $('[data-list-container="' + name + '"]', $editor);
    const items = state[name];
    const def = LISTS[name];

    if (!items.length) {
      container.innerHTML = '<p class="empty-list">Aún no hay entradas en esta sección.</p>';
    } else {
      container.innerHTML = items.map((item, i) => {
        const title = cardTitle(name, item);
        const fields = def.fields.map((f) => fieldHTML(Object.assign({}, f, {
          attrs: 'data-list="' + name + '" data-index="' + i + '" data-field="' + f.k + '"',
          value: item[f.k],
          full: f.full || f.textarea
        }))).join('');
        const btn = (action, label, text, disabled, cls) =>
          '<button type="button" class="icon-btn' + (cls ? ' ' + cls : '') + '" data-action="' + action + '" data-list="' + name + '" data-index="' + i + '" aria-label="' + label + '" title="' + label + '"' + (disabled ? ' disabled' : '') + '>' + text + '</button>';
        return '<div class="card" data-card="' + name + '-' + i + '">' +
          '<div class="card-head">' +
          '<span class="card-title' + (title ? '' : ' placeholder') + '">' + esc(title || def.empty) + '</span>' +
          '<div class="card-tools">' +
          btn('up', 'Subir', '↑', i === 0) +
          btn('down', 'Bajar', '↓', i === items.length - 1) +
          btn('remove', 'Eliminar', 'Eliminar', false, 'remove') +
          '</div></div>' +
          '<div class="grid">' + fields + '</div></div>';
      }).join('');
    }
    updateCount(name);
  }

  function updateCount(name) {
    const el = $('[data-count="' + name + '"]', $editor);
    if (el) {
      el.textContent = state[name].length;
      el.hidden = state[name].length === 0;
    }
  }

  function updateCardTitle(name, index) {
    const card = $('[data-card="' + name + '-' + index + '"]', $editor);
    if (!card) return;
    const el = $('.card-title', card);
    const title = cardTitle(name, state[name][index]);
    el.textContent = title || LISTS[name].empty;
    el.classList.toggle('placeholder', !title);
  }

  /* ---------- Eventos del formulario ---------- */
  $editor.addEventListener('input', (e) => {
    const t = e.target;
    if (t.dataset.key) {
      const parts = t.dataset.key.split('.');
      if (parts.length === 2) state[parts[0]][parts[1]] = t.value;
      else state[parts[0]] = t.value;
    } else if (t.dataset.list) {
      const name = t.dataset.list;
      const i = Number(t.dataset.index);
      if (!state[name][i]) return;
      state[name][i][t.dataset.field] = t.value;
      updateCardTitle(name, i);
    } else {
      return;
    }
    changed();
  });

  $editor.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn || !$editor.contains(btn)) return;

    if (btn.dataset.add) {
      const name = btn.dataset.add;
      state[name].push(emptyItem(name));
      renderList(name);
      changed();
      const idx = state[name].length - 1;
      const first = $('[data-card="' + name + '-' + idx + '"] input, [data-card="' + name + '-' + idx + '"] textarea', $editor);
      if (first) first.focus();
      return;
    }

    const action = btn.dataset.action;
    if (!action) return;
    const name = btn.dataset.list;
    const i = Number(btn.dataset.index);
    const items = state[name];
    if (!items || !items[i]) return;

    if (action === 'remove') {
      if (!isEmptyItem(items[i]) && !window.confirm('¿Eliminar esta entrada? Esta acción no se puede deshacer.')) return;
      items.splice(i, 1);
      renderList(name);
      changed();
      toast('Entrada eliminada');
      return;
    }

    const j = action === 'up' ? i - 1 : i + 1;
    if (j < 0 || j >= items.length) return;
    const tmp = items[i];
    items[i] = items[j];
    items[j] = tmp;
    renderList(name);
    changed();
    const moved = $('[data-card="' + name + '-' + j + '"] [data-action="' + action + '"]', $editor);
    if (moved && !moved.disabled) moved.focus();
  });

  function changed() {
    renderPreview();
    scheduleSave();
  }

  /* =========================================================
     Vista previa del CV
     ========================================================= */
  function bulletsHTML(text) {
    const ls = lines(text);
    if (!ls.length) return '';
    return '<ul>' + ls.map((l) => '<li>' + esc(l) + '</li>').join('') + '</ul>';
  }

  function kvHTML(text) {
    const ls = lines(text);
    if (!ls.length) return '';
    return '<ul class="kv">' + ls.map((l) => {
      const idx = l.indexOf(':');
      if (idx > 0 && idx < l.length - 1) {
        return '<li><strong>' + esc(l.slice(0, idx).trim()) + ':</strong> ' + esc(l.slice(idx + 1).trim()) + '</li>';
      }
      return '<li>' + esc(l) + '</li>';
    }).join('') + '</ul>';
  }

  const dates = (a, b) => [str(a).trim(), str(b).trim()].filter(Boolean).join(' – ');
  const joinDot = (arr) => arr.filter(Boolean).join(' · ');

  /** a, b, c, d: HTML ya escapado. a/b primera fila (izq./der.), c/d segunda fila. */
  function entryHTML(a, b, c, d, desc) {
    const body = bulletsHTML(desc);
    if (!a && !b && !c && !d && !body) return '';
    let html = '<div class="entry">';
    if (a || b) html += '<div class="row"><span class="e-a">' + (a || '') + '</span>' + (b ? '<span class="e-b">' + b + '</span>' : '') + '</div>';
    if (c || d) html += '<div class="row sub"><span class="e-c">' + (c || '') + '</span>' + (d ? '<span class="e-d">' + d + '</span>' : '') + '</div>';
    return html + body + '</div>';
  }

  function sectionBlock(title, inner, cls) {
    if (!inner) return '';
    return '<section class="cv-section' + (cls ? ' ' + cls : '') + '"><h2>' + esc(title) + '</h2>' + inner + '</section>';
  }

  function expEntry(tpl, e) {
    const d = esc(dates(e.inicio, e.fin));
    if (tpl === 'harvard') return entryHTML(esc(e.empresa), esc(e.ubicacion), esc(e.puesto), d, e.descripcion);
    if (tpl === 'minimal') return entryHTML(esc(e.puesto), d, esc(joinDot([e.empresa, e.ubicacion])), '', e.descripcion);
    const a = esc(e.puesto) + (e.puesto && e.empresa ? ' — ' : '') + esc(e.empresa);
    return entryHTML(a, d, esc(e.ubicacion), '', e.descripcion);
  }

  function eduEntry(tpl, e) {
    const d = esc(dates(e.inicio, e.fin));
    if (tpl === 'harvard') return entryHTML(esc(e.centro), esc(e.ubicacion), esc(e.titulo), d, e.descripcion);
    return entryHTML(esc(e.titulo), d, esc(joinDot([e.centro, e.ubicacion])), '', e.descripcion);
  }

  function projEntry(tpl, e) {
    const link = e.enlace.trim() ? linkHTML(e.enlace) : '';
    if (tpl === 'harvard') return entryHTML(esc(e.nombre), esc(e.fecha), esc(e.tecnologias), link, e.descripcion);
    if (tpl === 'minimal') return entryHTML(esc(e.nombre), esc(e.fecha), [esc(e.tecnologias), link].filter(Boolean).join(' · '), '', e.descripcion);
    const tech = e.tecnologias.trim() ? '<span class="tech">' + esc(e.tecnologias) + '</span>' : '';
    return entryHTML(esc(e.nombre), link, tech, esc(e.fecha), e.descripcion);
  }

  const nowrap = (html) => '<span class="ci">' + html + '</span>';

  function headerHTML(tpl) {
    const p = state.personal;
    const name = p.nombre.trim();
    const title = p.titulo.trim();
    const basic = [];
    if (p.email.trim()) basic.push('<a href="mailto:' + esc(p.email.trim()) + '">' + esc(p.email.trim()) + '</a>');
    if (p.telefono.trim()) basic.push(esc(p.telefono.trim()));
    if (p.ubicacion.trim()) basic.push(esc(p.ubicacion.trim()));

    const linkDefs = [['GitHub', p.github], ['Portfolio', p.web], ['LinkedIn', p.linkedin]];
    let html = '<header class="cv-header">';
    if (name) html += '<h1>' + esc(name) + '</h1>';
    if (title) html += '<p class="cv-title">' + esc(title) + '</p>';

    if (tpl === 'tecnica') {
      if (basic.length) html += '<p class="contact">' + basic.map(nowrap).join(' · ') + '</p>';
      const links = linkDefs.filter((l) => str(l[1]).trim())
        .map((l) => nowrap('<span class="lbl">' + l[0] + ':</span> ' + linkHTML(l[1])));
      if (links.length) html += '<p class="links">' + links.join(' · ') + '</p>';
    } else {
      const order = [['LinkedIn', p.linkedin], ['GitHub', p.github], ['Portfolio', p.web]];
      const all = basic.concat(order.filter((l) => str(l[1]).trim()).map((l) => linkHTML(l[1])));
      if (all.length) html += '<p class="contact">' + all.map(nowrap).join(tpl === 'harvard' ? ' | ' : ' · ') + '</p>';
    }
    return html + '</header>';
  }

  function renderPreview() {
    const tpl = state.template;
    $cv.className = 'page cv tpl-' + tpl;

    if (!hasContent()) {
      $cv.innerHTML = '<p class="cv-empty">Tu CV aparecerá aquí.<br>Rellena el formulario o pulsa «Cargar ejemplo».</p>';
      updateLayout();
      return;
    }

    const summaryTitle = { harvard: 'Perfil profesional', minimal: 'Perfil', tecnica: 'Sobre mí' }[tpl];
    const s = {
      resumen: state.resumen.trim() ? sectionBlock(summaryTitle, '<p class="summary">' + esc(state.resumen.trim()).replace(/\r?\n/g, '<br>') + '</p>') : '',
      experiencia: sectionBlock(tpl === 'harvard' ? 'Experiencia profesional' : 'Experiencia',
        state.experiencia.map((e) => expEntry(tpl, e)).join('')),
      educacion: sectionBlock(tpl === 'harvard' ? 'Formación académica' : 'Educación',
        state.educacion.map((e) => eduEntry(tpl, e)).join('')),
      proyectos: sectionBlock('Proyectos', state.proyectos.map((e) => projEntry(tpl, e)).join('')),
      habilidades: sectionBlock(tpl === 'tecnica' ? 'Habilidades técnicas' : 'Habilidades', kvHTML(state.habilidades)),
      idiomas: sectionBlock('Idiomas', kvHTML(state.idiomas))
    };

    const order = {
      harvard: ['resumen', 'educacion', 'experiencia', 'proyectos', 'habilidades', 'idiomas'],
      minimal: ['resumen', 'experiencia', 'educacion', 'proyectos', 'habilidades', 'idiomas'],
      tecnica: ['resumen', 'habilidades', 'proyectos', 'experiencia', 'educacion', 'idiomas']
    }[tpl];

    $cv.innerHTML = headerHTML(tpl) + order.map((k) => s[k]).join('');
    updateLayout();
  }

  /* ---------- Escalado A4 y guías de salto de página ---------- */
  function updateLayout() {
    const w = $cv.offsetWidth;
    const h = $cv.offsetHeight;
    if (!w) return;

    // Guías aproximadas de salto de página (solo en pantalla)
    $cv.querySelectorAll('.pb-guide').forEach((g) => g.remove());
    const pageH = w * 297 / 210;
    const pages = Math.max(1, Math.ceil((h - 2) / pageH));
    for (let i = 1; i < pages; i++) {
      const g = document.createElement('div');
      g.className = 'pb-guide';
      g.setAttribute('aria-hidden', 'true');
      g.style.top = (i * pageH) + 'px';
      $cv.appendChild(g);
    }
    $pageCount.textContent = pages === 1 ? '1 página A4' : '≈ ' + pages + ' páginas A4';

    // Escalar la hoja para que quepa en la columna
    const cs = getComputedStyle($pane);
    const avail = $pane.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const scale = Math.min(1, avail / w);
    $cv.style.transform = scale < 1 ? 'scale(' + scale + ')' : '';
    $wrap.style.width = (w * scale) + 'px';
    $wrap.style.height = (h * scale) + 'px';
  }

  if ('ResizeObserver' in window) {
    let raf = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(updateLayout);
    });
    ro.observe($pane);
    ro.observe($cv);
  } else {
    window.addEventListener('resize', updateLayout);
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(updateLayout);

  /* =========================================================
     Barra superior: plantillas, JSON, ejemplo, impresión
     ========================================================= */
  function syncTemplateRadios() {
    document.querySelectorAll('input[name="template"]').forEach((r) => { r.checked = r.value === state.template; });
  }

  // Analítica anónima (definida en site.js; si no hay analítica configurada no hace nada)
  const track = (name, data) => { if (typeof window.cvTrack === 'function') window.cvTrack(name, data); };
  const TEMPLATE_NAMES = { harvard: 'Harvard', minimal: 'Minimalista', tecnica: 'Técnica' };

  document.querySelectorAll('input[name="template"]').forEach((r) => {
    r.addEventListener('change', () => {
      if (!r.checked || !TEMPLATES.includes(r.value)) return;
      state.template = r.value;
      changed();
      track('Cambiar plantilla', { plantilla: TEMPLATE_NAMES[r.value] });
    });
  });

  function replaceState(next, message) {
    state = normalize(next);
    syncTemplateRadios();
    renderForm();
    renderPreview();
    saveNow();
    if (message) toast(message);
  }

  $('#btn-sample').addEventListener('click', () => {
    if (hasContent() && !window.confirm('Se reemplazarán tus datos actuales por los datos de ejemplo. ¿Continuar?\n\nConsejo: exporta antes un JSON si quieres conservarlos.')) return;
    const sample = JSON.parse(JSON.stringify(SAMPLE));
    sample.template = state.template;
    replaceState(sample, 'Datos de ejemplo cargados');
    track('Cargar ejemplo');
  });

  $('#btn-clear').addEventListener('click', () => {
    if (hasContent() && !window.confirm('¿Vaciar todo el CV? Se borrarán los datos guardados en este navegador.')) return;
    const blank = emptyState();
    blank.template = state.template;
    replaceState(blank, 'CV vaciado');
  });

  $('#btn-export').addEventListener('click', () => {
    const data = JSON.stringify(Object.assign({ app: 'generador-cv-ats', version: 1 }, state), null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cv-' + (slugify(state.personal.nombre) || 'datos') + '.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast('Copia de seguridad exportada');
    track('Exportar JSON');
  });

  $('#btn-import').addEventListener('click', () => $file.click());

  $file.addEventListener('change', () => {
    const f = $file.files && $file.files[0];
    $file.value = '';
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      let data;
      try {
        data = JSON.parse(reader.result);
      } catch (err) {
        toast('El archivo no es un JSON válido');
        return;
      }
      if (!data || typeof data !== 'object' || Array.isArray(data)) {
        toast('El JSON no tiene el formato esperado');
        return;
      }
      replaceState(data, 'Datos importados correctamente');
      track('Importar JSON');
    };
    reader.onerror = () => toast('No se pudo leer el archivo');
    reader.readAsText(f);
  });

  // Descargar PDF: impresión nativa del navegador (texto 100 % seleccionable)
  const originalTitle = document.title;
  $('#btn-print').addEventListener('click', () => {
    saveNow();
    const name = state.personal.nombre.trim();
    document.title = name ? 'CV - ' + name : 'CV';
    track('Descargar PDF', { plantilla: TEMPLATE_NAMES[state.template] });
    pendingSupport = true;
    window.print();
  });
  window.addEventListener('afterprint', () => {
    document.title = originalTitle;
    if (pendingSupport) {
      pendingSupport = false;
      setTimeout(showSupport, 400);
    }
  });

  /* ---------- Aviso de apoyo tras descargar (solo si hay donaciones configuradas) ---------- */
  let pendingSupport = false;
  const $support = $('#support');
  const SUPPORT_KEY = 'generador-cv-ats:apoyo';

  function showSupport() {
    const cfg = window.CV_CONFIG || {};
    if (!$support || !cfg.donationUrl) return;
    let info = {};
    try { info = JSON.parse(localStorage.getItem(SUPPORT_KEY)) || {}; } catch (e) { /* vacío */ }
    // No molestar: como máximo una vez por sesión y nunca más si ya apoyó o lo cerró 3 veces
    if (info.done || (info.closed || 0) >= 3 || sessionStorage.getItem(SUPPORT_KEY)) return;
    sessionStorage.setItem(SUPPORT_KEY, '1');
    $support.hidden = false;
    track('Aviso de apoyo mostrado');
  }

  function saveSupport(patch) {
    let info = {};
    try { info = JSON.parse(localStorage.getItem(SUPPORT_KEY)) || {}; } catch (e) { /* vacío */ }
    Object.assign(info, patch(info));
    try { localStorage.setItem(SUPPORT_KEY, JSON.stringify(info)); } catch (e) { /* vacío */ }
  }

  if ($support) {
    $support.addEventListener('click', (e) => {
      if (e.target.closest('[data-support-close]')) {
        $support.hidden = true;
        saveSupport((i) => ({ closed: (i.closed || 0) + 1 }));
      } else if (e.target.closest('[data-donate] a, a[data-donate]')) {
        $support.hidden = true;
        saveSupport(() => ({ done: true }));
        track('Donar', { origen: 'tras descargar' });
      }
    });
  }

  window.addEventListener('beforeunload', () => {
    if (saveTimer) saveNow();
  });

  /* ---------- Inicio ---------- */
  const saved = loadState();
  if (saved) {
    state = saved;
  } else {
    state = normalize(JSON.parse(JSON.stringify(SAMPLE)));
  }
  syncTemplateRadios();
  renderForm();
  renderPreview();
  if (!saved) saveNow();
  else $saveStatus.textContent = 'Datos recuperados de este navegador';
})();
