// ═══════════════════════════════════════════
// AUTH.JS — Authentication & Role Management
// ═══════════════════════════════════════════

const Auth = (() => {
  const STORAGE_KEY = 'growers-auth-user';
  const USERS_KEY   = 'growers-users';
  const ADMIN_EMAILS = ['admin@growersto.go', 'admin@growers.com'];

  // ── Helpers ──
  function hash(str) {
    // Simple deterministic hash (not for production — for demo purposes)
    let h = 0;
    for (let i = 0; i < str.length; i++) {
      h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
    }
    return h.toString(36);
  }

  function getUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  }

  function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  function determineRole(email) {
    if (ADMIN_EMAILS.includes(email.toLowerCase())) return 'admin';
    return 'customer';
  }

  // ── Public API ──

  function register({ name, email, password }) {
    const users = getUsers();
    if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
      return { success: false, error: 'email_taken' };
    }
    const user = {
      id: Date.now(),
      name,
      email: email.toLowerCase(),
      passwordHash: hash(password),
      role: determineRole(email),
      createdAt: new Date().toISOString()
    };
    users.push(user);
    saveUsers(users);
    // Auto-login after register
    const session = { id: user.id, name: user.name, email: user.email, role: user.role };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    window.dispatchEvent(new CustomEvent('authchange', { detail: session }));
    return { success: true, user: session };
  }

  function login(email, password) {
    const users = getUsers();
    const user = users.find(u => u.email === email.toLowerCase() && u.passwordHash === hash(password));
    if (!user) return { success: false, error: 'invalid_credentials' };
    const session = { id: user.id, name: user.name, email: user.email, role: user.role };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    window.dispatchEvent(new CustomEvent('authchange', { detail: session }));
    return { success: true, user: session };
  }

  function logout() {
    localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new CustomEvent('authchange', { detail: null }));
    window.location.href = 'index.html';
  }

  function getUser() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
  }

  function getRole() {
    const u = getUser();
    return u ? u.role : 'visitor';
  }

  function isLoggedIn() {
    return !!getUser();
  }

  function requireAuth(role = 'customer', redirectTo = 'login.html') {
    const user = getUser();
    if (!user) { window.location.href = redirectTo; return false; }
    if (role === 'admin' && user.role !== 'admin') {
      window.location.href = redirectTo;
      return false;
    }
    return true;
  }

  // ── Update header UI based on auth state ──
  function updateHeaderUI() {
    const user = getUser();
    // Account button / link
    const accountBtns = document.querySelectorAll('.header__action-btn--account, [data-auth-account]');
    accountBtns.forEach(btn => {
      if (user) {
        btn.title = user.name;
        btn.setAttribute('data-logged-in', 'true');
        btn.onclick = () => window.location.href = 'account.html';
      } else {
        btn.title = 'Login';
        btn.onclick = () => window.location.href = 'login.html';
      }
    });

    // Admin link visibility
    document.querySelectorAll('[data-auth-admin]').forEach(el => {
      el.style.display = (user && user.role === 'admin') ? '' : 'none';
    });

    // Logout buttons
    document.querySelectorAll('[data-auth-logout]').forEach(btn => {
      btn.style.display = user ? '' : 'none';
      btn.addEventListener('click', logout);
    });

    // Login-only links
    document.querySelectorAll('[data-auth-require]').forEach(el => {
      if (!user) {
        el.addEventListener('click', e => {
          e.preventDefault();
          window.location.href = 'login.html';
        });
      }
    });
  }

  // ── init: seed demo admin if no users ──
  function init() {
    const users = getUsers();
    if (users.length === 0) {
      saveUsers([{
        id: 1,
        name: 'Admin',
        email: 'admin@growersto.go',
        passwordHash: hash('admin123'),
        role: 'admin',
        createdAt: new Date().toISOString()
      }]);
    }
    updateHeaderUI();
    window.addEventListener('authchange', updateHeaderUI);
  }

  document.addEventListener('DOMContentLoaded', init);

  return { register, login, logout, getUser, getRole, isLoggedIn, requireAuth, updateHeaderUI };
})();

window.Auth = Auth;
