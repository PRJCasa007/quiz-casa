import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, signInAnonymously } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCqwRHexa3ySVITjQ8tjrysWnAyviZ5SOU",
  authDomain: "entre-nos-7c924.firebaseapp.com",
  databaseURL: "https://entre-nos-7c924-default-rtdb.firebaseio.com",
  projectId: "entre-nos-7c924",
  storageBucket: "entre-nos-7c924.firebasestorage.app",
  messagingSenderId: "1051506538542",
  appId: "1:1051506538542:web:fc18e81691d8320f4207bf"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);

// Entra com identidade anônima (a mesma é reutilizada neste aparelho)
export async function entrar() {
  await auth.authStateReady();
  if (!auth.currentUser) {
    await signInAnonymously(auth);
  }
  return auth.currentUser;
}
