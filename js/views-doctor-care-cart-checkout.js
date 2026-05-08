// ═══════════════════════════════════════════
// VIEWS — Plant Doctor, Plant Care, Cart, Checkout
// ═══════════════════════════════════════════

// ── PLANT DOCTOR VIEW ──
function viewPlantDoctor(app) {
  const l = lang();
  app.innerHTML = `
    <div class="pd-hero" style="margin-top:var(--header-height);background:linear-gradient(135deg,#1a2d14,#2D4F1E,#3d6b4f);padding:5rem 0;text-align:center;color:#fff">
      <div class="container">
        <span class="hero-section__label" style="color:#A3B18A">${t('doctor_badge')}</span>
        <h1 style="color:#fff;margin:.75rem 0">${t('title_ai_doctor')}</h1>
        <p style="color:rgba(255,255,255,.75);max-width:560px;margin:0 auto">${t('pd_subtitle')}</p>
      </div>
    </div>
    <section class="main-content section-padding">
      <div class="container" style="max-width:760px">
        <div id="pdUpload" class="pd-upload-zone animate-on-scroll animate-fade-up">
          <div class="pd-upload-icon">${SVG.leaf}</div>
          <h3>${t('doctor_upload_title')}</h3>
          <p style="color:var(--color-text-muted)">${t('doctor_upload_text')}</p>
          <p style="font-size:.8rem;color:var(--color-text-light)">${t('doctor_formats')}</p>
          <input type="file" accept="image/*" id="pdFileInput" style="display:none" onchange="handlePlantPhoto(event)">
          <button class="btn btn--primary btn--lg" style="margin-top:1rem" onclick="document.getElementById('pdFileInput').click()">${t('doctor_upload_btn')}</button>
        </div>
        <div id="pdPreview" style="display:none;margin-top:2rem;text-align:center">
          <img id="pdImg" style="max-width:100%;border-radius:var(--radius-2xl);max-height:400px;object-fit:contain">
          <div style="margin-top:1.5rem;display:flex;gap:1rem;justify-content:center">
            <button class="btn btn--secondary" onclick="document.getElementById('pdFileInput').click()">${t('doctor_change_photo')}</button>
            <button class="btn btn--primary" id="pdAnalyzeBtn" onclick="analyzePlant()">${t('doctor_analyze_btn')}</button>
          </div>
        </div>
        <div id="pdAnalyzing" style="display:none;text-align:center;padding:3rem">
          <div class="pd-spinner"></div>
          <p style="margin-top:1.5rem;font-size:1.1rem;color:var(--color-text-muted)">${t('doctor_analyzing')}</p>
          <div id="pdStep" style="font-size:.85rem;color:var(--color-text-light);margin-top:.5rem">${t('doctor_step_scan')}</div>
        </div>
        <div id="pdResult" style="display:none;margin-top:2rem"></div>
      </div>
    </section>
    <!-- How It Works -->
    <section class="section-padding" style="background:var(--color-bg-secondary)">
      <div class="container">
        <div class="section-header"><span class="section-label">${t('label_how_it_works')}</span><h2>${t('title_how_it_works')}</h2></div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2rem;margin-top:3rem">
          ${[[1,t('how_step1_title'),t('how_step1_desc')],[2,t('how_step2_title'),t('how_step2_desc')],[3,t('how_step3_title'),t('how_step3_desc')]].map(([n,title,desc])=>`
          <div style="text-align:center;padding:2rem;background:var(--color-bg-card);border-radius:var(--radius-2xl);box-shadow:var(--shadow-card)">
            <div style="width:52px;height:52px;border-radius:var(--radius-full);background:var(--color-primary);color:#fff;display:flex;align-items:center;justify-content:center;font-family:var(--font-mono);font-size:1.25rem;font-weight:700;margin:0 auto 1.25rem">${n}</div>
            <h4>${title}</h4><p>${desc}</p>
          </div>`).join('')}
        </div>
      </div>
    </section>`;

  initScrollAnimations();
}

window.handlePlantPhoto = function(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    document.getElementById('pdImg').src = ev.target.result;
    document.getElementById('pdUpload').style.display = 'none';
    document.getElementById('pdPreview').style.display = 'block';
    document.getElementById('pdResult').style.display = 'none';
  };
  reader.readAsDataURL(file);
};

window.analyzePlant = async function() {
  const img = document.getElementById('pdImg');
  if (!img.src) return;
  document.getElementById('pdPreview').style.display = 'none';
  document.getElementById('pdAnalyzing').style.display = 'block';
  const steps = [t('doctor_step_scan'),t('doctor_step_color'),t('doctor_step_disease'),t('doctor_step_care')];
  let si = 0;
  const stepEl = document.getElementById('pdStep');
  const stepTimer = setInterval(()=>{ if(si<steps.length-1){si++;stepEl.textContent=steps[si];} else clearInterval(stepTimer); },1200);

  try {
    const blob = await (await fetch(img.src)).blob();
    const form = new FormData();
    form.append('images', blob, 'plant.jpg');
    form.append('organs', 'leaf');
    const res = await fetch('https://my-api.plantnet.org/v2/identify/all?api-key=2b10ZSj6yySZzPNkMemTfDOF&include-related-images=false', {method:'POST',body:form});
    clearInterval(stepTimer);
    document.getElementById('pdAnalyzing').style.display = 'none';
    if (!res.ok) throw new Error('API error');
    const data = await res.json();
    const best = data.results?.[0];
    if (!best) throw new Error('No results');
    const name = best.species?.scientificNameWithoutAuthor || 'Unknown Plant';
    const common = best.species?.commonNames?.[0] || '';
    const score = Math.round((best.score||0)*100);
    const family = best.species?.family?.scientificNameWithoutAuthor || '';
    document.getElementById('pdResult').style.display = 'block';
    document.getElementById('pdResult').innerHTML = `
      <div style="background:var(--color-bg-card);border-radius:var(--radius-2xl);padding:2rem;box-shadow:var(--shadow-card)">
        <div style="display:flex;align-items:center;gap:1rem;margin-bottom:1.5rem">
          ${SVG.leaf}
          <div><h3 style="margin:0">${name}</h3>${common?`<div style="color:var(--color-text-muted);font-size:.9rem">${common}</div>`:''}</div>
          <span class="badge badge--${score>70?'success':score>40?'warning':'error'}" style="margin-left:auto">${score}% ${lang()==='es'?'coincidencia':'match'}</span>
        </div>
        ${family?`<div style="margin-bottom:.75rem"><strong>${lang()==='es'?'Familia':'Family'}:</strong> ${family}</div>`:''}
        <button class="btn btn--secondary btn--sm" onclick="document.getElementById('pdFileInput').click();document.getElementById('pdResult').style.display='none';document.getElementById('pdUpload').style.display='block'">${t('pd_upload_another')}</button>
      </div>`;
  } catch(err) {
    clearInterval(stepTimer);
    document.getElementById('pdAnalyzing').style.display = 'none';
    document.getElementById('pdResult').style.display = 'block';
    document.getElementById('pdResult').innerHTML = `<div style="background:var(--color-bg-card);border-radius:var(--radius-2xl);padding:2rem;box-shadow:var(--shadow-card);text-align:center"><p style="color:var(--color-error)">${t('pd_error')}</p><button class="btn btn--secondary btn--sm" onclick="document.getElementById('pdUpload').style.display='block';document.getElementById('pdResult').style.display='none'">${t('pd_upload_another')}</button></div>`;
  }
};

// ── PLANT CARE VIEW ──
const CARE_ARTICLES = [
  {key:'water',img:'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600&h=400&fit=crop'},
  {key:'light',img:'https://images.unsplash.com/photo-1545241047-6083a3684587?w=600&h=400&fit=crop'},
  {key:'repot',img:'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=400&fit=crop'},
  {key:'air',img:'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=600&h=400&fit=crop'},
  {key:'pet',img:'https://images.unsplash.com/photo-1453904300235-0f2f60b15b5d?w=600&h=400&fit=crop'},
  {key:'disease',img:'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=600&h=400&fit=crop'},
];

function viewPlantCare(app) {
  app.innerHTML = `
    <div style="background:linear-gradient(135deg,var(--color-bg-dark),var(--color-primary-dark));padding:5rem 0;text-align:center;color:white;margin-top:var(--header-height)">
      <div class="container">
        <span class="section-label" style="color:#A3B18A">${t('label_explore')}</span>
        <h1 style="color:white;margin:.75rem 0">${t('title_care_guide')}</h1>
        <p style="color:rgba(255,255,255,.75);max-width:520px;margin:0 auto">${t('sub_care')}</p>
      </div>
    </div>
    <section class="section-padding">
      <div class="container">
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:2rem">
          ${CARE_ARTICLES.map(a=>`
            <div style="background:var(--color-bg-card);border-radius:var(--radius-2xl);overflow:hidden;box-shadow:var(--shadow-card);transition:transform .25s,box-shadow .25s" onmouseover="this.style.transform='translateY(-6px)';this.style.boxShadow='var(--shadow-lg)'" onmouseout="this.style.transform='';this.style.boxShadow='var(--shadow-card)'">
              <div style="aspect-ratio:3/2;overflow:hidden"><img src="${a.img}" style="width:100%;height:100%;object-fit:cover" loading="lazy"></div>
              <div style="padding:1.75rem">
                <h3 style="margin-bottom:.75rem">${t('pc_'+a.key+'_title')}</h3>
                <p>${t('pc_'+a.key+'_text')}</p>
                <button class="btn btn--secondary btn--sm" style="margin-top:1rem" onclick="nav('blog',{cat:'care'})">${t('btn_read_more')}</button>
              </div>
            </div>`).join('')}
        </div>
      </div>
    </section>`;
  initScrollAnimations();
}

// ── CART VIEW ──
function viewCart(app) {
  const items = JSON.parse(localStorage.getItem('growers-cart')||'[]');
  const subtotal = items.reduce((s,i)=>s+(i.price||0)*(i.qty||1),0);
  const shipping = subtotal>50?0:4.99;

  app.innerHTML = `
    <div class="container" style="padding-top:calc(var(--header-height)+2rem);padding-bottom:4rem">
      <h1 style="margin-bottom:2rem">${t('cart_title')}</h1>
      ${items.length===0?`
        <div style="text-align:center;padding:6rem 0">
          ${SVG.cart}
          <h3 style="margin:1.5rem 0 .75rem">${t('cart_empty_title')}</h3>
          <p style="color:var(--color-text-muted);max-width:400px;margin:0 auto 2rem">${t('cart_empty_text')}</p>
          <button class="btn btn--primary btn--lg" onclick="nav('shop')">${t('btn_start_shopping')}</button>
        </div>`:
        `<div style="display:grid;grid-template-columns:1fr 360px;gap:3rem;align-items:start">
          <div>
            ${items.map(item=>`
              <div style="display:flex;gap:1.5rem;padding:1.5rem 0;border-bottom:1px solid var(--color-border)">
                <img src="${item.image}" alt="${item.name}" style="width:100px;height:100px;border-radius:var(--radius-lg);object-fit:cover">
                <div style="flex:1">
                  <h4 style="margin-bottom:.25rem">${item.name}</h4>
                  <div style="color:var(--color-text-muted);font-size:.875rem;margin-bottom:.75rem">${t('cart_variant')}</div>
                  <div style="display:flex;align-items:center;gap:1rem">
                    <div style="display:flex;align-items:center;border:1.5px solid var(--color-border);border-radius:var(--radius-md)">
                      <button style="width:36px;height:36px;display:flex;align-items:center;justify-content:center;background:none;border:none;cursor:pointer;font-size:1.1rem" onclick="Cart.updateQty(${item.id},-1)">−</button>
                      <span style="min-width:32px;text-align:center">${item.qty||1}</span>
                      <button style="width:36px;height:36px;display:flex;align-items:center;justify-content:center;background:none;border:none;cursor:pointer;font-size:1.1rem" onclick="Cart.updateQty(${item.id},1)">+</button>
                    </div>
                    <button onclick="Cart.remove(${item.id})" style="font-size:.8rem;color:var(--color-error);background:none;border:none;cursor:pointer">${t('aria_remove_item')}</button>
                  </div>
                </div>
                <div style="font-weight:700;font-family:var(--font-mono);white-space:nowrap">${price((item.price||0)*(item.qty||1))}</div>
              </div>`).join('')}
          </div>
          <div style="background:var(--color-bg-card);border-radius:var(--radius-2xl);padding:2rem;box-shadow:var(--shadow-card);position:sticky;top:calc(var(--header-height)+1rem)">
            <h3 style="margin-bottom:1.5rem">${t('cart_order_summary')}</h3>
            <div style="display:flex;justify-content:space-between;margin-bottom:.75rem"><span>${t('cart_subtotal')}</span><strong>${price(subtotal)}</strong></div>
            <div style="display:flex;justify-content:space-between;margin-bottom:1.5rem"><span>${t('cart_shipping')}</span><strong>${shipping===0?t('cart_free'):price(shipping)}</strong></div>
            <div style="display:flex;justify-content:space-between;font-size:1.1rem;font-weight:700;border-top:2px solid var(--color-border);padding-top:1rem;margin-bottom:1.5rem"><span>${t('cart_total')}</span><span style="color:var(--color-primary)">${price(subtotal+shipping)}</span></div>
            <button class="btn btn--primary btn--full btn--lg" onclick="nav('checkout')">${t('btn_checkout')}</button>
            <p style="text-align:center;font-size:.8rem;color:var(--color-text-muted);margin-top:.75rem">${t('cart_secure')}</p>
          </div>
        </div>`}
    </div>`;
}

// ── CHECKOUT VIEW ──
function viewCheckout(app) {
  app.innerHTML = `
    <div class="checkout-header">
      <a onclick="nav('home')" style="cursor:pointer;display:flex;align-items:center;gap:.5rem;font-weight:700;font-size:1.1rem;color:var(--color-primary)">
        ${SVG.leaf} Growers to go <span style="font-size:.75rem;font-weight:400;text-transform:uppercase;letter-spacing:.1em;color:var(--color-text-muted)">✕ ${lang()==='es'?'Pago Seguro':'Secure Checkout'}</span>
      </a>
      <div style="display:flex;align-items:center;gap:.5rem;font-size:.85rem;color:var(--color-text-muted)">${SVG.shield} ${lang()==='es'?'SSL Seguro':'Secure SSL'}</div>
    </div>
    <div class="checkout-steps" id="checkoutSteps">
      <div class="checkout-step active" data-step="1"><div class="checkout-step__num">1</div><span>${t('checkout_step_address')}</span></div>
      <div class="checkout-step__line"></div>
      <div class="checkout-step" data-step="2"><div class="checkout-step__num">2</div><span>${t('checkout_step_payment')}</span></div>
      <div class="checkout-step__line"></div>
      <div class="checkout-step" data-step="3"><div class="checkout-step__num">3</div><span>${t('checkout_step_confirm')}</span></div>
    </div>
    <div class="checkout-body">
      <div class="checkout-main">
        <!-- Step 1: Address -->
        <div id="step1" class="checkout-pane active">
          <div class="checkout-card">
            <div style="display:flex;align-items:center;gap:.75rem;margin-bottom:2rem">
              ${SVG.truck}
              <div><h3 style="margin:0">${t('checkout_delivery_title')}</h3><p style="margin:0;font-size:.875rem;color:var(--color-text-muted)">${t('checkout_delivery_sub')}</p></div>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.25rem">
              <div class="form-group"><label class="form-label">${t('checkout_first_name')}</label><input class="form-input" id="coFname" placeholder="${lang()==='es'?'Ana':'Jane'}"></div>
              <div class="form-group"><label class="form-label">${t('checkout_last_name')}</label><input class="form-input" id="coLname" placeholder="${lang()==='es'?'García':'Smith'}"></div>
              <div class="form-group" style="grid-column:1/-1"><label class="form-label">${t('checkout_email')}</label><input class="form-input" type="email" id="coEmail" placeholder="${lang()==='es'?'tu@ejemplo.com':'jane@example.com'}"></div>
              <div class="form-group" style="grid-column:1/-1"><label class="form-label">${t('checkout_address')}</label><input class="form-input" id="coAddr" placeholder="${lang()==='es'?'Calle Mayor 42':'123 Green Street'}"></div>
              <div class="form-group"><label class="form-label">${t('checkout_city')}</label><input class="form-input" id="coCity" placeholder="${lang()==='es'?'Madrid':'Barcelona'}"></div>
              <div class="form-group"><label class="form-label">${t('checkout_postcode')}</label><input class="form-input" id="coZip" placeholder="28001"></div>
            </div>
            <div style="display:flex;gap:1rem;margin-top:1rem">
              <button class="btn btn--secondary" onclick="nav('cart')">${t('checkout_back_cart')}</button>
              <button class="btn btn--primary btn--xl" style="flex:1" onclick="checkoutNext(2)">${t('checkout_continue_payment')}</button>
            </div>
          </div>
        </div>
        <!-- Step 2: Payment -->
        <div id="step2" class="checkout-pane">
          <div class="checkout-card">
            <div style="display:flex;align-items:center;gap:.75rem;margin-bottom:2rem">
              ${SVG.shield}
              <div><h3 style="margin:0">${t('checkout_payment_title')}</h3><p style="margin:0;font-size:.875rem;color:var(--color-text-muted)">${t('checkout_payment_sub')}</p></div>
            </div>
            <div style="display:flex;flex-direction:column;gap:1rem;margin-bottom:1.5rem">
              <label style="display:flex;align-items:center;gap:1rem;padding:1rem 1.25rem;border:1.5px solid var(--color-primary);border-radius:var(--radius-lg);cursor:pointer;background:var(--color-primary-tint)">
                <input type="radio" name="payment" value="card" checked style="accent-color:var(--color-primary)">
                <span>${t('checkout_pay_card')}</span>
              </label>
              <label style="display:flex;align-items:center;gap:1rem;padding:1rem 1.25rem;border:1.5px solid var(--color-border);border-radius:var(--radius-lg);cursor:pointer">
                <input type="radio" name="payment" value="bank" style="accent-color:var(--color-primary)">
                <span>${t('checkout_pay_bank')}</span>
              </label>
            </div>
            <div id="cardFields" style="display:grid;grid-template-columns:1fr 1fr;gap:1.25rem;margin-bottom:1.5rem">
              <div class="form-group" style="grid-column:1/-1"><label class="form-label">${t('checkout_card_number')}</label><input class="form-input" placeholder="1234 5678 9012 3456"></div>
              <div class="form-group"><label class="form-label">${t('checkout_card_expiry')}</label><input class="form-input" placeholder="MM/YY"></div>
              <div class="form-group"><label class="form-label">CVV</label><input class="form-input" placeholder="123"></div>
              <div class="form-group" style="grid-column:1/-1"><label class="form-label">${t('checkout_card_name')}</label><input class="form-input" placeholder="${lang()==='es'?'ANA GARCIA':'JANE SMITH'}"></div>
            </div>
            <p style="font-size:.78rem;color:var(--color-text-muted);text-align:center;margin-bottom:1.25rem">${t('checkout_secure_note')}</p>
            <div style="display:flex;gap:1rem">
              <button class="btn btn--secondary" onclick="checkoutNext(1)">${t('checkout_back_address')}</button>
              <button class="btn btn--primary btn--xl" style="flex:1" onclick="checkoutNext(3)">${t('checkout_place_order')}</button>
            </div>
          </div>
        </div>
        <!-- Step 3: Confirmation -->
        <div id="step3" class="checkout-pane" style="text-align:center">
          <div class="checkout-card" style="padding:4rem 2rem">
            <div style="width:72px;height:72px;border-radius:50%;background:var(--color-success-tint);display:flex;align-items:center;justify-content:center;margin:0 auto 1.5rem">${SVG.shield}</div>
            <h2 style="color:var(--color-success)">${t('checkout_success_title')}</h2>
            <p style="color:var(--color-text-muted);margin:1rem 0 2rem;max-width:380px;margin-left:auto;margin-right:auto">${lang()==='es'?'Tu pedido ha sido recibido y está siendo procesado. Recibirás un correo de confirmación en breve.':'Your order has been received and is being processed. You will receive a confirmation email shortly.'}</p>
            <div style="display:flex;gap:1rem;justify-content:center">
              <button class="btn btn--secondary" onclick="nav('shop')">${t('checkout_continue_shopping')}</button>
              <button class="btn btn--primary" onclick="nav('account')">${t('checkout_view_orders')}</button>
            </div>
          </div>
        </div>
      </div>
      <!-- Order Summary Sidebar -->
      <aside class="checkout-sidebar">
        <div class="checkout-card"><h3 style="margin-bottom:1.5rem">${t('checkout_order_summary')}</h3>
        ${(()=>{
          const items = JSON.parse(localStorage.getItem('growers-cart')||'[]');
          if(!items.length) return `<p style="color:var(--color-text-muted);font-size:.9rem">${lang()==='es'?'Tu carrito está vacío.':'Your cart is empty.'}</p>`;
          const sub = items.reduce((s,i)=>s+(i.price||0)*(i.qty||1),0);
          const ship = sub>50?0:4.99;
          return `${items.map(it=>`<div style="display:flex;gap:1rem;margin-bottom:1rem;align-items:center"><img src="${it.image}" style="width:52px;height:52px;border-radius:var(--radius-md);object-fit:cover"><div style="flex:1"><div style="font-size:.875rem;font-weight:600">${it.name}</div><div style="font-size:.8rem;color:var(--color-text-muted)">x${it.qty||1}</div></div><span style="font-weight:700;font-size:.9rem">${price((it.price||0)*(it.qty||1))}</span></div>`).join('')}
          <div style="border-top:1px solid var(--color-border);padding-top:1rem;margin-top:.5rem">
            <div style="display:flex;justify-content:space-between;margin-bottom:.5rem;font-size:.9rem"><span>${t('checkout_subtotal')}</span><span>${price(sub)}</span></div>
            <div style="display:flex;justify-content:space-between;margin-bottom:1rem;font-size:.9rem"><span>${t('checkout_shipping')}</span><span>${ship===0?t('cart_free'):price(ship)}</span></div>
            <div style="display:flex;justify-content:space-between;font-weight:700;font-size:1rem"><span>${t('checkout_total')}</span><span style="color:var(--color-primary)">${price(sub+ship)}</span></div>
          </div>`;
        })()}
        <div style="display:flex;gap:.5rem;margin-top:1.25rem;font-size:.8rem;color:var(--color-text-muted)">${SVG.shield}<span>${lang()==='es'?'Garantía 30 días':'30-Day Guarantee'}</span></div>
        </div>
      </aside>
    </div>`;

  window.checkoutNext = function(step) {
    [1,2,3].forEach(s=>{
      document.getElementById('step'+s)?.classList.toggle('active',s===step);
      document.querySelector('[data-step="'+s+'"]')?.classList.toggle('active',s===step);
    });
    if(step===3){
      localStorage.removeItem('growers-cart');
      App.updateCartCount();
    }
    window.scrollTo({top:0,behavior:'smooth'});
  };
}
