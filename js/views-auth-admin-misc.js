// ═══════════════════════════════════════════
// VIEWS — Auth, About, Contact, Corporate, Account, Admin, Gift Builder
// ═══════════════════════════════════════════

// ── Validation helpers ──
function isValidEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); }
function setHint(id, msg, isOk) {
  let el = document.getElementById(id + '_hint');
  if (!el) { el = document.createElement('div'); el.id = id + '_hint'; el.className = 'field-hint'; const inp = document.getElementById(id); if (inp) inp.after(el); }
  el.textContent = msg;
  el.className = 'field-hint ' + (isOk ? 'field-hint--ok' : 'field-hint--error');
  const inp = document.getElementById(id);
  if (inp) { inp.classList.toggle('form-input--error', !isOk); inp.classList.toggle('form-input--valid', isOk); }
}
function clearHint(id) {
  const el = document.getElementById(id + '_hint');
  if (el) el.textContent = '';
  const inp = document.getElementById(id);
  if (inp) { inp.classList.remove('form-input--error','form-input--valid'); }
}

// ── LOGIN VIEW ──
function viewLogin(app) {
  const l = lang();
  app.innerHTML = `
    <div class="auth-page">
      <div class="auth-panel auth-panel--left">
        <img src="https://images.unsplash.com/photo-1545241047-6083a3684587?w=800&h=1200&fit=crop" alt="Growers to go" style="width:100%;height:100%;object-fit:cover;position:absolute;inset:0">
        <div style="position:relative;z-index:2;color:white;padding:3rem">
          <div style="display:flex;align-items:center;gap:.75rem;margin-bottom:3rem">${SVG.leaf}<strong style="font-size:1.25rem">Growers to go</strong></div>
          <h2 style="color:white;font-size:2.5rem;line-height:1.2;margin-bottom:1rem">${l==='es'?'Bienvenido de<br><em>vuelta</em>':'Welcome back<br>to your <em>green world</em>'}</h2>
          <div style="margin-top:3rem;display:flex;flex-direction:column;gap:1.25rem">
            ${[[SVG.truck,l==='es'?'Rastrea tus pedidos en tiempo real':'Track all your orders in real-time'],[SVG.heart,l==='es'?'Guarda tus plantas favoritas':'Save your favorite plants to wishlist'],[SVG.shield,l==='es'?'Recordatorios de cuidado':'Set plant care reminders']].map(([icon,label])=>`<div style="display:flex;align-items:center;gap:.75rem;font-size:.9rem">${icon}<span>${label}</span></div>`).join('')}
          </div>
        </div>
        <div style="position:absolute;inset:0;background:linear-gradient(135deg,rgba(28,36,25,.85),rgba(61,107,79,.7))"></div>
      </div>
      <div class="auth-panel auth-panel--right">
        <div class="auth-form-wrap">
          <h1>${t('login_heading')}</h1>
          <p style="color:var(--color-text-muted);margin-bottom:2rem">${t('login_no_account')} <a onclick="nav('register')" style="cursor:pointer;color:var(--color-primary);font-weight:600">${t('login_register_link')}</a></p>
          <div class="auth-demo-box">${SVG.shield} Demo admin: <strong>admin@growersto.go</strong> / <strong>admin123</strong></div>
          <form onsubmit="return handleLogin(event)" id="loginForm" style="margin-top:1.5rem">
            <div class="form-group"><label class="form-label">${t('login_email')}</label><input class="form-input" type="email" id="loginEmail" placeholder="${t('login_email_placeholder')}"></div>
            <div class="form-group"><label class="form-label" style="display:flex;justify-content:space-between">${t('login_password')}<a onclick="void(0)" style="font-weight:400;font-size:.8rem;cursor:pointer">${t('login_forgot')}</a></label>
              <div style="position:relative"><input class="form-input" type="password" id="loginPass" value="admin123"><button type="button" onclick="togglePwd('loginPass')" style="position:absolute;right:12px;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;color:var(--color-text-muted)">${SVG.eye}</button></div>
            </div>
            <div id="loginError" style="display:none;color:var(--color-error);font-size:.85rem;margin-bottom:1rem"></div>
            <button class="btn btn--primary btn--full btn--lg" type="submit">${t('login_btn')}</button>
          </form>
        </div>
      </div>
    </div>`;
  // Real-time validation after render
  requestAnimationFrame(() => {
    const em = document.getElementById('loginEmail');
    const pw = document.getElementById('loginPass');
    if (em) em.addEventListener('input', () => {
      if (!em.value) { clearHint('loginEmail'); return; }
      isValidEmail(em.value) ? setHint('loginEmail', '✓', true) : setHint('loginEmail', lang()==='es'?'Correo inválido':'Invalid email', false);
    });
    if (pw) pw.addEventListener('input', () => {
      if (!pw.value) { clearHint('loginPass'); return; }
      pw.value.length >= 6 ? setHint('loginPass', '✓', true) : setHint('loginPass', lang()==='es'?'Mín. 6 caracteres':'Min. 6 characters', false);
    });
  });
}
window.handleLogin = function(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value;
  const pass = document.getElementById('loginPass').value;
  const l = lang();
  const errEl = document.getElementById('loginError');
  // Client-side validation before calling Auth
  if (!isValidEmail(email)) {
    setHint('loginEmail', l==='es'?'Correo electrónico inválido':'Invalid email address', false);
    errEl.style.display = 'none';
    return false;
  }
  if (!pass) {
    setHint('loginPass', l==='es'?'Introduce tu contraseña':'Enter your password', false);
    errEl.style.display = 'none';
    return false;
  }
  const result = Auth.login(email, pass);
  if(result.success) {
    App.showToast(l==='es'?'Bienvenido!':'Welcome back!', result.user.name, 'success');
    nav(result.user.role==='admin'?'admin':'home');
  } else {
    errEl.textContent = result.message || (l==='es'?'Credenciales incorrectas':'Invalid credentials');
    errEl.style.display = 'block';
  }
  return false;
};

// ── REGISTER VIEW ──
function viewRegister(app) {
  const l = lang();
  app.innerHTML = `
    <div class="auth-page">
      <div class="auth-panel auth-panel--left">
        <img src="https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=800&h=1200&fit=crop" alt="Growers to go" style="width:100%;height:100%;object-fit:cover;position:absolute;inset:0">
        <div style="position:absolute;inset:0;background:linear-gradient(135deg,rgba(28,36,25,.85),rgba(61,107,79,.7))"></div>
        <div style="position:relative;z-index:2;color:white;padding:3rem">
          <div style="display:flex;align-items:center;gap:.75rem;margin-bottom:3rem">${SVG.leaf}<strong style="font-size:1.25rem">Growers to go</strong></div>
          <h2 style="color:white;font-size:2.5rem;line-height:1.2">${l==='es'?'Únete a nuestra<br><em>comunidad verde</em>':'Join our<br><em>green community</em>'}</h2>
          <p style="color:rgba(255,255,255,.75);margin-top:1rem">${l==='es'?'50,000+ amantes de plantas ya son parte de Growers to go':'50,000+ plant parents already part of Growers to go'}</p>
        </div>
      </div>
      <div class="auth-panel auth-panel--right">
        <div class="auth-form-wrap">
          <h1>${t('register_heading')}</h1>
          <p style="color:var(--color-text-muted);margin-bottom:2rem">${t('register_have_account')} <a onclick="nav('login')" style="cursor:pointer;color:var(--color-primary);font-weight:600">${t('register_login_link')}</a></p>
          <form onsubmit="return handleRegister(event)">
            <div class="form-group"><label class="form-label">${t('register_name')}</label><input class="form-input" id="regName" placeholder="${l==='es'?'Ana García':'Jane Smith'}"></div>
            <div class="form-group"><label class="form-label">${t('register_email')}</label><input class="form-input" type="email" id="regEmail" placeholder="${t('login_email_placeholder')}"></div>
            <div class="form-group"><label class="form-label">${t('register_password')}</label><input class="form-input" type="password" id="regPass" placeholder="••••••••"></div>
            <div class="form-group"><label class="form-label">${t('register_confirm')}</label><input class="form-input" type="password" id="regPass2" placeholder="••••••••"></div>
            <div id="regError" style="display:none;color:var(--color-error);font-size:.85rem;margin-bottom:1rem"></div>
            <label style="display:flex;align-items:flex-start;gap:.75rem;font-size:.875rem;margin-bottom:1.5rem;cursor:pointer">
              <input type="checkbox" id="regTerms" style="margin-top:.15rem;accent-color:var(--color-primary)"> ${t('register_terms')}
            </label>
            <button class="btn btn--primary btn--full btn--lg" type="submit">${t('register_btn')}</button>
          </form>
        </div>
      </div>
    </div>`;
  // Real-time validation
  requestAnimationFrame(() => {
    const nameEl = document.getElementById('regName');
    const emEl   = document.getElementById('regEmail');
    const pwEl   = document.getElementById('regPass');
    const pw2El  = document.getElementById('regPass2');
    const l2 = lang();
    if (nameEl) nameEl.addEventListener('input', () => {
      nameEl.value.trim().length >= 2 ? setHint('regName','✓',true) : (nameEl.value ? setHint('regName', l2==='es'?'Nombre muy corto':'Name too short', false) : clearHint('regName'));
    });
    if (emEl) emEl.addEventListener('input', () => {
      if (!emEl.value) { clearHint('regEmail'); return; }
      isValidEmail(emEl.value) ? setHint('regEmail','✓',true) : setHint('regEmail', l2==='es'?'Correo inválido':'Invalid email', false);
    });
    if (pwEl) pwEl.addEventListener('input', () => {
      if (!pwEl.value) { clearHint('regPass'); return; }
      pwEl.value.length >= 8 ? setHint('regPass','✓',true) : setHint('regPass', l2==='es'?'Mín. 8 caracteres':'Min. 8 characters', false);
      if (pw2El && pw2El.value) pw2El.dispatchEvent(new Event('input'));
    });
    if (pw2El) pw2El.addEventListener('input', () => {
      if (!pw2El.value) { clearHint('regPass2'); return; }
      pw2El.value === pwEl?.value ? setHint('regPass2','✓',true) : setHint('regPass2', l2==='es'?'Las contraseñas no coinciden':'Passwords do not match', false);
    });
  });
}
window.handleRegister = function(e) {
  e.preventDefault();
  const name = document.getElementById('regName').value;
  const email = document.getElementById('regEmail').value;
  const pass = document.getElementById('regPass').value;
  const pass2 = document.getElementById('regPass2').value;
  const terms = document.getElementById('regTerms').checked;
  const errEl = document.getElementById('regError');
  if(!terms){errEl.textContent=lang()==='es'?'Debes aceptar los términos':'You must accept the terms';errEl.style.display='block';return false;}
  if(pass!==pass2){errEl.textContent=lang()==='es'?'Las contraseñas no coinciden':'Passwords do not match';errEl.style.display='block';return false;}
  const r = Auth.register(name,email,pass,'customer');
  if(r.success){App.showToast(lang()==='es'?'Cuenta creada!':'Account created!',name,'success');nav('home');}
  else{errEl.textContent=r.message;errEl.style.display='block';}
  return false;
};

window.togglePwd = function(id) {
  const el = document.getElementById(id);
  el.type = el.type==='password'?'text':'password';
};

// ── ABOUT VIEW ──
function viewAbout(app) {
  const l = lang();
  const team = [{name:'Sofia Martín',role:t('about_role1'),img:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop'},{name:'Carlos Ruiz',role:t('about_role2'),img:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop'},{name:'Amara Chen',role:t('about_role3'),img:'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop'},{name:'David Novak',role:t('about_role4'),img:'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop'}];
  app.innerHTML = `
    <div style="background:linear-gradient(135deg,var(--color-bg-dark),var(--color-primary-dark));padding:6rem 0;text-align:center;color:white;margin-top:var(--header-height)">
      <div class="container">
        <span class="section-label" style="color:#A3B18A">${t('label_our_story')}</span>
        <h1 style="color:white;margin:.75rem 0">${t('title_about')}</h1>
        <p style="color:rgba(255,255,255,.75);max-width:560px;margin:0 auto">${t('sub_about')}</p>
      </div>
    </div>

    <!-- FOUNDER SECTION -->
    <section class="section-padding about-founder-section">
      <div class="container">
        <div class="about__founder">
          <div class="about__founder-img-wrap">
            <img src="founder.jpg" alt="${t('founder_alt')}" class="about__founder-img">
          </div>
          <div class="about__founder-content">
            <span class="section-label">${t('label_founder')}</span>
            <h2 class="about__founder-name">${t('founder_name')}</h2>
            <p class="about__founder-role">${t('founder_title')}</p>
            <p class="about__founder-bio">${t('founder_bio')}</p>
            <blockquote class="about__founder-quote">${t('founder_quote')}</blockquote>
          </div>
        </div>
      </div>
    </section>

    <section class="section-padding">
      <div class="container">
        <div class="about-2col-grid">
          <div>
            <span class="section-label">${t('label_our_mission')}</span>
            <h2 style="margin:.75rem 0 1.5rem">${t('title_making_easy')}</h2>
            <p>${t('about_mission_p1')}</p><p>${t('about_mission_p2')}</p>
          </div>
          <div class="about-stats-grid">
            ${[['50K+',t('about_customers')],['300+',t('about_varieties')],['4.9',t('about_rating')],['2020','Madrid']].map(([num,label])=>`<div class="about-stat-box"><div class="about-stat-num">${num}</div><div class="about-stat-label">${label}</div></div>`).join('')}
          </div>
        </div>
      </div>
    </section>
    <section class="section-padding" style="background:var(--color-bg-secondary)">
      <div class="container">
        <div class="section-header"><span class="section-label">${t('label_our_values')}</span><h2>${t('title_our_values')}</h2></div>
        <div class="about-values-grid">
          ${[[t('about_sustainability'),t('about_sustainability_text')],[t('about_community'),t('about_community_text')],[t('about_quality'),t('about_quality_text')]].map(([title,text])=>`<div class="about-value-card"><div style="width:48px;height:48px;border-radius:var(--radius-lg);background:var(--color-primary-tint);margin-bottom:1.25rem;display:flex;align-items:center;justify-content:center">${SVG.leaf}</div><h4>${title}</h4><p>${text}</p></div>`).join('')}
        </div>
      </div>
    </section>
    <section class="section-padding">
      <div class="container">
        <div class="section-header"><span class="section-label">${t('label_meet_team')}</span><h2>${t('title_green_team')}</h2></div>
        <div class="about-team-grid">
          ${team.map(m=>`<div class="about-team-card"><img src="${m.img}" alt="${m.name}"><div class="about-team-name">${m.name}</div><div class="about-team-role">${m.role}</div></div>`).join('')}
        </div>
      </div>
    </section>
    <section class="section-padding" style="background:linear-gradient(135deg,#2D4F1E,#3D6B4F);text-align:center;color:white">
      <div class="container">
        <h2 style="color:white;margin-bottom:1rem">${t('title_ready_green')}</h2>
        <p style="color:rgba(255,255,255,.75);max-width:480px;margin:0 auto 2rem">${l==='es'?'Empieza tu viaje verde hoy con una garantía de salud de 30 días.':'Start your green journey today with a 30-day health guarantee.'}</p>
        <button class="btn btn--accent btn--xl" onclick="nav('shop')">${t('btn_shop_now')}</button>
      </div>
    </section>`;
  initScrollAnimations();
}

function viewContact(app) {
  const l = lang();
  app.innerHTML = `
    <div style="background:linear-gradient(135deg,var(--color-bg-dark),var(--color-primary-dark));padding:5rem 0;text-align:center;color:white;margin-top:var(--header-height)">
      <div class="container"><h1 style="color:white">${t('title_contact')}</h1><p style="color:rgba(255,255,255,.75)">${t('sub_contact')}</p></div>
    </div>
    <section class="section-padding">
      <div class="container contact-2col-grid">
        <div>
          <h3 style="margin-bottom:1.5rem">${t('label_get_in_touch')}</h3>
          <form onsubmit="return handleContact(event)" id="contactForm">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem">
              <div class="form-group"><label class="form-label">${t('contact_first')}</label><input class="form-input" id="cFirst" placeholder="${l==='es'?'Ana':'Jane'}"></div>
              <div class="form-group"><label class="form-label">${t('contact_last')}</label><input class="form-input" id="cLast" placeholder="${l==='es'?'Garc\u00eda':'Smith'}"></div>
            </div>
            <div class="form-group"><label class="form-label">${t('contact_email')}</label><input class="form-input" type="email" id="cEmail" placeholder="${t('login_email_placeholder')}"></div>
            <div class="form-group"><label class="form-label">${t('contact_subject')}</label>
              <select class="form-select" id="cSubject">
                <option>${t('contact_general')}</option><option>${t('contact_order')}</option><option>${t('contact_care_q')}</option><option>${t('contact_corp')}</option>
              </select>
            </div>
            <div class="form-group"><label class="form-label">${t('contact_message')}</label><textarea class="form-textarea" id="cMsg" placeholder="${t('contact_msg_ph')}"></textarea></div>
            <button class="btn btn--primary btn--lg" type="submit">${t('btn_send_message')}</button>
          </form>
        </div>
        <div>
          <h3 style="margin-bottom:1.5rem">${t('contact_info')}</h3>
          ${[['Madrid, España 28001',t('contact_address')],['hello@growersto.go',t('contact_email')],['Mon–Fri 9AM–6PM CET',t('contact_hours')]].map(([v,label])=>`<div style="display:flex;gap:1rem;margin-bottom:1.25rem;padding:1.25rem;background:var(--color-bg-secondary);border-radius:var(--radius-lg)"><div style="flex-shrink:0">${SVG.leaf}</div><div><div style="font-size:.8rem;text-transform:uppercase;letter-spacing:.06em;color:var(--color-text-muted);margin-bottom:.25rem">${label}</div><div style="font-weight:600">${v}</div></div></div>`).join('')}
          <div style="margin-top:2rem;padding:2rem;background:var(--color-primary-tint);border-radius:var(--radius-2xl)">
            <h4 style="margin-bottom:.75rem">${l==='es'?'Proyecto Corporativo?':'Corporate Project?'}</h4>
            <p style="font-size:.875rem">${t('sub_corp_cta')}</p>
            <button class="btn btn--primary btn--sm" style="margin-top:1rem" onclick="nav('corporate')">${t('btn_request_quote')}</button>
          </div>
        </div>
      </div>
    </section>`;
  // Real-time validation for contact form
  requestAnimationFrame(() => {
    const lc = lang();
    const cFirst = document.getElementById('cFirst');
    const cEmail = document.getElementById('cEmail');
    const cMsg   = document.getElementById('cMsg');
    if (cFirst) cFirst.addEventListener('input', () => {
      cFirst.value.trim() ? setHint('cFirst','\u2713',true) : clearHint('cFirst');
    });
    if (cEmail) cEmail.addEventListener('input', () => {
      if (!cEmail.value) { clearHint('cEmail'); return; }
      isValidEmail(cEmail.value) ? setHint('cEmail','\u2713',true) : setHint('cEmail', lc==='es'?'Correo inv\u00e1lido':'Invalid email',false);
    });
    if (cMsg) cMsg.addEventListener('input', () => {
      if (!cMsg.value) { clearHint('cMsg'); return; }
      cMsg.value.trim().length >= 10 ? setHint('cMsg','\u2713',true) : setHint('cMsg', lc==='es'?'M\u00edn. 10 caracteres':'Min. 10 characters',false);
    });
  });
}
window.handleContact = function(e) {
  e.preventDefault();
  const l = lang();
  const cFirst = document.getElementById('cFirst');
  const cEmail = document.getElementById('cEmail');
  const cMsg   = document.getElementById('cMsg');
  let hasError = false;
  if (!cFirst?.value.trim()) { setHint('cFirst', l==='es'?'Campo obligatorio':'Required field', false); hasError=true; }
  if (!isValidEmail(cEmail?.value||'')) { setHint('cEmail', l==='es'?'Correo inválido':'Invalid email', false); hasError=true; }
  if ((cMsg?.value||'').trim().length < 10) { setHint('cMsg', l==='es'?'Mín. 10 caracteres':'Min. 10 characters', false); hasError=true; }
  if (hasError) return false;
  App.showToast(t('contact_sent'), t('contact_sent_text'), 'success');
  return false;
};

// ── CORPORATE VIEW ──
function viewCorporate(app) {
  const l = lang();
  app.innerHTML = `
    <div style="background:linear-gradient(135deg,var(--color-bg-dark),var(--color-primary-dark));padding:6rem 0;text-align:center;color:white;margin-top:var(--header-height)">
      <div class="container"><span class="section-label" style="color:#A3B18A">${t('label_services')}</span><h1 style="color:white;margin:.75rem 0">${t('title_corporate')}</h1><p style="color:rgba(255,255,255,.75);max-width:600px;margin:0 auto">${t('sub_corporate')}</p></div>
    </div>
    <section class="section-padding">
      <div class="container">
        <div class="section-header"><h2>${t('title_what_offer')}</h2></div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2rem;margin-top:3rem">
          ${[[t('corp_office'),t('corp_office_text'),'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=400&fit=crop'],[t('corp_gifts'),t('corp_gifts_text'),'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=600&h=400&fit=crop'],[t('corp_bulk'),t('corp_bulk_text'),'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=600&h=400&fit=crop']].map(([title,text,img])=>`
            <div style="background:var(--color-bg-card);border-radius:var(--radius-2xl);overflow:hidden;box-shadow:var(--shadow-card)">
              <div style="aspect-ratio:3/2;overflow:hidden"><img src="${img}" loading="lazy" style="width:100%;height:100%;object-fit:cover"></div>
              <div style="padding:1.75rem"><h4>${title}</h4><p>${text}</p></div>
            </div>`).join('')}
        </div>
      </div>
    </section>
    <section class="section-padding" style="background:var(--color-primary);text-align:center;color:white">
      <div class="container">
        <h2 style="color:white;margin-bottom:1rem">${l==='es'?'¿Listo para Empezar?':'Ready to Get Started?'}</h2>
        <p style="color:rgba(255,255,255,.75);max-width:520px;margin:0 auto 2rem">${t('sub_corp_cta')}</p>
        <button class="btn btn--accent btn--xl" onclick="nav('contact')">${t('btn_request_quote')}</button>
      </div>
    </section>`;
  initScrollAnimations();
}

// ── ACCOUNT VIEW ──
function viewAccount(app) {
  const user = Auth.getUser();
  const l = lang();
  if(!user){nav('login');return;}
  app.innerHTML = `
    <div class="container" style="padding-top:calc(var(--header-height)+2rem);padding-bottom:4rem;display:grid;grid-template-columns:260px 1fr;gap:2rem">
      <aside>
        <div style="background:var(--color-bg-card);border-radius:var(--radius-2xl);padding:1.5rem;box-shadow:var(--shadow-card);margin-bottom:1rem">
          <div style="width:64px;height:64px;border-radius:50%;background:var(--color-primary);display:flex;align-items:center;justify-content:center;color:white;font-size:1.5rem;font-family:var(--font-display);margin:0 auto 1rem">${user.name[0]}</div>
          <div style="text-align:center"><div style="font-weight:700">${user.name}</div><div style="font-size:.85rem;color:var(--color-text-muted)">${user.email}</div></div>
        </div>
        <nav style="display:flex;flex-direction:column;gap:.25rem">
          ${[['acct_orders','orders'],['acct_wishlist','wishlist'],['acct_reminders','reminders'],['acct_settings','settings']].map(([key,id])=>`<button id="tab_${id}" class="btn btn--ghost" style="justify-content:flex-start;width:100%" onclick="acctTab('${id}')">${t(key)}</button>`).join('')}
          <button class="btn btn--ghost" style="justify-content:flex-start;width:100%;color:var(--color-error)" onclick="Auth.logout();App.updateUserUI();nav('home')">${l==='es'?'Cerrar Sesión':'Sign Out'}</button>
        </nav>
      </aside>
      <div id="acctContent"></div>
    </div>`;
  acctTab('orders');
}
window.acctTab = function(tab) {
  document.querySelectorAll('[id^=tab_]').forEach(b=>b.classList.toggle('btn--primary',b.id==='tab_'+tab));
  const el = document.getElementById('acctContent');
  const l = lang();
  const content = {
    orders:`<div style="background:var(--color-bg-card);padding:2rem;border-radius:var(--radius-2xl);box-shadow:var(--shadow-card)"><h3 style="margin-bottom:1.5rem">${t('title_my_orders')}</h3><div style="text-align:center;padding:3rem;color:var(--color-text-muted)">${SVG.truck}<p style="margin-top:1rem">${l==='es'?'No tienes pedidos aún.':'No orders yet.'}</p><button class="btn btn--primary btn--sm" style="margin-top:1rem" onclick="nav('shop')">${t('btn_shop_now')}</button></div></div>`,
    wishlist:`<div style="background:var(--color-bg-card);padding:2rem;border-radius:var(--radius-2xl);box-shadow:var(--shadow-card)"><h3 style="margin-bottom:1.5rem">${t('title_my_wishlist')}</h3>${(()=>{const wl=JSON.parse(localStorage.getItem('growers-wishlist')||'[]');if(!wl.length)return `<div style="text-align:center;padding:3rem;color:var(--color-text-muted)">${SVG.heart}<p style="margin-top:1rem">${t('acct_empty_wish')}</p></div>`;const items=wl.map(id=>PlantData.PRODUCTS.find(p=>p.id===id)).filter(Boolean);return `<div class="bestsellers__grid">${items.map(productCard).join('')}</div>`;})()}</div>`,
    reminders:`<div style="background:var(--color-bg-card);padding:2rem;border-radius:var(--radius-2xl);box-shadow:var(--shadow-card)"><h3>${t('title_reminders')}</h3><div style="text-align:center;padding:3rem;color:var(--color-text-muted)"><p>${l==='es'?'Sin recordatorios activos.':'No active reminders.'}</p></div></div>`,
    settings:`<div style="background:var(--color-bg-card);padding:2rem;border-radius:var(--radius-2xl);box-shadow:var(--shadow-card)"><h3 style="margin-bottom:1.5rem">${t('title_account_settings')}</h3><div style="display:flex;flex-direction:column;gap:1.25rem"><div class="form-group"><label class="form-label">${t('acct_full_name')}</label><input class="form-input" value="${Auth.getUser()?.name||''}"></div><div class="form-group"><label class="form-label">${t('contact_email')}</label><input class="form-input" type="email" value="${Auth.getUser()?.email||''}"></div><button class="btn btn--primary" onclick="App.showToast('${t('acct_saved')}','${t('acct_saved_text')}','success')">${t('btn_save_changes')}</button></div></div>`,
  };
  el.innerHTML = content[tab]||'';
};

// ── ADMIN VIEW ──
function viewAdmin(app) {
  const user = Auth.getUser();
  if(!user || user.role!=='admin'){nav('login');return;}
  const l = lang();
  const top4 = PlantData.PRODUCTS.slice(0,4);
  app.innerHTML = `
    <div class="admin-layout">
      <aside class="admin-sidebar">
        <div class="admin-sidebar__logo">${SVG.leaf}<span class="admin-sidebar__logo-text">Growers to go Admin</span></div>
        <nav class="admin-sidebar__nav">
          ${[['#admin',SVG.shield,t('title_admin')],['#home',SVG.leaf,'Site'],['#shop',SVG.cart,t('shop_title')]].map(([href,icon,label])=>`<a href="${href}" class="admin-sidebar__link">${icon}<span>${label}</span></a>`).join('')}
        </nav>
        <button class="admin-sidebar__logout" onclick="Auth.logout();App.updateUserUI();nav('home')">${SVG.shield}<span>${l==='es'?'Cerrar Sesión':'Sign Out'}</span></button>
      </aside>
      <main class="admin-main">
        <div class="admin-topbar"><h2>${t('title_admin')}</h2><span style="font-size:.875rem;color:var(--color-text-muted)">${l==='es'?'Sesión:':'Logged in as:'} ${user.name}</span></div>
        <div class="admin-stats">
          ${[['€24,830',t('admin_revenue'),t('admin_vs_month')],['184',t('admin_orders_today'),t('admin_vs_yesterday')],['312',t('admin_active_products'),t('admin_this_week')],['8',t('admin_low_stock'),t('admin_attention')]].map(([val,label,sub])=>`<div class="admin-stat-card"><div class="admin-stat-card__value">${val}</div><div class="admin-stat-card__label">${label}</div><div class="admin-stat-card__sub">${sub}</div></div>`).join('')}
        </div>
        <div style="display:grid;grid-template-columns:1fr 340px;gap:2rem;margin-top:2rem">
          <div style="background:var(--color-bg-card);border-radius:var(--radius-2xl);padding:1.75rem;box-shadow:var(--shadow-card)">
            <h3 style="margin-bottom:1.5rem">${t('admin_top_products')}</h3>
            <table style="width:100%;border-collapse:collapse">
              <thead><tr>${[t('admin_product'),t('admin_price'),t('admin_stock')].map(h=>`<th style="text-align:left;padding:.75rem .5rem;font-size:.8rem;text-transform:uppercase;letter-spacing:.06em;color:var(--color-text-muted);border-bottom:1px solid var(--color-border)">${h}</th>`).join('')}</tr></thead>
              <tbody>${top4.map(p=>`<tr><td style="padding:.875rem .5rem;display:flex;align-items:center;gap:.75rem"><img src="${p.image}" style="width:40px;height:40px;border-radius:var(--radius-md);object-fit:cover">${p.name}</td><td style="padding:.875rem .5rem">${price(p.price)}</td><td style="padding:.875rem .5rem"><span class="badge badge--${p.stockCount>20?'success':'warning'}">${p.stockCount}</span></td></tr>`).join('')}</tbody>
            </table>
          </div>
          <div style="background:var(--color-bg-card);border-radius:var(--radius-2xl);padding:1.75rem;box-shadow:var(--shadow-card)">
            <h3 style="margin-bottom:1.5rem">${l==='es'?'Acciones Rápidas':'Quick Actions'}</h3>
            ${[['#admin',l==='es'?'Ver Dashboard':'View Dashboard'],['#shop',l==='es'?'Ver Tienda':'View Shop'],['#blog',l==='es'?'Ver Blog':'View Blog']].map(([href,label])=>`<a href="${href}" class="btn btn--secondary btn--sm btn--full" style="margin-bottom:.75rem;justify-content:flex-start">${label}</a>`).join('')}
          </div>
        </div>
      </main>
    </div>`;
}

// ── GIFT BUILDER VIEW ──
function viewGiftBuilder(app) {
  const l = lang();
  const plants = PlantData.PRODUCTS.slice(0,6);
  app.innerHTML = `
    <div style="background:linear-gradient(135deg,var(--color-bg-dark),var(--color-primary-dark));padding:5rem 0;text-align:center;color:white;margin-top:var(--header-height)">
      <div class="container"><span class="section-label" style="color:#A3B18A">${t('label_gift_exp')}</span><h1 style="color:white;margin:.75rem 0">${t('title_gift_builder')}</h1></div>
    </div>
    <section class="section-padding">
      <div class="container" style="max-width:960px">
        <!-- Step 1 -->
        <div style="margin-bottom:3rem">
          <div style="display:flex;align-items:center;gap:1rem;margin-bottom:1.5rem"><div style="width:40px;height:40px;border-radius:50%;background:var(--color-primary);color:white;display:flex;align-items:center;justify-content:center;font-weight:700">1</div><h3>${t('gb_step1_title')}</h3></div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1.25rem">
            ${plants.map(p=>`<label style="cursor:pointer"><input type="radio" name="gbPlant" value="${p.id}" style="display:none" onchange="gbSelect('plant',${p.id},'${l==='es'&&p.nameEs?p.nameEs:p.name}',${p.price})"><div class="gb-option" id="gbp${p.id}" style="border:2px solid var(--color-border);border-radius:var(--radius-xl);overflow:hidden;transition:.2s"><img src="${p.image}" style="width:100%;aspect-ratio:1;object-fit:cover"><div style="padding:.75rem;font-size:.875rem;font-weight:600">${l==='es'&&p.nameEs?p.nameEs:p.name}</div></div></label>`).join('')}
          </div>
        </div>
        <!-- Gift summary -->
        <div id="gbSummary" style="display:none;background:var(--color-bg-card);border-radius:var(--radius-2xl);padding:2rem;box-shadow:var(--shadow-card)">
          <h3 style="margin-bottom:1rem">${t('gb_summary')}</h3>
          <div id="gbSummaryContent"></div>
          <button class="btn btn--primary btn--full btn--lg" style="margin-top:1.5rem" onclick="gbAddToCart()">${l==='es'?'Añadir Regalo al Carrito':'Add Gift to Cart'}</button>
        </div>
      </div>
    </section>`;
}
let gbState = {plant:null,plantName:'',price:0};
window.gbSelect = function(type,id,name,price_) {
  gbState.plant=id; gbState.plantName=name; gbState.price=price_;
  document.querySelectorAll('.gb-option').forEach(el=>el.style.border='2px solid var(--color-border)');
  const el=document.getElementById('gbp'+id);
  if(el) el.style.border='2px solid var(--color-primary)';
  const s=document.getElementById('gbSummary');
  if(s){s.style.display='block';document.getElementById('gbSummaryContent').innerHTML=`<p><strong>${lang()==='es'?'Planta':'Plant'}:</strong> ${name} — €${price_.toFixed(2)}</p>`;}
};
window.gbAddToCart = function() {
  if(!gbState.plant){App.showToast(t('gb_select_plant'),'','warning');return;}
  const p=PlantData.PRODUCTS.find(x=>x.id===gbState.plant);
  if(p){Cart.add(p.id);App.showToast(t('gb_gift_created'),t('gb_gift_added'),'success');}
};
