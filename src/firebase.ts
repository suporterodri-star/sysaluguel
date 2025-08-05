import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// Configuração do Firebase - substitua com suas credenciais
 const firebaseConfig = {
  apiKey: "AIzaSyBifpF8L78nTyd3QizPKrZTYKPXxt9LzTw",
  authDomain: "imobsys-c8317.firebaseapp.com",
  projectId: "imobsys-c8317",
  storageBucket: "imobsys-c8317.firebasestorage.app",
  messagingSenderId: "166956585366",
  appId: "1:166956585366:web:c158670bd5e3dced3dcdb7",
  measurementId: "G-GBGLJ1MVJ8"
};

// Inicialize o Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };