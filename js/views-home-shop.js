// ═══════════════════════════════════════════
// VIEWS — Home & Shop
// ═══════════════════════════════════════════

const SVG = {
  leaf: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="20" height="20"><path d="M17 8C8 10 5.9 16.17 3.82 21.34"/><path d="M3 2s4.53 2.17 7 4c3.35 2.49 5.24 5.76 6 10-4.24-.55-7.51-2.44-10-6C4.53 7.53 3 2 3 2z"/></svg>`,
  cart: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>`,
  heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="18" height="18"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
  eye: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="18" height="18"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
  search: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>`,
  star: (f) => `<svg viewBox="0 0 24 24" width="13" height="13" fill="${f?'currentColor':'none'}" stroke="currentColor" stroke-width="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  arrow_right: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`,
  truck: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>`,
  shield: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
  book: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
  box: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m7.5 4.27 9 5.15M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/></svg>`,
};

window.SVG = SVG;

// ── Helpers ──
function t(k) { return (typeof I18n !== 'undefined') ? I18n.t(k) : k; }
function lang() { return (typeof I18n !== 'undefined') ? I18n.getLang() : 'en'; }
function price(n) { return (typeof App !== 'undefined') ? App.formatPrice(n) : '€' + Number(n||0).toFixed(2); }
function stars(r) { return Array.from({length:5},(_,i)=>SVG.star(i<Math.round(r||0))).join(''); }
function nav(route,params={}) { Router.navigate(route, params); }

// ─── DENSE PRODUCT CARD ───────────────────────────────────
function productCard(p, opts={}) {
  const l = lang(), name = l==='es'&&p.nameEs ? p.nameEs : p.name;
  // Badge
  const badgeMap = { bestseller:'badge--best', sale:'badge--sale', new:'badge--new', rare:'badge--rare' };
  const badgeLabelMap = {
    bestseller: t('badge_bestseller'), sale: t('badge_sale'),
    new: t('badge_new'), rare: t('badge_rare')
  };
  const badgeHtml = p.badge && badgeMap[p.badge]
    ? `<span class="product-badge ${badgeMap[p.badge]}">${badgeLabelMap[p.badge]||p.badge}</span>` : '';
  // Stock indicator
  const stockDot = p.inStock === false
    ? `<span class="stock-dot stock-dot--out"></span>`
    : p.stockCount <= 10
      ? `<span class="stock-dot stock-dot--low"></span>`
      : `<span class="stock-dot stock-dot--ok"></span>`;
  const stockLabel = p.inStock === false
    ? t('shop_out_stock')
    : p.stockCount <= 10
      ? t('shop_low_stock').replace('{n}', p.stockCount)
      : t('shop_in_stock');
  // Difficulty chip
  const diffMap = { beginner: `<span class="diff-chip diff-chip--beginner">\uD83C\uDF31 ${t('difficulty_beginner')}</span>`,
    intermediate: `<span class="diff-chip diff-chip--intermediate">\uD83C\uDF3F ${t('difficulty_intermediate')}</span>`,
    expert: `<span class="diff-chip diff-chip--expert">\uD83D\uDD2C ${t('difficulty_expert')}</span>` };
  const diffChip = diffMap[p.difficulty] || '';
  // Pet safe
  const petBadge = p.petSafe ? `<span class="pet-badge" title="${l==='es'?'Apto para mascotas':'Pet Safe'}">\uD83D\uDC3E</span>` : '';
  // Wishlist state
  const wl = (typeof Wishlist !== 'undefined') ? Wishlist.get() : [];
  const isSaved = wl.includes(p.id);

  return `
    <div class="product-card product-card--dense" data-id="${p.id}">
      <div class="product-card__image-wrap">
        <img src="${p.image}" alt="${name}" class="product-card__image" loading="lazy">
        ${badgeHtml}
        ${petBadge}
        <div class="product-card__hover-actions">
          <button class="product-card__action-btn" onclick="openQuickView(${p.id})" title="${t('shop_quick_view')}">${SVG.eye}</button>
          <button class="product-card__action-btn ${isSaved?'saved':''}" onclick="toggleWishlistBtn(this,${p.id})" title="${t('shop_save_later')}">${SVG.heart}</button>
        </div>
      </div>
      <div class="product-card__body">
        <div class="product-card__chips">${diffChip}</div>
        <a class="product-card__name" onclick="nav('product',{id:${p.id}})" style="cursor:pointer">${name}</a>
        <div class="product-card__rating" style="color:var(--color-accent)">${stars(p.rating)} <span class="product-card__review-count">(${p.reviews||0})</span></div>
        <div class="product-card__stock"><span>${stockDot}${stockLabel}</span></div>
        <div class="product-card__footer">
          <span class="product-card__price">${price(p.price)}${p.oldPrice?`<span class="product-card__old-price">${price(p.oldPrice)}</span>`:''}</span>
          <button class="product-card__cart-btn" onclick="Cart.add(${p.id})" aria-label="${t('btn_add_cart')}">${SVG.cart}</button>
        </div>
      </div>
    </div>`;
}
window.productCard = productCard;

window.toggleWishlistBtn = function(btn, id) {
  if (typeof Wishlist !== 'undefined') Wishlist.toggle(id);
  btn.classList.toggle('saved');
};

// ─── QUICK VIEW MODAL ───────────────────────────────────
window.openQuickView = function(id) {
  const p = PlantData.PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const l = lang(), name = l==='es'&&p.nameEs ? p.nameEs : p.name;
  const desc = l==='es'&&p.descriptionEs ? p.descriptionEs : p.description;
  document.getElementById('quickViewOverlay')?.remove();
  const overlay = document.createElement('div');
  overlay.id = 'quickViewOverlay';
  overlay.className = 'qv-overlay';
  overlay.innerHTML = `
    <div class="qv-card" role="dialog" aria-modal="true" aria-label="${name}">
      <button class="qv-close" onclick="closeQuickView()" aria-label="${t('aria_close')}">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 6 6 18M6 6l12 12"/></svg>
      </button>
      <div class="qv-body">
        <div class="qv-img-wrap">
          <img src="${p.images?.[0]||p.image}" alt="${name}" class="qv-img">
        </div>
        <div class="qv-info">
          <span class="section-label">${p.category}</span>
          <h2 class="qv-name">${name}</h2>
          <div class="qv-rating" style="color:var(--color-accent)">${stars(p.rating)} <span style="font-size:.85rem;color:var(--color-text-muted)">(${p.reviews} ${l==='es'?'reseñas':'reviews'})</span></div>
          <div class="qv-price">${price(p.price)}${p.oldPrice?`<span class="product-card__old-price">${price(p.oldPrice)}</span>`:''}</div>
          <p class="qv-desc">${desc}</p>
          <div class="qv-care">
            ${[['💧',p.care?.water],['☀️',p.care?.light],['🌡️',p.care?.temp]].map(([icon,val])=>val?`<div class="qv-care-chip">${icon} ${val}</div>`:''). join('')}
          </div>
          <div class="qv-actions">
            <button class="btn btn--primary btn--full" onclick="Cart.add(${p.id});closeQuickView()">${t('btn_add_cart')}</button>
            <button class="btn btn--secondary btn--full" onclick="nav('product',{id:${p.id}});closeQuickView()">${t('btn_view_details')}</button>
          </div>
        </div>
      </div>
    </div>`;
  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add('qv-overlay--open'));
  overlay.addEventListener('click', e => { if (e.target === overlay) closeQuickView(); });
  document.addEventListener('keydown', _qvEsc);
};
function _qvEsc(e) { if (e.key === 'Escape') { closeQuickView(); document.removeEventListener('keydown', _qvEsc); } }
window.closeQuickView = function() {
  const ov = document.getElementById('quickViewOverlay');
  if (!ov) return;
  ov.classList.remove('qv-overlay--open');
  setTimeout(() => ov.remove(), 300);
};

// ═══════════════════════════════════════════
// HOME VIEW
// ═══════════════════════════════════════════
function viewHome(app) {
  const products = PlantData.PRODUCTS;
  const bestsellers = products.filter(p=>p.reviews>100).slice(0,4);
  const arrivals = products.filter(p=>p.badge==='new'||p.id>8).slice(0,6);
  const l = lang();

  app.innerHTML = `
    <!-- HERO -->
    <section class="hero-section">
      <div class="hero-section__bg"></div>
      <div class="container hero-section__inner">
        <div class="hero-section__content">
          <span class="hero-section__label animate-fade-up">${t('hero_label')}</span>
          <h1 class="hero-section__title animate-fade-up">${l==='es'?'Tu Paraíso<br><em>Natural</em>':'Your Natural<br><em>Paradise</em>'}</h1>
          <p class="hero-section__sub animate-fade-up">${l==='es'?'Descubre plantas premium cuidadas a mano, entregadas directamente con garantía de salud de 30 días.':'Discover premium hand-curated plants, delivered directly with a 30-day health guarantee.'}</p>
          <div class="hero-section__cta animate-fade-up">
            <button class="btn btn--primary btn--xl" onclick="nav('shop')">${t('btn_shop_now')}</button>
            <button class="btn btn--ghost btn--lg" onclick="nav('plant-care')">${t('hero_cta_care')}</button>
          </div>
        </div>
        <div class="hero-section__image-wrap animate-fade-in">
          <img src="https://images.unsplash.com/photo-1545241047-6083a3684587?w=700&h=900&fit=crop" alt="${l==='es'?'Planta Premium':'Premium Plant'}" class="hero-section__image">
          <div class="hero-section__badge">
            <span class="hero-section__badge-num">50K+</span>
            <span class="hero-section__badge-label">${l==='es'?'Clientes Felices':'Happy Plant Parents'}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- FEATURES BAR -->
    <div class="features-bar">
      <div class="container features-bar__inner">
        <div class="feature-item"><div class="feature-item__icon">${SVG.truck}</div><div><div class="feature-item__title">${t('feat_shipping_title')}</div><div class="feature-item__desc">${t('feat_shipping_desc')}</div></div></div>
        <div class="feature-item"><div class="feature-item__icon">${SVG.shield}</div><div><div class="feature-item__title">${t('feat_guarantee_title')}</div><div class="feature-item__desc">${t('feat_guarantee_desc')}</div></div></div>
        <div class="feature-item"><div class="feature-item__icon">${SVG.book}</div><div><div class="feature-item__title">${t('feat_guides_title')}</div><div class="feature-item__desc">${t('feat_guides_desc')}</div></div></div>
        <div class="feature-item"><div class="feature-item__icon">${SVG.box}</div><div><div class="feature-item__title">${t('feat_eco_title')}</div><div class="feature-item__desc">${t('feat_eco_desc')}</div></div></div>
      </div>
    </div>

    <!-- CATEGORIES -->
    <section class="section-padding">
      <div class="container">
        <div class="section-header animate-on-scroll animate-fade-up">
          <span class="section-label">${t('label_explore')}</span>
          <h2>${t('title_shop_category')}</h2>
          <p>${t('sub_categories')}</p>
        </div>
        <div class="categories-grid animate-on-scroll animate-fade-up">
          ${PlantData.CATEGORIES.map(c=>`
            <a class="category-card" onclick="nav('shop',{category:'${c.id}'})" style="cursor:pointer">
              <img src="${c.image}" alt="${l==='es'&&c.nameEs?c.nameEs:c.name}" class="category-card__image" loading="lazy">
              <div class="category-card__overlay">
                <h3 class="category-card__name">${l==='es'&&c.nameEs?c.nameEs:c.name}</h3>
                <span class="category-card__count">${c.count} ${t('misc_plants')}</span>
              </div>
            </a>`).join('')}
        </div>
      </div>
    </section>

    <!-- BESTSELLERS -->
    <section class="section-padding" style="background:var(--color-bg-secondary)">
      <div class="container">
        <div class="section-header animate-on-scroll animate-fade-up">
          <span class="section-label">${t('label_popular')}</span>
          <h2>${t('title_bestsellers')}</h2>
          <p>${t('sub_bestsellers')}</p>
        </div>
        <div class="bestsellers__grid">${bestsellers.map(productCard).join('')}</div>
        <div class="bestsellers__more"><button class="btn btn--secondary btn--lg" onclick="nav('shop')">${t('btn_view_all')}</button></div>
      </div>
    </section>

    <!-- NEW ARRIVALS -->
    <section class="section-padding">
      <div class="container">
        <div class="section-header animate-on-scroll animate-fade-up">
          <span class="section-label">${t('label_fresh')}</span>
          <h2>${t('title_new_arrivals')}</h2>
          <p>${t('sub_arrivals')}</p>
        </div>
        <div class="bestsellers__grid">${arrivals.map(productCard).join('')}</div>
      </div>
    </section>

    <!-- PLANT DOCTOR CTA -->
    <section class="section-padding" style="background:linear-gradient(135deg,#2D4F1E 0%,#3D6B4F 100%)">
      <div class="container" style="text-align:center;color:white">
        <span class="section-label" style="color:#A3B18A">${t('label_free_tool')}</span>
        <h2 style="color:white;margin:1rem 0">${t('title_plant_doctor')}</h2>
        <p style="color:rgba(255,255,255,.75);max-width:520px;margin:0 auto 2rem">${t('sub_doctor_home')}</p>
        <button class="btn btn--accent btn--xl" onclick="nav('plant-doctor')">${t('btn_try_doctor')}</button>
      </div>
    </section>

    <!-- NEWSLETTER -->
    <section class="newsletter-section">
      <div class="container">
        <span class="section-label">${t('label_follow')}</span>
        <h2>${t('title_newsletter')}</h2>
        <p>${t('sub_newsletter')}</p>
        <form class="newsletter-section__form" onsubmit="return handleNewsletter(event)">
          <input type="email" class="newsletter-section__input" placeholder="${t('footer_nl_placeholder')}" required>
          <button class="btn btn--primary" type="submit">${t('footer_nl_btn')}</button>
        </form>
      </div>
    </section>
  `;
  initScrollAnimations();
}
window.handleNewsletter = function(e) {
  e.preventDefault();
  App.showToast(t('toast_subscribed'), t('toast_subscribed_sub'), 'success');
  return false;
};

// ═══════════════════════════════════════════
// SHOP VIEW — MARKETPLACE EDITION
// ═══════════════════════════════════════════
function viewShop(app, params) {
  const l = lang();
  const cats = PlantData.CATEGORIES;
  // Read all filter state from params
  const activeCat   = params.category  || 'all';
  const activePrice = params.price     || 'all';
  const activeDiff  = params.diff      || 'all';
  const petOnly     = params.pet       === '1';
  const activeSort  = params.sort      || 'popular';

  // ── Apply filters ──
  let products = PlantData.PRODUCTS;
  if (activeCat !== 'all')   products = products.filter(p => p.tags?.includes(activeCat) || p.category === activeCat);
  if (activePrice !== 'all') {
    products = products.filter(p => {
      if (activePrice === 'u25')  return p.price < 25;
      if (activePrice === '25_50') return p.price >= 25 && p.price < 50;
      if (activePrice === '50_100') return p.price >= 50 && p.price < 100;
      if (activePrice === 'o100') return p.price >= 100;
    });
  }
  if (activeDiff !== 'all')  products = products.filter(p => p.difficulty === activeDiff);
  if (petOnly)               products = products.filter(p => p.petSafe);

  // ── Apply sort ──
  if (activeSort === 'price_low')  products = [...products].sort((a,b) => a.price - b.price);
  if (activeSort === 'price_high') products = [...products].sort((a,b) => b.price - a.price);
  if (activeSort === 'rating')     products = [...products].sort((a,b) => b.rating - a.rating);
  if (activeSort === 'popular')    products = [...products].sort((a,b) => (b.reviews||0) - (a.reviews||0));

  // ── Active filters pill list ──
  const activeFilters = [];
  if (activeCat !== 'all') {
    const c = cats.find(x => x.id === activeCat);
    activeFilters.push({ label: l==='es'&&c?.nameEs ? c.nameEs : (c?.name||activeCat), remove: 'category' });
  }
  if (activePrice !== 'all') {
    const pm = { u25: t('filter_price_u25'), '25_50': t('filter_price_25_50'), '50_100': t('filter_price_50_100'), o100: t('filter_price_o100') };
    activeFilters.push({ label: pm[activePrice]||activePrice, remove: 'price' });
  }
  if (activeDiff !== 'all') {
    const dm = { beginner: t('difficulty_beginner'), intermediate: t('difficulty_intermediate'), expert: t('difficulty_expert') };
    activeFilters.push({ label: dm[activeDiff]||activeDiff, remove: 'diff' });
  }
  if (petOnly) activeFilters.push({ label: t('filter_pet_safe'), remove: 'pet' });

  function removeFilter(key) {
    const np = {...params}; delete np[key]; Router.navigate('shop', np);
  }

  function setFilter(key, val) {
    Router.navigate('shop', {...params, [key]: val, sort: activeSort});
  }

  // ── Sidebar ──
  function sidebarSection(title, content) {
    return `<div class="sf-section"><div class="sf-title">${title}</div>${content}</div>`;
  }
  const catRadios = [`<label class="sf-radio ${activeCat==='all'?'sf-radio--active':''}"><input type="radio" name="cat" onchange="Router.navigate('shop',{...${JSON.stringify(params)},category:'all'})" ${activeCat==='all'?'checked':''}><span>${t('filter_all')}</span></label>`,
    ...cats.map(c => `<label class="sf-radio ${activeCat===c.id?'sf-radio--active':''}"><input type="radio" name="cat" onchange="Router.navigate('shop',{...${JSON.stringify(params)},category:'${c.id}',sort:'${activeSort}'})" ${activeCat===c.id?'checked':''}><span>${l==='es'&&c.nameEs?c.nameEs:c.name}</span></label>`)
  ].join('');
  const priceOpts = [['all',t('filter_all')],['u25',t('filter_price_u25')],['25_50',t('filter_price_25_50')],['50_100',t('filter_price_50_100')],['o100',t('filter_price_o100')]];
  const priceRadios = priceOpts.map(([v,label])=>`<label class="sf-radio ${activePrice===v?'sf-radio--active':''}"><input type="radio" name="price" onchange="Router.navigate('shop',{...${JSON.stringify(params)},price:'${v}',sort:'${activeSort}'})" ${activePrice===v?'checked':''}><span>${label}</span></label>`).join('');
  const diffOpts = [['all',t('filter_all')],['beginner',t('difficulty_beginner')],['intermediate',t('difficulty_intermediate')],['expert',t('difficulty_expert')]];
  const diffRadios = diffOpts.map(([v,label])=>`<label class="sf-radio ${activeDiff===v?'sf-radio--active':''}"><input type="radio" name="diff" onchange="Router.navigate('shop',{...${JSON.stringify(params)},diff:'${v}',sort:'${activeSort}'})" ${activeDiff===v?'checked':''}><span>${label}</span></label>`).join('');

  const sidebar = `
    <aside class="shop-sidebar" id="shopSidebar">
      <div class="sf-header">
        <span class="sf-header__title">${t('filter_show')}</span>
        ${activeFilters.length ? `<button class="sf-clear" onclick="Router.navigate('shop',{sort:'${activeSort}'})">${t('filter_clear')}</button>` : ''}
      </div>
      ${sidebarSection(t('nav_categories'), catRadios)}
      ${sidebarSection(t('filter_price'), priceRadios)}
      ${sidebarSection(t('filter_difficulty'), diffRadios)}
      <div class="sf-section">
        <label class="sf-toggle">
          <input type="checkbox" ${petOnly?'checked':''} onchange="Router.navigate('shop',{...${JSON.stringify(params)},pet:this.checked?'1':'0',sort:'${activeSort}'})">
          <span class="sf-toggle__track"></span>
          <span>${t('filter_pet_safe')}</span>
        </label>
      </div>
    </aside>`;

  app.innerHTML = `
    <div class="shop-page">
      <div class="shop-hero" style="background:linear-gradient(135deg,var(--color-bg-dark),var(--color-primary-dark))">
        <div class="container" style="text-align:center;padding:3.5rem 0 2.5rem;color:white">
          <h1 style="color:white;margin-bottom:.5rem">${t('shop_title')}</h1>
          <p style="color:rgba(255,255,255,.7)">${t('sub_categories')}</p>
        </div>
      </div>

      <!-- Mobile filter trigger -->
      <div class="shop-mobile-bar container">
        <button class="btn btn--secondary btn--sm" id="mobileFilterBtn" onclick="toggleMobileFilters()">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="20" y2="12"/><line x1="12" y1="18" x2="20" y2="18"/></svg>
          ${t('filter_show')} ${activeFilters.length ? `<span class="filter-count-badge">${activeFilters.length}</span>` : ''}
        </button>
        <div class="shop-sort-wrap">
          <label class="sort-label">${t('sort_label')}:</label>
          <select class="sort-select" onchange="Router.navigate('shop',{...${JSON.stringify(params)},sort:this.value})">
            <option value="popular" ${activeSort==='popular'?'selected':''}>${t('sort_popular')}</option>
            <option value="price_low" ${activeSort==='price_low'?'selected':''}>${t('sort_price_low')}</option>
            <option value="price_high" ${activeSort==='price_high'?'selected':''}>${t('sort_price_high')}</option>
            <option value="rating" ${activeSort==='rating'?'selected':''}>${t('sort_rating')}</option>
          </select>
        </div>
      </div>

      <div class="shop-layout container">
        ${sidebar}

        <div class="shop-main">
          <!-- Active filter pills -->
          ${activeFilters.length ? `<div class="active-filters">
            ${activeFilters.map(f=>`<span class="active-filter-pill">${f.label} <button onclick="(function(){var p=${JSON.stringify(params)};delete p['${f.remove}'];Router.navigate('shop',p);})()" aria-label="Remove">✕</button></span>`).join('')}
            <button class="sf-clear" onclick="Router.navigate('shop',{sort:'${activeSort}'})">${t('filter_clear')}</button>
          </div>` : ''}

          <!-- Result count + desktop sort -->
          <div class="shop-toolbar">
            <span class="result-count">${t('shop_showing')} <strong>${products.length}</strong> ${t('shop_plants')}</span>
            <div class="shop-sort-wrap desktop-only">
              <label class="sort-label">${t('sort_label')}:</label>
              <select class="sort-select" onchange="Router.navigate('shop',{...${JSON.stringify(params)},sort:this.value})">
                <option value="popular" ${activeSort==='popular'?'selected':''}>${t('sort_popular')}</option>
                <option value="price_low" ${activeSort==='price_low'?'selected':''}>${t('sort_price_low')}</option>
                <option value="price_high" ${activeSort==='price_high'?'selected':''}>${t('sort_price_high')}</option>
                <option value="rating" ${activeSort==='rating'?'selected':''}>${t('sort_rating')}</option>
              </select>
            </div>
          </div>

          <!-- Product Grid -->
          <div class="shop-dense-grid" id="shopGrid">
            ${products.length ? products.map(p=>productCard(p)).join('') : `<div class="shop-empty"><h3>${t('shop_no_results_title')}</h3><p>${t('shop_no_results_text')}</p></div>`}
          </div>
        </div>
      </div>

      <!-- Mobile filter drawer (bottom sheet) -->
      <div class="filter-drawer-overlay" id="filterOverlay" onclick="toggleMobileFilters(false)"></div>
      <div class="filter-drawer" id="filterDrawer">
        <div class="filter-drawer__handle"></div>
        <div class="filter-drawer__header">
          <strong>${t('filter_show')}</strong>
          <button class="filter-drawer__close" onclick="toggleMobileFilters(false)">${t('aria_close')}</button>
        </div>
        <div class="filter-drawer__body">
          ${sidebarSection(t('nav_categories'), catRadios)}
          ${sidebarSection(t('filter_price'), priceRadios)}
          ${sidebarSection(t('filter_difficulty'), diffRadios)}
          <div class="sf-section">
            <label class="sf-toggle">
              <input type="checkbox" ${petOnly?'checked':''} onchange="Router.navigate('shop',{...${JSON.stringify(params)},pet:this.checked?'1':'0',sort:'${activeSort}'})">
              <span class="sf-toggle__track"></span>
              <span>${t('filter_pet_safe')}</span>
            </label>
          </div>
        </div>
        <div class="filter-drawer__footer">
          <button class="btn btn--primary btn--full" onclick="toggleMobileFilters(false)">${t('filter_results').replace('{n}', products.length)}</button>
        </div>
      </div>
    </div>`;

  initScrollAnimations();
}

window.toggleMobileFilters = function(forceClose) {
  const drawer  = document.getElementById('filterDrawer');
  const overlay = document.getElementById('filterOverlay');
  if (!drawer) return;
  const isOpen = drawer.classList.contains('filter-drawer--open');
  const shouldOpen = forceClose === false ? false : !isOpen;
  drawer.classList.toggle('filter-drawer--open', shouldOpen);
  overlay.classList.toggle('filter-overlay--open', shouldOpen);
  document.body.style.overflow = shouldOpen ? 'hidden' : '';
};

// ═══════════════════════════════════════════
// HOME VIEW
// ═══════════════════════════════════════════
function viewHome(app) {
  const products = PlantData.PRODUCTS;
  const bestsellers = products.filter(p=>p.reviews>100).slice(0,4);
  const arrivals = products.filter(p=>p.badge==='new'||p.id>8).slice(0,6);
  const l = lang();

  app.innerHTML = `
    <!-- HERO -->
    <section class="hero-section">
      <div class="hero-section__bg"></div>
      <div class="container hero-section__inner">
        <div class="hero-section__content">
          <span class="hero-section__label animate-fade-up">${t('hero_label')}</span>
          <h1 class="hero-section__title animate-fade-up">${l==='es'?'Tu Paraíso<br><em>Natural</em>':'Your Natural<br><em>Paradise</em>'}</h1>
          <p class="hero-section__sub animate-fade-up">${l==='es'?'Descubre plantas premium cuidadas a mano, entregadas directamente con garantía de salud de 30 días.':'Discover premium hand-curated plants, delivered directly with a 30-day health guarantee.'}</p>
          <div class="hero-section__cta animate-fade-up">
            <button class="btn btn--primary btn--xl" onclick="nav('shop')">${t('btn_shop_now')}</button>
            <button class="btn btn--ghost btn--lg" onclick="nav('plant-care')">${t('hero_cta_care')}</button>
          </div>
        </div>
        <div class="hero-section__image-wrap animate-fade-in">
          <img src="https://images.unsplash.com/photo-1545241047-6083a3684587?w=700&h=900&fit=crop" alt="${l==='es'?'Planta Premium':'Premium Plant'}" class="hero-section__image">
          <div class="hero-section__badge">
            <span class="hero-section__badge-num">50K+</span>
            <span class="hero-section__badge-label">${l==='es'?'Clientes Felices':'Happy Plant Parents'}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- FEATURES BAR -->
    <div class="features-bar">
      <div class="container features-bar__inner">
        <div class="feature-item"><div class="feature-item__icon">${SVG.truck}</div><div><div class="feature-item__title">${t('feat_shipping_title')}</div><div class="feature-item__desc">${t('feat_shipping_desc')}</div></div></div>
        <div class="feature-item"><div class="feature-item__icon">${SVG.shield}</div><div><div class="feature-item__title">${t('feat_guarantee_title')}</div><div class="feature-item__desc">${t('feat_guarantee_desc')}</div></div></div>
        <div class="feature-item"><div class="feature-item__icon">${SVG.book}</div><div><div class="feature-item__title">${t('feat_guides_title')}</div><div class="feature-item__desc">${t('feat_guides_desc')}</div></div></div>
        <div class="feature-item"><div class="feature-item__icon">${SVG.box}</div><div><div class="feature-item__title">${t('feat_eco_title')}</div><div class="feature-item__desc">${t('feat_eco_desc')}</div></div></div>
      </div>
    </div>

    <!-- CATEGORIES -->
    <section class="section-padding">
      <div class="container">
        <div class="section-header animate-on-scroll animate-fade-up">
          <span class="section-label">${t('label_explore')}</span>
          <h2>${t('title_shop_category')}</h2>
          <p>${t('sub_categories')}</p>
        </div>
        <div class="categories-grid animate-on-scroll animate-fade-up">
          ${PlantData.CATEGORIES.map(c=>`
            <a class="category-card" onclick="nav('shop',{category:'${c.id}'})" style="cursor:pointer">
              <img src="${c.image}" alt="${l==='es'&&c.nameEs?c.nameEs:c.name}" class="category-card__image" loading="lazy">
              <div class="category-card__overlay">
                <h3 class="category-card__name">${l==='es'&&c.nameEs?c.nameEs:c.name}</h3>
                <span class="category-card__count">${c.count} ${t('misc_plants')}</span>
              </div>
            </a>`).join('')}
        </div>
      </div>
    </section>

    <!-- BESTSELLERS -->
    <section class="section-padding" style="background:var(--color-bg-secondary)">
      <div class="container">
        <div class="section-header animate-on-scroll animate-fade-up">
          <span class="section-label">${t('label_popular')}</span>
          <h2>${t('title_bestsellers')}</h2>
          <p>${t('sub_bestsellers')}</p>
        </div>
        <div class="bestsellers__grid">${bestsellers.map(productCard).join('')}</div>
        <div class="bestsellers__more"><button class="btn btn--secondary btn--lg" onclick="nav('shop')">${t('btn_view_all')}</button></div>
      </div>
    </section>

    <!-- NEW ARRIVALS -->
    <section class="section-padding">
      <div class="container">
        <div class="section-header animate-on-scroll animate-fade-up">
          <span class="section-label">${t('label_fresh')}</span>
          <h2>${t('title_new_arrivals')}</h2>
          <p>${t('sub_arrivals')}</p>
        </div>
        <div class="bestsellers__grid">${arrivals.map(productCard).join('')}</div>
      </div>
    </section>

    <!-- PLANT DOCTOR CTA -->
    <section class="section-padding" style="background:linear-gradient(135deg,#2D4F1E 0%,#3D6B4F 100%)">
      <div class="container" style="text-align:center;color:white">
        <span class="section-label" style="color:#A3B18A">${t('label_free_tool')}</span>
        <h2 style="color:white;margin:1rem 0">${t('title_plant_doctor')}</h2>
        <p style="color:rgba(255,255,255,.75);max-width:520px;margin:0 auto 2rem">${t('sub_doctor_home')}</p>
        <button class="btn btn--accent btn--xl" onclick="nav('plant-doctor')">${t('btn_try_doctor')}</button>
      </div>
    </section>

    <!-- NEWSLETTER -->
    <section class="newsletter-section">
      <div class="container">
        <span class="section-label">${t('label_follow')}</span>
        <h2>${t('title_newsletter')}</h2>
        <p>${t('sub_newsletter')}</p>
        <form class="newsletter-section__form" onsubmit="return handleNewsletter(event)">
          <input type="email" class="newsletter-section__input" placeholder="${t('footer_nl_placeholder')}" required>
          <button class="btn btn--primary" type="submit">${t('footer_nl_btn')}</button>
        </form>
      </div>
    </section>
  `;
  initScrollAnimations();
}
window.handleNewsletter = function(e) {
  e.preventDefault();
  App.showToast(t('toast_subscribed'), t('toast_subscribed_sub'), 'success');
  return false;
};

// ═══════════════════════════════════════════
// SHOP VIEW
// ═══════════════════════════════════════════
function viewShop(app, params) {
  const l = lang();
  const cats = PlantData.CATEGORIES;
  const activeCat = params.category || 'all';
  let filtered = PlantData.PRODUCTS;
  if(activeCat !== 'all') filtered = filtered.filter(p=>p.tags&&p.tags.includes(activeCat)||p.category===activeCat);

  app.innerHTML = `
    <div class="shop-page">
      <div class="page-hero" style="background:linear-gradient(135deg,var(--color-bg-dark),var(--color-primary-dark))">
        <div class="container" style="text-align:center;padding:4rem 0;color:white">
          <h1 style="color:white">${t('shop_title')}</h1>
          <p style="color:rgba(255,255,255,.7)">${t('sub_categories')}</p>
        </div>
      </div>
      <div class="container" style="padding-top:2rem;padding-bottom:4rem">
        <!-- Category Filter Pills -->
        <div class="shop-filter-pills" style="display:flex;gap:.75rem;flex-wrap:wrap;margin-bottom:2rem">
          <button class="btn ${activeCat==='all'?'btn--primary':'btn--secondary'} btn--sm" onclick="nav('shop')">
            ${l==='es'?'Todos':'All Plants'}
          </button>
          ${cats.map(c=>`
            <button class="btn ${activeCat===c.id?'btn--primary':'btn--secondary'} btn--sm" onclick="nav('shop',{category:'${c.id}'})">
              ${l==='es'&&c.nameEs?c.nameEs:c.name}
            </button>`).join('')}
        </div>
        <div style="margin-bottom:1.5rem;color:var(--color-text-muted);font-size:.875rem">
          ${t('shop_showing')} <strong>${filtered.length}</strong> ${t('shop_plants')}
        </div>
        <div class="bestsellers__grid" id="shopGrid">
          ${filtered.length ? filtered.map(productCard).join('') : `<div style="grid-column:1/-1;text-align:center;padding:4rem;color:var(--color-text-muted)"><h3>${t('shop_no_results_title')}</h3><p>${t('shop_no_results_text')}</p></div>`}
        </div>
      </div>
    </div>`;
  initScrollAnimations();
}
