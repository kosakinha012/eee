// js/script.js
// usar como <script type="module" src="./js/script.js"></script>

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";

/* ========== CONFIG FIREBASE ========== */
const firebaseConfig = {
  apiKey: "AIzaSyAAa8RH3FD9d5PMiHPLn89mC6kmuVQTyCI",
  authDomain: "aura-beaut.firebaseapp.com",
  projectId: "aura-beaut",
  storageBucket: "aura-beaut.firebasestorage.app",
  messagingSenderId: "121855262102",
  appId: "1:121855262102:web:b8cf2cefeda28219fd31b7",
  measurementId: "G-GZBQ3392ED"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

/* ========== HELPERS DE ERRO (mensagens amigáveis) ========== */
function firebaseErrorMessage(error) {
  if (!error || !error.code) return error?.message || "Erro desconhecido";
  switch (error.code) {
    case "auth/email-already-in-use": return "Este e-mail já está em uso.";
    case "auth/invalid-email": return "E-mail inválido.";
    case "auth/weak-password": return "Senha fraca. Use pelo menos 6 caracteres.";
    case "auth/user-not-found": return "Usuário não encontrado.";
    case "auth/wrong-password": return "Senha incorreta.";
    case "auth/invalid-credential": return "Credenciais inválidas.";
    default: return error.message;
  }
}

/* ========== FUNÇÕES DE AUTENTICAÇÃO ========== */
async function registerUser(name, email, password) {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    // salva displayName
    if (name && userCredential.user) {
      await updateProfile(userCredential.user, { displayName: name });
    }
    console.log("Usuário cadastrado:", userCredential.user);
    alert("Conta criada com sucesso! Você será redirecionado para o login.");
    window.location.href = "login.html";
  } catch (err) {
    console.error("Erro no registro:", err);
    alert("Erro ao cadastrar: " + firebaseErrorMessage(err));
  }
}

async function loginUser(email, password) {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    console.log("Login OK:", userCredential.user);
    alert("Login realizado com sucesso!");
    window.location.href = "index.html";
  } catch (err) {
    console.error("Erro no login:", err);
    alert("Erro ao logar: " + firebaseErrorMessage(err));
  }
}

async function logoutUser() {
  try {
    await signOut(auth);
    console.log("Usuário deslogado");
    window.location.href = "login.html";
  } catch (err) {
    console.error("Erro no logout:", err);
    alert("Erro ao sair: " + firebaseErrorMessage(err));
  }
}

/* ========== LÓGICA DE UI (mostrar/ocultar botões) ========== */
function updateNavbarForUser(user) {
  // busca os elementos cada vez (assim funciona mesmo se o script carregar antes do HTML)
  const btnLogin = document.getElementById("btn-login");
  const btnRegister = document.getElementById("btn-register");
  const btnLogout = document.getElementById("btn-logout");
  const userName = document.getElementById("user-name");

  if (user) {
    if (btnLogin) btnLogin.style.display = "none";
    if (btnRegister) btnRegister.style.display = "none";
    if (btnLogout) btnLogout.style.display = "inline-block";
    if (userName) {
      const display = user.displayName || (user.email ? user.email.split("@")[0] : "Usuário");
      // mostra só o primeiro nome (capitalizado)
      const first = display.split(" ")[0];
      userName.textContent = first.charAt(0).toUpperCase() + first.slice(1);
      userName.style.display = "inline-block";
    }
  } else {
    if (btnLogin) btnLogin.style.display = "inline-block";
    if (btnRegister) btnRegister.style.display = "inline-block";
    if (btnLogout) btnLogout.style.display = "none";
    if (userName) userName.style.display = "none";
  }
}

/* ========== MONITORA AUTENTICAÇÃO E CONFIGURA EVENTOS (após DOM pronto) ========== */
document.addEventListener("DOMContentLoaded", () => {
  const registerForm = document.getElementById("register-form");
  const loginForm = document.getElementById("login-form");
  const logoutBtn = document.getElementById("btn-logout");

  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = registerForm["name"].value.trim();
      const email = registerForm["email"].value.trim();
      const password = registerForm["password"].value;
      if (password.length < 6) return alert("Use uma senha com pelo menos 6 caracteres.");
      registerUser(name, email, password);
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = loginForm["email"].value.trim();
      const password = loginForm["password"].value;
      loginUser(email, password);
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", (e) => {
      e.preventDefault();
      logoutUser();
    });
  }

  // Atualiza navbar sempre que o estado mudar
  onAuthStateChanged(auth, (user) => {
    console.log("onAuthStateChanged =>", user ? user.email : "no user");
    updateNavbarForUser(user);
  });
});
