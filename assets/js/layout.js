/* =========================================================================
   layout.js — Shared navigation bar and footer
   -------------------------------------------------------------------------
   Every page has <nav id="app-navbar"></nav> and <footer id="app-footer">.
   This script fills them in, so the menu and footer are identical on all
   pages and only need to be edited in one place (content management).
   The active menu item comes from <body data-page="...">.
   ========================================================================= */

/* Menu items: one place to add/rename pages */
const NAV_ITEMS = [
  { page: "dashboard", href: "dashboard.html", icon: "bi-speedometer2",    label: "Dashboard" },
  { page: "bookings",  href: "bookings.html",  icon: "bi-calendar-event",  label: "Bookings" },
  { page: "clients",   href: "clients.html",   icon: "bi-people",          label: "Clients" },
  { page: "reports",   href: "reports.html",   icon: "bi-bar-chart-line",  label: "Reports" }
];

/** Build the responsive Bootstrap navbar. */
function renderNavbar() {
  const nav = document.getElementById("app-navbar");
  if (!nav) return;

  const current = document.body.dataset.page;
  const user = Auth.currentUser();

  const links = NAV_ITEMS.map(item => `
      <li class="nav-item">
        <a class="nav-link ${item.page === current ? "active" : ""}" href="${item.href}"
           ${item.page === current ? 'aria-current="page"' : ""}>
          <i class="bi ${item.icon} me-1"></i>${item.label}
        </a>
      </li>`).join("");

  // Guests (e.g. on the Terms page) only see a "Log in" button.
  const right = user ? `
      <div class="dropdown">
        <button class="btn btn-user dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          <span class="avatar">${Fmt.esc(user.name.charAt(0))}</span>
          <span class="d-lg-none d-xl-inline">${Fmt.esc(user.name)}</span>
        </button>
        <ul class="dropdown-menu dropdown-menu-end shadow">
          <li><h6 class="dropdown-header">Signed in as <strong>${Fmt.esc(user.username)}</strong> (${Fmt.esc(user.role)})</h6></li>
          <li><a class="dropdown-item" href="terms.html"><i class="bi bi-file-text me-2"></i>Terms &amp; Conditions</a></li>
          <li><hr class="dropdown-divider"></li>
          <li><button class="dropdown-item text-danger" id="logoutBtn"><i class="bi bi-box-arrow-right me-2"></i>Log out</button></li>
        </ul>
      </div>` : `<a href="index.html" class="btn btn-gold btn-sm">Log in</a>`;

  nav.className = "navbar navbar-expand-lg navbar-dark app-navbar sticky-top";
  nav.setAttribute("aria-label", "Main navigation");
  nav.innerHTML = `
    <div class="container">
      <a class="navbar-brand d-flex align-items-center gap-2" href="${user ? "dashboard.html" : "index.html"}">
        <img src="assets/img/logo.svg" alt="" width="34" height="34">
        <span>Cue <span class="text-gold">&amp;</span> Crowd</span>
      </a>
      ${user ? `
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainMenu"
              aria-controls="mainMenu" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="mainMenu">
        <ul class="navbar-nav mx-lg-auto mb-3 mb-lg-0">${links}</ul>
        ${right}
      </div>` : right}
    </div>`;

  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) logoutBtn.addEventListener("click", () => Auth.logout());
}

/** Build the shared footer. */
function renderFooter() {
  const footer = document.getElementById("app-footer");
  if (!footer) return;
  const year = new Date().getFullYear();
  const user = Auth.currentUser();

  footer.className = "app-footer mt-auto";
  footer.innerHTML = `
    <div class="container py-4">
      <div class="row g-4">
        <div class="col-md-5">
          <div class="d-flex align-items-center gap-2 mb-2">
            <img src="assets/img/logo.svg" alt="" width="28" height="28">
            <strong class="fs-5">Cue <span class="text-gold">&amp;</span> Crowd</strong>
          </div>
          <p class="small mb-0 text-footer">An emcee booking manager for weddings, corporate dinners,
          official ceremonies and community events around Negeri Sembilan.</p>
        </div>
        <div class="col-6 col-md-3">
          <h2 class="footer-title">Pages</h2>
          <ul class="list-unstyled small mb-0">
            ${user ? NAV_ITEMS.map(i => `<li><a href="${i.href}">${i.label}</a></li>`).join("") : `<li><a href="index.html">Log in / Register</a></li>`}
            <li><a href="terms.html">Terms &amp; Conditions</a></li>
          </ul>
        </div>
        <div class="col-6 col-md-4">
          <h2 class="footer-title">About this project</h2>
          <ul class="list-unstyled small mb-0 text-footer">
            <li>IMS566 Individual Assignment</li>
            <li>Built with Bootstrap 5 &amp; Chart.js</li>
            <li>Prototype · sample data only</li>
          </ul>
        </div>
      </div>
      <hr class="footer-rule">
      <div class="d-flex flex-column flex-sm-row justify-content-between small text-footer gap-1">
        <span>&copy; ${year} Cue &amp; Crowd · Jamilah binti Sulaiman Nasution</span>
        <span>Version 1.0</span>
      </div>
    </div>`;
}

/* Run when the page has loaded */
document.addEventListener("DOMContentLoaded", () => {
  renderNavbar();
  renderFooter();
});
