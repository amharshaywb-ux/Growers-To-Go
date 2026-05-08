// ═══════════════════════════════════════════
// ROUTER — Hash-based SPA Router
// ═══════════════════════════════════════════
const Router = (() => {
  const routes = {};
  let notFound = null;
  let beforeEach = null;
  let _app = null;

  function register(path, handler) {
    routes[path] = handler;
    return { register };
  }

  function setNotFound(fn) { notFound = fn; }
  function before(fn) { beforeEach = fn; }

  function getHash() {
    const h = window.location.hash.slice(1) || 'home';
    const [path, ...rest] = h.split('?');
    const params = {};
    rest.join('?').split('&').forEach(part => {
      const [k, v] = part.split('=');
      if (k) params[decodeURIComponent(k)] = decodeURIComponent(v || '');
    });
    return { path, params };
  }

  async function resolve() {
    const { path, params } = getHash();
    const app = _app || document.getElementById('app');
    if (!app) return;

    if (beforeEach) {
      const proceed = await beforeEach(path, params);
      if (proceed === false) return;
    }

    const handler = routes[path];
    if (!handler) {
      if (notFound) notFound(app, params);
      return;
    }

    // Save scroll position if this is a language-change re-render
    const isLangChange = Router._langChange === true;
    const savedScroll = isLangChange ? window.scrollY : 0;
    Router._langChange = false;

    // Fade out
    app.style.opacity = '0';
    app.style.transition = 'opacity 0.2s ease';

    setTimeout(async () => {
      try {
        await handler(app, params);
        // Only reset scroll for real navigation, NOT for language changes
        if (!isLangChange) {
          window.scrollTo({ top: 0, behavior: 'instant' });
        }
      } catch(e) {
        console.error('Router error:', e);
      }
      // Fade in
      app.style.opacity = '1';
      // Re-apply current language translations AFTER page renders
      setTimeout(() => {
        if (typeof PageTranslator !== 'undefined') PageTranslator.translate();
        // Restore scroll position for language changes
        if (isLangChange && savedScroll > 0) {
          window.scrollTo({ top: savedScroll, behavior: 'instant' });
        }
      }, 80);
      // Update active nav
      updateActiveNav(path);
    }, 150);
  }


  function updateActiveNav(path) {
    document.querySelectorAll('[data-route]').forEach(el => {
      el.classList.toggle('active', el.dataset.route === path);
    });
  }

  function navigate(path, params = {}) {
    const query = Object.keys(params).length
      ? '?' + Object.entries(params).map(([k,v]) => `${k}=${encodeURIComponent(v)}`).join('&')
      : '';
    window.location.hash = path + query;
  }

  function init(appEl) {
    _app = appEl;
    window.addEventListener('hashchange', resolve);
    resolve();
  }

  return { register, setNotFound, before, navigate, init, getHash, resolve };
})();

window.Router = Router;
