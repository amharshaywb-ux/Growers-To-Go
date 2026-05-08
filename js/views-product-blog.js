// ═══════════════════════════════════════════
// VIEWS — Product, Blog, Plant Doctor, Plant Care
// ═══════════════════════════════════════════

// ── PRODUCT DETAIL VIEW ──
function viewProduct(app, params) {
  const pid = parseInt(params.id) || 1;
  const p = PlantData.PRODUCTS.find(x=>x.id===pid) || PlantData.PRODUCTS[0];
  const l = lang();
  const name = l==='es'&&p.nameEs ? p.nameEs : p.name;
  const desc = l==='es'&&p.descriptionEs ? p.descriptionEs : p.description;
  const related = PlantData.PRODUCTS.filter(x=>x.id!==pid&&(x.category===p.category||x.tags?.some(t=>p.tags?.includes(t)))).slice(0,4);

  app.innerHTML = `
    <div class="container" style="padding-top:calc(var(--header-height) + 2rem);padding-bottom:4rem">
      <nav style="font-size:.85rem;color:var(--color-text-muted);margin-bottom:2rem">
        <a onclick="nav('home')" style="cursor:pointer;color:var(--color-text-muted)">${t('breadcrumb_home')}</a> /
        <a onclick="nav('shop')" style="cursor:pointer;color:var(--color-text-muted)">${t('shop_title')}</a> /
        <span>${name}</span>
      </nav>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:3rem;align-items:start">
        <div>
          <div style="border-radius:var(--radius-2xl);overflow:hidden;aspect-ratio:4/5;background:var(--color-bg-secondary)">
            <img src="${p.image}" alt="${name}" style="width:100%;height:100%;object-fit:cover">
          </div>
          ${p.images&&p.images.length>1?`
          <div style="display:flex;gap:.75rem;margin-top:1rem">
            ${p.images.slice(0,4).map(img=>`<div style="width:80px;height:80px;border-radius:var(--radius-md);overflow:hidden;cursor:pointer;border:2px solid var(--color-border)" onclick="this.parentElement.parentElement.querySelector('img').src='${img}'"><img src="${img}" style="width:100%;height:100%;object-fit:cover"></div>`).join('')}
          </div>`:''}
        </div>
        <div style="padding-top:1rem">
          <div style="display:flex;gap:.5rem;margin-bottom:.75rem">
            ${p.badge?`<span class="badge badge--${p.badge==='sale'?'error':p.badge==='new'?'primary':'warning'}">${p.badge.toUpperCase()}</span>`:''}
            ${p.petSafe?`<span class="badge badge--success">${t('shop_pet_safe')}</span>`:''}
          </div>
          <h1 style="font-size:var(--text-4xl);margin-bottom:.25rem">${name}</h1>
          <div style="font-size:.85rem;color:var(--color-text-muted);font-style:italic;margin-bottom:1rem">${p.scientific}</div>
          <div style="display:flex;align-items:center;gap:.5rem;margin-bottom:1.5rem;color:var(--color-accent)">
            ${stars(p.rating)} <span style="color:var(--color-text-muted);font-size:.85rem">${p.rating} (${p.reviews} ${t('product_reviews')})</span>
          </div>
          <div style="font-size:var(--text-3xl);font-weight:700;color:var(--color-primary-dark);font-family:var(--font-mono);margin-bottom:1.5rem">
            ${price(p.price)} ${p.oldPrice?`<span style="font-size:var(--text-xl);color:var(--color-text-light);text-decoration:line-through">${price(p.oldPrice)}</span>`:''}
          </div>
          <p style="color:var(--color-text-muted);margin-bottom:2rem;line-height:1.75">${desc}</p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:.75rem;background:var(--color-bg-secondary);padding:1.25rem;border-radius:var(--radius-xl);margin-bottom:2rem">
            <div><div style="font-size:.75rem;text-transform:uppercase;letter-spacing:.08em;color:var(--color-text-muted);margin-bottom:.25rem">${t('care_water')}</div><strong>${p.care?.water||'-'}</strong></div>
            <div><div style="font-size:.75rem;text-transform:uppercase;letter-spacing:.08em;color:var(--color-text-muted);margin-bottom:.25rem">${t('care_light')}</div><strong>${p.care?.light||'-'}</strong></div>
            <div><div style="font-size:.75rem;text-transform:uppercase;letter-spacing:.08em;color:var(--color-text-muted);margin-bottom:.25rem">${t('care_humidity')}</div><strong>${p.care?.humidity||'-'}</strong></div>
            <div><div style="font-size:.75rem;text-transform:uppercase;letter-spacing:.08em;color:var(--color-text-muted);margin-bottom:.25rem">${t('product_max_height')}</div><strong>${p.care?.maxHeight||'-'}</strong></div>
          </div>
          <div style="display:flex;gap:1rem">
            <button class="btn btn--primary btn--xl" onclick="Cart.add(${p.id})" style="flex:1">${SVG.cart} ${t('btn_add_cart')}</button>
          </div>
          <p style="font-size:.8rem;color:var(--color-text-muted);margin-top:1rem">${t('product_tax')}</p>
        </div>
      </div>
      ${related.length?`
      <div style="margin-top:4rem">
        <h3 style="margin-bottom:2rem">${t('title_related')}</h3>
        <div class="bestsellers__grid">${related.map(productCard).join('')}</div>
      </div>`:''}
    </div>`;
}

// ── BLOG VIEW ──
const ARTICLES = [
  {id:1,cat:'care',title:'The Complete Monstera Deliciosa Care Guide',titleEs:'Guía Completa de la Monstera Deliciosa',excerpt:'Master watering, light, humidity, and propagation for the most popular houseplant.',excerptEs:'Domina el riego, luz, humedad y propagación de la planta más popular.',img:'https://images.unsplash.com/photo-1545241047-6083a3684587?w=700&h=450&fit=crop',date:'Mar 10, 2025',mins:12},
  {id:2,cat:'care',title:'How to Water Your Plants Correctly',titleEs:'Cómo Regar tus Plantas Correctamente',excerpt:'Overwatering is the #1 plant killer. Learn the finger test and drainage best practices.',excerptEs:'El exceso de riego es la causa #1 de muerte de plantas.',img:'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=700&h=450&fit=crop',date:'Mar 8, 2025',mins:6},
  {id:3,cat:'disease',title:'Yellow Leaves: Causes and Solutions',titleEs:'Hojas Amarillas: Causas y Soluciones',excerpt:'Yellowing leaves can mean 6 different things. Break down each cause with clear fixes.',excerptEs:'El amarillamiento puede significar 6 cosas distintas. Soluciones claras.',img:'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=700&h=450&fit=crop',date:'Mar 5, 2025',mins:8},
  {id:4,cat:'species',title:'Snake Plant: The Indestructible Houseplant',titleEs:'Lengua de Suegra: La Planta Indestructible',excerpt:'Discover why Dracaena trifasciata thrives on neglect and purifies air at night.',excerptEs:'Por qué la Dracaena trifasciata prospera con poca atención y purifica el aire.',img:'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=700&h=450&fit=crop',date:'Mar 1, 2025',mins:5},
  {id:5,cat:'seasonal',title:'Spring Plant Care: Ready for Growing Season',titleEs:'Cuidado Primaveral: Prepárate para la Temporada',excerpt:'Spring is the best time to repot, fertilize and propagate. Your complete checklist.',excerptEs:'La primavera es el mejor momento para transplantar y fertilizar.',img:'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=700&h=450&fit=crop',date:'Feb 28, 2025',mins:7},
  {id:6,cat:'disease',title:'How to Identify and Treat Root Rot',titleEs:'Cómo Identificar y Tratar la Pudrición de Raíces',excerpt:'Root rot is silent but devastating. Learn early signs and how to save your plant.',excerptEs:'La pudrición de raíces es silenciosa pero devastadora.',img:'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=700&h=450&fit=crop',date:'Feb 25, 2025',mins:10},
  {id:7,cat:'species',title:'Fiddle Leaf Fig: Beauty and Care',titleEs:'Higuera Lira: Belleza y Cuidado',excerpt:'The Fiddle Leaf Fig is stunning but demanding. Complete guide from light to shock recovery.',excerptEs:'La Ficus lyrata es preciosa pero exigente. Guía completa.',img:'https://images.unsplash.com/photo-1637967886160-fd78dc3ce3f5?w=700&h=450&fit=crop',date:'Feb 20, 2025',mins:9},
  {id:8,cat:'care',title:'The Right Fertilizer for Every Plant Type',titleEs:'El Fertilizante Correcto para Cada Tipo de Planta',excerpt:'NPK ratios, organic vs synthetic — demystifying plant fertilizers.',excerptEs:'Relaciones NPK, orgánico vs sintético — desmitificando los fertilizantes.',img:'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?w=700&h=450&fit=crop',date:'Feb 15, 2025',mins:8},
  {id:9,cat:'seasonal',title:'Winter Plant Care: Keeping Plants Alive',titleEs:'Cuidado Invernal: Mantén tus Plantas Vivas',excerpt:'Reduced light, dry heating air and cold drafts stress your plants in winter.',excerptEs:'Menos luz, aire seco y corrientes frías estresan tus plantas en invierno.',img:'https://images.unsplash.com/photo-1604762524889-3e2fcc145683?w=700&h=450&fit=crop',date:'Feb 10, 2025',mins:6},
];

const CAT_LABELS_EN = {care:'Care Guide',disease:'Plant Disease',species:'Species Profile',seasonal:'Seasonal Tip'};
const CAT_LABELS_ES = {care:'Guía de Cuidado',disease:'Enfermedad',species:'Perfil de Especie',seasonal:'Consejo de Temporada'};

function viewBlog(app, params) {
  const l = lang();
  const active = params.cat || 'all';
  const filtered = active==='all' ? ARTICLES : ARTICLES.filter(a=>a.cat===active);
  const [featured, ...rest] = filtered;

  app.innerHTML = `
    <div class="blog-hero" style="margin-top:var(--header-height)">
      <div class="container blog-hero__inner">
        <div class="blog-hero__badge">${t('blog_badge')}</div>
        <h1>${t('blog_title')}</h1>
        <p class="blog-hero__desc">${t('blog_desc')}</p>
      </div>
    </div>
    <div class="blog-categories">
      <div class="container"><div class="blog-categories__inner">
        ${['all','care','disease','species','seasonal'].map(cat=>`
          <button class="blog-cat-btn ${active===cat?'active':''}" onclick="nav('blog',{cat:'${cat}'})">
            ${l==='es'?{all:'Todos',care:'Cuidado',disease:'Enfermedades',species:'Especies',seasonal:'Temporada'}[cat]:{all:'All Articles',care:'Care Guides',disease:'Plant Diseases',species:'Species Profiles',seasonal:'Seasonal Tips'}[cat]}
          </button>`).join('')}
      </div></div>
    </div>
    <div class="main-content" style="padding-top:0">
      <div class="container">
        ${featured?`
        <div class="blog-featured animate-on-scroll animate-fade-up" style="margin:3rem 0 2rem">
          <div class="featured-article">
            <div class="featured-article__image-wrap"><img src="${featured.img}" alt="${l==='es'?featured.titleEs:featured.title}" class="featured-article__image" loading="lazy"><div class="featured-article__tag">${l==='es'?CAT_LABELS_ES[featured.cat]:CAT_LABELS_EN[featured.cat]}</div></div>
            <div class="featured-article__content">
              <div class="featured-article__label">${t('blog_featured')}</div>
              <h2 class="featured-article__title">${l==='es'?featured.titleEs:featured.title}</h2>
              <p class="featured-article__excerpt">${l==='es'?featured.excerptEs:featured.excerpt}</p>
              <div class="featured-article__meta"><span>${featured.date}</span><span>·</span><span>${featured.mins} min</span></div>
              <span class="featured-article__read-more">${t('blog_read_more')} ${SVG.arrow_right}</span>
            </div>
          </div>
        </div>`:''}
        <div class="blog-grid">${rest.map(a=>`
          <div class="article-card">
            <div class="article-card__image-wrap"><img src="${a.img}" alt="${l==='es'?a.titleEs:a.title}" class="article-card__image" loading="lazy"><span class="article-card__tag article-card__tag--${a.cat}">${l==='es'?CAT_LABELS_ES[a.cat]:CAT_LABELS_EN[a.cat]}</span></div>
            <div class="article-card__content">
              <h3 class="article-card__title">${l==='es'?a.titleEs:a.title}</h3>
              <p class="article-card__excerpt">${l==='es'?a.excerptEs:a.excerpt}</p>
              <div class="article-card__footer"><span class="article-card__date">${a.date}</span><span class="article-card__reading">${a.mins} min</span></div>
            </div>
          </div>`).join('')}
        </div>
        <div style="height:4rem"></div>
      </div>
    </div>`;
  initScrollAnimations();
}
