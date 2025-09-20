// Importando Firebase
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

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
export const auth = getAuth(app);
