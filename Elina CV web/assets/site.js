const spanish = {
  skip: 'Ir al contenido',
  navLabel: 'Navegación principal',
  sectionLabel: 'Secciones',
  navHome: 'Inicio',
  navReel: 'Reel',
  navWork: 'Trabajos',
  navBio: 'Bio',
  navResume: 'Currículum',
  navContact: 'Contacto',
  menuOpen: 'Abrir menú',
  close: 'Cerrar',
  role: 'Periodista y presentadora de noticias',
  intro: 'Análisis de noticias de EE. UU., entrevistas y guiones basados en su propia investigación.',
  watchReel: 'Ver reel',
  viewResume: 'Ver currículum',
  credit: 'Daniel Musa · Producción',
  portrait: 'Retrato de la referencia visual para el portafolio de Elina Villafañe',
  years: 'años de periodismo',
  episodes: 'episodios',
  episodeCount: '1.500+',
  reelHeading: 'Del guion a la pantalla.',
  reelDescription: 'Elina investiga, escribe y presenta sus propias historias. Este segmento publicado de América Revelada es una primera muestra de su trabajo en cámara.',
  sampleKicker: 'Muestra publicada · Epoch TV',
  watchSegment: 'Ver el segmento',
  workHeading: 'Trabajos seleccionados',
  allWork: 'Ver todos',
  previous: 'Anterior',
  next: 'Siguiente',
  samples: 'Muestras de trabajo',
  electionType: 'Análisis noticioso · América Revelada',
  electionTitle: 'Elecciones 2026 en EEUU: ¿quién se queda con el Congreso?',
  electionDescription: 'Un análisis en cámara sobre las contiendas clave de las elecciones de medio término de EE. UU. y cómo el control del Congreso puede afectar la agenda del Gobierno.',
  electionRole: 'Investigación · Guion · Conducción',
  interviewType: 'Entrevista · Epoch TV',
  interviewDescription: 'Una conversación con Ángel de Fana sobre su oposición al régimen de Castro y los 20 años que pasó en prisión.',
  interviewRole: 'Entrevista · Conducción',
  reportingType: 'Periodismo y escritura · Epoch TV',
  reportingDescription: 'Una nota firmada sobre un fallo federal, el caso que lo originó y sus implicancias para los cubanos que buscan la residencia permanente.',
  reportingRole: 'Investigación · Reporteo · Escritura',
  openPublication: 'Ver publicación original',
  bioKicker: 'Miami, Florida',
  bioHeading: 'El trabajo detrás de la historia.',
  editorialProcess: 'Proceso editorial',
  research: 'Investigar',
  write: 'Escribir',
  present: 'Presentar',
  bioDescription: 'Elina Villafañe es periodista argentina, presentadora de noticias, guionista y productora editorial radicada en Miami. Selecciona los temas que cubre, contrasta fuentes, escribe sus guiones y presenta su trabajo en cámara.',
  bioPrograms: 'Conduce América Revelada, donde cubre la política y los asuntos públicos de EE. UU. para audiencias hispanohablantes, y entrevista a invitados en Cuba Libre Hoy. Su trayectoria incluye la conducción de noticias, la coordinación editorial en portugués, el fotoperiodismo y la edición de video.',
  contactHeading: 'Conversemos.',
  contactDescription: 'Para oportunidades laborales en medios y colaboraciones editoriales.',
  authorProfile: 'Ver perfil de autora',
  resumeRoles: 'Periodista · Presentadora de noticias · Guionista · Productora editorial',
  experience: 'Experiencia',
  resumeAmerica: '2025–presente. Conduce el programa, selecciona temas, contrasta fuentes, desarrolla análisis de actualidad y escribe sus guiones.',
  resumeCuba: '2026–presente. Conduce y entrevista a invitados sobre Cuba, su diáspora, derechos humanos, migración y relaciones con EE. UU.',
  resumeAlDescubierto: 'Desde 2021. Presentó y produjo análisis de actualidad para audiencias hispanohablantes.',
  resumeEpoch: '2019–2021. Presentó cobertura en video en español sobre EE. UU., América Latina y la actualidad internacional.',
  resumeBles: '2019–2020. Coordinó contenidos en portugués y trabajó con un equipo de traducción e interpretación.',
  resumePhotography: 'Trabajó en fotoperiodismo y edición de video entre 2014 y 2017, y cofundó un estudio profesional de fotografía en 2011.',
  training: 'Formación',
  resumeTraining: 'Periodismo digital, UTRADEMI y APDRA. Periodismo televisivo, Epoch Media Academy. Entrevistas y narrativa audiovisual, Muse Academy.',
  languages: 'Idiomas',
  resumeLanguages: 'Español, portugués e inglés.'
};

const root = document.documentElement;
const isSpanish = new URLSearchParams(location.search).get('lang') === 'es';
const page = document.body.dataset.page;

if (isSpanish) {
  root.lang = 'es';
  document.title = page === 'resume'
    ? 'Currículum — Elina Villafañe'
    : 'Elina Villafañe — Periodista y presentadora de noticias';
  const description = document.querySelector('meta[name="description"]');
  description.content = page === 'resume'
    ? 'Currículum profesional de Elina Villafañe, periodista y presentadora de noticias radicada en Miami.'
    : 'Elina Villafañe es periodista, presentadora de noticias, guionista y productora editorial radicada en Miami.';

  document.querySelectorAll('[data-text]').forEach((element) => {
    element.textContent = spanish[element.dataset.text];
  });
  document.querySelectorAll('[data-label]').forEach((element) => {
    element.setAttribute('aria-label', spanish[element.dataset.label]);
  });
  document.querySelectorAll('[data-alt]').forEach((element) => {
    element.alt = spanish[element.dataset.alt];
  });
  document.querySelectorAll('[data-resume], [data-home]').forEach((link) => {
    const url = new URL(link.href);
    url.searchParams.set('lang', 'es');
    link.href = url.href;
  });
}

function updateLanguageLinks() {
  const url = new URL(location.href);
  if (isSpanish) {
    url.searchParams.delete('lang');
  } else {
    url.searchParams.set('lang', 'es');
  }
  document.querySelectorAll('[data-language]').forEach((link) => {
    link.href = url.href;
    link.setAttribute('aria-label', isSpanish ? 'Read in English' : 'Leer en español');
  });
}

updateLanguageLinks();
window.addEventListener('hashchange', updateLanguageLinks);

function setupHome() {
  const sceneList = Array.from(document.querySelectorAll('.scene'));
  const masthead = document.querySelector('.masthead');
  const menu = document.querySelector('#mobile-menu');
  const menuButton = document.querySelector('[data-open-menu]');
  const rail = document.querySelector('.section-rail');
  const sectionLinks = document.querySelectorAll('.masthead a[href^="#"], .menu-dialog a[href^="#"], .section-rail a');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const work = document.querySelector('#work');
  const carousel = document.querySelector('[data-carousel]');
  const controls = document.querySelector('[data-carousel-controls]');
  const count = document.querySelector('[data-carousel-count]');
  const panels = Array.from(carousel.querySelectorAll('.work-panel'));
  let currentPanel = 0;
  let currentScene;
  let scrollFrame;
  let settleTimer;
  let wheelTime = -Infinity;
  let wheelDistance = 0;
  let wheelCommitted = false;
  let inputLockedUntil = 0;

  const sceneAtHash = () => sceneList.find((scene) => `#${scene.id}` === location.hash)
    || (panels.some((panel) => `#${panel.id}` === location.hash) ? work : null);

  function setHash(hash, method) {
    if (location.hash === hash) return;
    history[method](history.state, '', hash);
    updateLanguageLinks();
  }

  function setActiveScene(scene) {
    if (scene === currentScene) return;
    currentScene?.removeAttribute('data-current');
    currentScene = scene;
    scene.dataset.current = '';
    root.dataset.theme = scene.dataset.theme || 'light';
    sectionLinks.forEach((link) => {
      if (link.hash === `#${scene.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  function visibleScene() {
    const headerBottom = masthead.getBoundingClientRect().bottom;
    const middle = headerBottom + (innerHeight - headerBottom) * .45;
    return sceneList.findLast((scene) => scene.getBoundingClientRect().top <= middle) || sceneList[0];
  }

  function scrollToScene(scene, { method, immediate = false, focus = false } = {}) {
    if (method && sceneAtHash() !== scene) setHash(`#${scene.id}`, method);
    if (focus) {
      const heading = scene.querySelector('h1, h2');
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
    scene.scrollIntoView({ block: 'start', behavior: immediate || motion.matches ? 'instant' : 'smooth' });
    if (immediate || motion.matches) setActiveScene(scene);
  }

  function trackScroll() {
    if (scrollFrame === undefined) {
      scrollFrame = requestAnimationFrame(() => {
        setActiveScene(visibleScene());
        scrollFrame = undefined;
      });
    }
    clearTimeout(settleTimer);
    settleTimer = setTimeout(() => {
      const scene = visibleScene();
      if (sceneAtHash() !== scene && (location.hash || scene !== sceneList[0])) {
        setHash(`#${scene.id}`, 'replaceState');
      }
    }, 170);
  }

  function adjacentScene(step) {
    const scene = visibleScene();
    const bounds = scene.getBoundingClientRect();
    const headerBottom = masthead.getBoundingClientRect().bottom;
    // An oversized section can scroll internally before advancing to its neighbour.
    if (step > 0 ? bounds.bottom > innerHeight + 8 : bounds.top < headerBottom - 8) return null;
    return sceneList[sceneList.indexOf(scene) + step];
  }

  function handleWheel(event) {
    if (event.defaultPrevented || !event.cancelable || event.ctrlKey || event.shiftKey || !event.deltaY
      || Math.abs(event.deltaX) > Math.abs(event.deltaY) || document.querySelector('dialog[open]')) return;
    const now = performance.now();
    if (now - wheelTime > 130) {
      wheelDistance = 0;
      wheelCommitted = false;
    }
    wheelTime = now;
    if (wheelCommitted || now < inputLockedUntil) {
      event.preventDefault();
      return;
    }
    const next = adjacentScene(Math.sign(event.deltaY));
    if (!next) return;
    event.preventDefault();
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1;
    if (Math.sign(wheelDistance) !== Math.sign(event.deltaY)) wheelDistance = 0;
    wheelDistance += event.deltaY * unit;
    if (Math.abs(wheelDistance) >= 24) {
      wheelCommitted = true;
      inputLockedUntil = now + (motion.matches ? 120 : 420);
      scrollToScene(next, { method: 'pushState' });
    }
  }

  function handleNavigationKey(event) {
    if (event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey
      || event.target.closest('a, button, input, select, textarea, dialog, [contenteditable]')
      || document.querySelector('dialog[open]')) return;
    const step = { ArrowUp: -1, PageUp: -1, ArrowDown: 1, PageDown: 1 }[event.key];
    const target = event.key === 'Home' ? sceneList[0]
      : event.key === 'End' ? sceneList.at(-1) : step ? adjacentScene(step) : null;
    if (!target) return;
    event.preventDefault();
    scrollToScene(target, { method: 'pushState' });
  }

  function addDismissControls(dialog) {
    dialog.querySelector('[data-dismiss]')?.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const { left, right, top, bottom } = dialog.getBoundingClientRect();
      if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
    });
  }

  menuButton.addEventListener('click', () => menu.showModal());
  menu.querySelector('[data-close-menu]').addEventListener('click', () => menu.close());
  addDismissControls(menu);

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    const scene = sceneList.find((item) => link.hash === `#${item.id}`);
    if (!scene) return;
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const wasInMenu = menu.open;
      if (wasInMenu) menu.close();
      scrollToScene(scene, { method: 'pushState', focus: wasInMenu || event.detail === 0 });
    });
  });

  const workDialog = document.querySelector('#all-work');
  const workDirectory = document.querySelector('[data-open-work]');
  const workIndex = workDialog.querySelector('[data-work-index]');
  addDismissControls(workDialog);
  workDirectory.addEventListener('click', () => workDialog.showModal());
  const indexLinks = panels.map((panel, index) => {
    const listItem = document.createElement('li');
    const link = document.createElement('a');
    const title = document.createElement('span');
    const type = panel.querySelector('.eyebrow').cloneNode(true);
    link.href = `#${panel.id}`;
    const heading = panel.querySelector('h3');
    title.lang = heading.lang || root.lang;
    title.textContent = heading.textContent;
    link.append(type, title);
    listItem.append(link);
    workIndex.append(listItem);
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      workDialog.close();
      showPanel(index, index - currentPanel);
      setHash(`#${panel.id}`, 'pushState');
      scrollToScene(work, { focus: true });
    });
    return link;
  });

  function showPanel(index, direction = 1) {
    currentPanel = (index + panels.length) % panels.length;
    carousel.dataset.direction = direction < 0 ? 'previous' : 'next';
    panels.forEach((panel, panelIndex) => {
      const active = panelIndex === currentPanel;
      panel.inert = !active;
      panel.setAttribute('aria-hidden', String(!active));
      if (active) indexLinks[panelIndex].setAttribute('aria-current', 'true');
      else indexLinks[panelIndex].removeAttribute('aria-current');
    });
    count.textContent = `${currentPanel + 1} / ${panels.length}`;
    count.setAttribute('aria-label', isSpanish
      ? `Muestra ${currentPanel + 1} de ${panels.length}`
      : `Sample ${currentPanel + 1} of ${panels.length}`);
  }

  function movePanel(step) {
    showPanel(currentPanel + step, step);
    setHash(`#${panels[currentPanel].id}`, 'replaceState');
  }

  function followLocation(immediate = false) {
    const panelIndex = panels.findIndex((panel) => `#${panel.id}` === location.hash);
    if (panelIndex >= 0) showPanel(panelIndex, panelIndex - currentPanel);
    const scene = sceneAtHash() || (location.hash ? null : sceneList[0]);
    if (scene) scrollToScene(scene, { immediate });
  }

  controls.querySelectorAll('[data-step]').forEach((button) => {
    button.addEventListener('click', () => movePanel(Number(button.dataset.step)));
  });
  carousel.addEventListener('keydown', (event) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (step && !event.altKey && !event.ctrlKey && !event.metaKey) {
      event.preventDefault();
      carousel.focus({ preventScroll: true });
      movePanel(step);
    }
  });
  let touchStart;
  carousel.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'touch' && event.isPrimary) touchStart = { x: event.clientX, y: event.clientY };
  });
  carousel.addEventListener('pointercancel', () => { touchStart = undefined; });
  carousel.addEventListener('pointerup', (event) => {
    if (!touchStart) return;
    const dx = event.clientX - touchStart.x;
    const dy = event.clientY - touchStart.y;
    touchStart = undefined;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.35) movePanel(dx < 0 ? 1 : -1);
  });

  root.dataset.scenes = '';
  carousel.dataset.enhanced = '';
  showPanel(0);
  setActiveScene(sceneAtHash() || sceneList[0]);
  followLocation(true);
  controls.hidden = false;
  workDirectory.hidden = false;
  count.setAttribute('aria-live', 'polite');
  rail.hidden = false;
  window.addEventListener('scroll', trackScroll, { passive: true });
  window.addEventListener('wheel', handleWheel, { passive: false });
  window.addEventListener('keydown', handleNavigationKey);
  window.addEventListener('hashchange', () => followLocation());
}

root.dataset.ready = '';
if (page === 'home') setupHome();
