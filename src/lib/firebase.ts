import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDL1cEgsm7RRshW-TvOO8HAKEXhJCRO1Cc",
  authDomain: "salah-portifolio.firebaseapp.com",
  databaseURL: "https://salah-portifolio-default-rtdb.firebaseio.com",
  projectId: "salah-portifolio",
  storageBucket: "salah-portifolio.firebasestorage.app",
  messagingSenderId: "23497611465",
  appId: "1:23497611465:web:073494224bb6cc2ad81518",
  measurementId: "G-YCLRR4WRPY"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
