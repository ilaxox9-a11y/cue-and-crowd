/* =========================================================================
   auth.js — Simulated authentication (no database / no server)
   -------------------------------------------------------------------------
   • Demo accounts are hardcoded below (as allowed by the assignment).
   • "Register" saves new accounts in localStorage so they can log in too.
   • The logged-in user is kept in sessionStorage (cleared when the browser
     tab closes) or in localStorage when "Remember me" is ticked.
   NOTE: This is for a front-end prototype only. A real system must check
   passwords on a server and never store them in the browser.
   ========================================================================= */

/* Hardcoded demo accounts */
const DEMO_USERS = [
  { username: "admin",   password: "admin123",  name: "Administrator",    role: "Admin" },
  { username: "jamilah", password: "emcee2026", name: "Jamilah Sulaiman", role: "Emcee" }
];

const AUTH_KEYS = { session: "cc_session", users: "cc_registered_users" };

const Auth = {
  /** Accounts created through the Register form. */
  getRegisteredUsers() {
    try { return JSON.parse(localStorage.getItem(AUTH_KEYS.users)) || []; }
    catch (e) { return []; }
  },

  /** Demo accounts + registered accounts. */
  allUsers() {
    return DEMO_USERS.concat(this.getRegisteredUsers());
  },

  /**
   * Try to log in. Returns { ok: true } or { ok: false, message }.
   */
  login(username, password, remember) {
    username = (username || "").trim().toLowerCase();
    if (!username || !password) {
      return { ok: false, message: "Please enter both your username and password." };
    }
    const user = this.allUsers().find(u => u.username === username);
    if (!user || user.password !== password) {
      return { ok: false, message: "Invalid username or password. Please try again." };
    }
    const session = { username: user.username, name: user.name, role: user.role, loginAt: new Date().toISOString() };
    const storage = remember ? localStorage : sessionStorage;
    storage.setItem(AUTH_KEYS.session, JSON.stringify(session));
    return { ok: true };
  },

  /**
   * Register a new account. Returns { ok: true } or { ok: false, field, message }.
   */
  register({ name, username, email, password, confirm }) {
    name = (name || "").trim();
    username = (username || "").trim().toLowerCase();
    email = (email || "").trim();

    if (name.length < 3) return { ok: false, field: "regName", message: "Full name must be at least 3 characters." };
    if (!/^[a-z0-9_]{4,20}$/.test(username)) return { ok: false, field: "regUsername", message: "Username: 4–20 characters, letters, numbers or underscore only." };
    if (this.allUsers().some(u => u.username === username)) return { ok: false, field: "regUsername", message: "That username is already taken." };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, field: "regEmail", message: "Please enter a valid email address." };
    if ((password || "").length < 6) return { ok: false, field: "regPassword", message: "Password must be at least 6 characters." };
    if (password !== confirm) return { ok: false, field: "regConfirm", message: "Passwords do not match." };

    const users = this.getRegisteredUsers();
    users.push({ username, password, name, email, role: "Emcee" });
    localStorage.setItem(AUTH_KEYS.users, JSON.stringify(users));
    return { ok: true };
  },

  /** Current session object, or null when nobody is logged in. */
  currentUser() {
    const raw = sessionStorage.getItem(AUTH_KEYS.session) || localStorage.getItem(AUTH_KEYS.session);
    try { return raw ? JSON.parse(raw) : null; }
    catch (e) { return null; }
  },

  isLoggedIn() { return !!this.currentUser(); },

  /** Log out and go back to the login page. */
  logout() {
    sessionStorage.removeItem(AUTH_KEYS.session);
    localStorage.removeItem(AUTH_KEYS.session);
    window.location.href = "index.html?logout=1";
  },

  /** Put at the top of every protected page: sends guests to the login page. */
  requireAuth() {
    if (!this.isLoggedIn()) {
      window.location.replace("index.html?auth=required");
    }
  }
};
