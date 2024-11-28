<<<<<<< HEAD
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
//import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyArbVuvVAV2CBdzOOkWnRg1yLageirhE3c",
  authDomain: "group7-3f364.firebaseapp.com",
  databaseURL: "https://group7-3f364-default-rtdb.europe-west1.firebasedatabase.app",
=======
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyArbVuvVAV2CBdzOOkWnRg1yLageirhE3c",
  authDomain: "group7-3f364.firebaseapp.com",
  databaseURL:
    "https://group7-3f364-default-rtdb.europe-west1.firebasedatabase.app",
>>>>>>> e60a0bab1d2c4af7e8e0ad1e7040cf9bc74c9882
  projectId: "group7-3f364",
  storageBucket: "group7-3f364.firebasestorage.app",
  messagingSenderId: "530290821616",
  appId: "1:530290821616:web:a78f1e19e26bd1449d3535",
<<<<<<< HEAD
  measurementId: "G-KWRGXZ7VV8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
//const analytics = getAnalytics(app);
export const auth = getAuth(app);
export default app;
=======
  measurementId: "G-KWRGXZ7VV8",
};

const app = initializeApp(firebaseConfig);
export const database = getDatabase(app);
>>>>>>> e60a0bab1d2c4af7e8e0ad1e7040cf9bc74c9882
