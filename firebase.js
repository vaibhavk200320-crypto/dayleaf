import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCaDTYEB1G-rx_6WKcEkNg-WZpEIy_9y0s",
  authDomain: "dayleaf-484dc.firebaseapp.com",
  projectId: "dayleaf-484dc",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
