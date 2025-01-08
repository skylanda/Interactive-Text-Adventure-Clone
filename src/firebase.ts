// Import statements should be at the top
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyArbVuvVAV2CBdzOOkWnRg1yLageirhE3c",
  authDomain: "group7-3f364.firebaseapp.com",
  databaseURL:
    "https://group7-3f364-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "group7-3f364",
  storageBucket: "group7-3f364.appspot.com",
  messagingSenderId: "530290821616",
  appId: "1:530290821616:web:a78f1e19e26bd1449d3535",
  measurementId: "G-KWRGXZ7VV8",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const database = getDatabase(app);
const provider = new GoogleAuthProvider();

export default app;
