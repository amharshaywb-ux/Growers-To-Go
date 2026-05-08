// ═══════════════════════════════════════════
// PAGE TRANSLATOR — DOM Walker + MutationObserver
// Applies translations to every [data-i18n]
// element and triggers JS component re-renders
// ═══════════════════════════════════════════

const PageTranslator = (() => {

  function translate() {
    // 1. Translate all [data-i18n] text elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      const text = I18n.t(key);

      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = text;
      } else if (el.dataset.i18nAttr) {
        el.setAttribute(el.dataset.i18nAttr, text);
      } else {
        const hasChildElements = el.querySelector('*');
        if (hasChildElements && !el.dataset.i18nReplace) {
          const nodes = Array.from(el.childNodes);
          const textNode = nodes.find(n => n.nodeType === Node.TEXT_NODE && n.textContent.trim());
          if (textNode) {
            textNode.textContent = ' ' + text;
          } else {
            el.append(' ' + text);
          }
        } else {
          el.textContent = text;
        }
      }
    });

    // 2. Translate [data-i18n-html] — allows inner HTML
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      el.innerHTML = I18n.t(el.dataset.i18nHtml);
    });

    // 3. Translate aria-labels via [data-i18n-aria]
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      el.setAttribute('aria-label', I18n.t(el.dataset.i18nAria));
    });

    // 4. Translate placeholders via [data-i18n-placeholder]
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      el.placeholder = I18n.t(el.dataset.i18nPlaceholder);
    });

    // 5. Re-render JS-driven dynamic content
    rerenderDynamicContent();
  }

  function rerenderDynamicContent() {
    if (typeof Cart !== 'undefined' && typeof viewCart === 'function') {
      const cartItems = document.getElementById('cartItems');
      if (cartItems) viewCart(document.getElementById('app'));
    }
    if (typeof Shop !== 'undefined' && typeof Shop.render === 'function') Shop.render();
    if (typeof ProductPage !== 'undefined' && typeof ProductPage.render === 'function') ProductPage.render();
    if (typeof App !== 'undefined' && typeof App.rerenderDynamicContent === 'function') App.rerenderDynamicContent();
    if (typeof GiftBuilder !== 'undefined' && typeof GiftBuilder.render === 'function') GiftBuilder.render();
    if (typeof Admin !== 'undefined' && typeof Admin.render === 'function') Admin.render();
  }

  // ── MutationObserver: auto-translate when router injects new content ──
  function observe() {
    const app = document.getElementById('app');
    if (!app) return;

    let debounceTimer;
    const observer = new MutationObserver(() => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        translate();
      }, 50); // debounce 50ms to avoid running on every innerHTML char
    });

    observer.observe(app, { childList: true, subtree: true });
    return observer;
  }

  // Start observing once DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', observe);
  } else {
    observe();
  }

  // Listen for language changes dispatched by I18n.setLang()
  document.addEventListener('langchange', () => {
    // Small delay to let the router re-render current view if it does so
    setTimeout(translate, 50);
  });

  return { translate, rerenderDynamicContent };
})();

window.PageTranslator = PageTranslator;
