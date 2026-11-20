/* =========================================================================
   login.js — Login & Register page behaviour
   ========================================================================= */

document.addEventListener("DOMContentLoaded", () => {
  // Already logged in? Go straight to the dashboard.
  if (Auth.isLoggedIn()) {
    window.location.replace("dashboard.html");
    return;
  }

  /* ---------- Notice from the URL (?logout=1 or ?auth=required) ---------- */
  const params = new URLSearchParams(window.location.search);
  const notice = document.getElementById("pageNotice");
  if (params.has("logout")) {
    notice.textContent = "You have been logged out successfully.";
    notice.classList.add("alert-success");
    notice.classList.remove("d-none");
  } else if (params.has("auth")) {
    notice.textContent = "Please log in to view that page.";
    notice.classList.add("alert-warning");
    notice.classList.remove("d-none");
  }

  /* ---------- Show / hide password ---------- */
  const pwInput = document.getElementById("loginPassword");
  const toggleBtn = document.getElementById("togglePassword");
  toggleBtn.addEventListener("click", () => {
    const show = pwInput.type === "password";
    pwInput.type = show ? "text" : "password";
    toggleBtn.innerHTML = show ? '<i class="bi bi-eye-slash"></i>' : '<i class="bi bi-eye"></i>';
    toggleBtn.setAttribute("aria-label", show ? "Hide password" : "Show password");
  });

  /* ---------- Login form ---------- */
  const loginForm = document.getElementById("loginForm");
  const loginError = document.getElementById("loginError");
  const card = document.getElementById("authCard");

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("loginUsername").value;
    const password = pwInput.value;
    const remember = document.getElementById("rememberMe").checked;

    const result = Auth.login(username, password, remember);
    if (result.ok) {
      window.location.href = "dashboard.html";
      return;
    }

    // Show the error, mark the fields red and shake the card
    loginError.querySelector("span").textContent = result.message;
    loginError.classList.remove("d-none");
    document.getElementById("loginUsername").classList.add("is-invalid");
    pwInput.classList.add("is-invalid");
    card.classList.remove("shake");
    void card.offsetWidth;            // restart the animation
    card.classList.add("shake");
    pwInput.value = "";
    pwInput.focus();
  });

  // Clear the red state as soon as the user types again
  ["loginUsername", "loginPassword"].forEach(id => {
    document.getElementById(id).addEventListener("input", (e) => e.target.classList.remove("is-invalid"));
  });

  /* ---------- Register form ---------- */
  const regForm = document.getElementById("registerForm");
  const regSuccess = document.getElementById("registerSuccess");
  const regFields = ["regName", "regUsername", "regEmail", "regPassword", "regConfirm"];

  regForm.addEventListener("submit", (e) => {
    e.preventDefault();
    // Reset previous errors
    regFields.concat("regTerms").forEach(id => document.getElementById(id).classList.remove("is-invalid"));
    regSuccess.classList.add("d-none");

    const data = {
      name: document.getElementById("regName").value,
      username: document.getElementById("regUsername").value,
      email: document.getElementById("regEmail").value,
      password: document.getElementById("regPassword").value,
      confirm: document.getElementById("regConfirm").value
    };

    // Terms must be accepted first
    const terms = document.getElementById("regTerms");
    if (!terms.checked) {
      terms.classList.add("is-invalid");
      return;
    }

    const result = Auth.register(data);
    if (!result.ok) {
      const field = document.getElementById(result.field);
      field.classList.add("is-invalid");
      field.nextElementSibling.textContent = result.message;
      field.focus();
      return;
    }

    // Success: switch to the Login tab with the username filled in
    regForm.reset();
    bootstrap.Tab.getOrCreateInstance(document.getElementById("login-tab")).show();
    document.getElementById("loginUsername").value = data.username.trim().toLowerCase();
    loginError.classList.add("d-none");
    notice.className = "alert alert-success py-2 small";
    notice.textContent = "Account created! You can log in now.";
    pwInput.focus();
  });
});
