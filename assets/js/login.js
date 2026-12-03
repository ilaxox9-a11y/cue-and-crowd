// login.js - login and register tabs on index.html

document.addEventListener("DOMContentLoaded", () => {
  // no need to see the login page again if already logged in
  if (Auth.isLoggedIn()) {
    window.location.replace("dashboard.html");
    return;
  }

  const $ = id => document.getElementById(id);

  // message passed from other pages (?logout=1 or ?auth=required)
  const params = new URLSearchParams(window.location.search);
  const notice = $("pageNotice");
  if (params.has("logout")) {
    notice.textContent = "You have been logged out successfully.";
    notice.classList.add("alert-success");
    notice.classList.remove("d-none");
  } else if (params.has("auth")) {
    notice.textContent = "Please log in to view that page.";
    notice.classList.add("alert-warning");
    notice.classList.remove("d-none");
  }

  // show / hide password button
  const pwInput = $("loginPassword");
  const toggleBtn = $("togglePassword");
  toggleBtn.addEventListener("click", () => {
    const show = pwInput.type === "password";
    pwInput.type = show ? "text" : "password";
    toggleBtn.innerHTML = show ? '<i class="bi bi-eye-slash"></i>' : '<i class="bi bi-eye"></i>';
    toggleBtn.setAttribute("aria-label", show ? "Hide password" : "Show password");
  });

  // ---- Login ----
  const loginForm = $("loginForm");
  const loginError = $("loginError");
  const card = $("authCard");

  loginForm.addEventListener("submit", e => {
    e.preventDefault();

    const result = Auth.login($("loginUsername").value, pwInput.value, $("rememberMe").checked);
    if (result.ok) {
      window.location.href = "dashboard.html";
      return;
    }

    // wrong login: show message, red inputs and a small shake
    loginError.querySelector("span").textContent = result.message;
    loginError.classList.remove("d-none");
    $("loginUsername").classList.add("is-invalid");
    pwInput.classList.add("is-invalid");

    card.classList.remove("shake");
    void card.offsetWidth; // trick to replay the CSS animation
    card.classList.add("shake");

    pwInput.value = "";
    pwInput.focus();
  });

  ["loginUsername", "loginPassword"].forEach(id => {
    $(id).addEventListener("input", e => e.target.classList.remove("is-invalid"));
  });

  // ---- Register ----
  const regForm = $("registerForm");
  const regFields = ["regName", "regUsername", "regEmail", "regPassword", "regConfirm", "regTerms"];

  regForm.addEventListener("submit", e => {
    e.preventDefault();
    regFields.forEach(id => $(id).classList.remove("is-invalid"));

    const data = {
      name: $("regName").value,
      username: $("regUsername").value,
      email: $("regEmail").value,
      password: $("regPassword").value,
      confirm: $("regConfirm").value
    };

    if (!$("regTerms").checked) {
      $("regTerms").classList.add("is-invalid");
      return;
    }

    const result = Auth.register(data);
    if (!result.ok) {
      const field = $(result.field);
      field.classList.add("is-invalid");
      field.nextElementSibling.textContent = result.message;
      field.focus();
      return;
    }

    // done - go back to the login tab with the username already typed in
    regForm.reset();
    bootstrap.Tab.getOrCreateInstance($("login-tab")).show();
    $("loginUsername").value = data.username.trim().toLowerCase();
    loginError.classList.add("d-none");
    notice.className = "alert alert-success py-2 small";
    notice.textContent = "Account created! You can log in now.";
    pwInput.focus();
  });
});
