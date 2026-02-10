import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCzsw2ekfvLe36yckWg23UTDOulvc9XxsM",
  authDomain: "manual-conselho-teste.firebaseapp.com",
  projectId: "manual-conselho-teste",
  storageBucket: "manual-conselho-teste.firebasestorage.app",
  messagingSenderId: "1019066215454",
  appId: "1:1019066215454:web:eb0168a7da87b92f1a520f",
  measurementId: "G-02352SQ31Z"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);