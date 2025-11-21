// key di localStorage
const USER_KEY = "vinixUser";

// util
function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY)) || null;
  } catch (e) {
    return null;
  }
}

function setCurrentUser(user) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

function clearCurrentUser() {
  localStorage.removeItem(USER_KEY);
}

// header (ganti "Masuk" jadi profile)
function initAuthHeader() {
  const loginBtn = document.getElementById("btn-login");
  const profileBox = document.getElementById("header-profile");
  const profileName = document.getElementById("profile-name");
  const profileAvatar = document.getElementById("profile-avatar");
  const logoutBtn = document.getElementById("profile-logout");

  const user = getCurrentUser();
  if (!loginBtn || !profileBox) return;

  if (user) {
    loginBtn.style.display = "none";
    profileBox.style.display = "flex";

    const name = user.username || user.email || "User";
    profileName.textContent = name;
    profileAvatar.textContent = name.charAt(0).toUpperCase();

    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        clearCurrentUser();
        // reload halaman untuk kembali ke state belum login
        window.location.reload();
      });
    }
  } else {
    loginBtn.style.display = "inline-block";
    profileBox.style.display = "none";
  }
}

// halaman login
function initLoginForm() {
  const form = document.getElementById("login-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const identifier = formData.get("identifier");
    const password = formData.get("password");

    if (!identifier || !password) return;

    // DEMO: anggap login selalu berhasil
    setCurrentUser({
      username: identifier,
      email: identifier.includes("@") ? identifier : "",
    });

    window.location.href = "index.html";
  });
}

// halaman register
function initRegisterForm() {
  const form = document.getElementById("register-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const username = formData.get("username");
    const email = formData.get("email");
    const password = formData.get("password");

    if (!username || !email || !password) return;

    // DEMO: simpan sebagai user aktif
    setCurrentUser({ username, email });

    window.location.href = "index.html";
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initAuthHeader();
  initLoginForm();
  initRegisterForm();
});
