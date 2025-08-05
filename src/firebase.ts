import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// Configuração do Firebase - substitua com suas credenciais
 const firebaseConfig = {
  const firebaseConfig = {
  apiKey: "AIzaSyC32rA-3y9c2JtpUaVEoShADqiELCfuDGU",
  authDomain: "imobsys-ed0b2.firebaseapp.com",
  projectId: "imobsys-ed0b2",
  storageBucket: "imobsys-ed0b2.firebasestorage.app",
  messagingSenderId: "1085410754462",
  appId: "1:1085410754462:web:7e024d86a436d8cd06a08f",
  measurementId: "G-BH2KDPBJTP"
};

// Inicialize o Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };