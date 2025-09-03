// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB9-yzcMNKAR9WmiPNRrfIhDplQ1DIB4vc",
  authDomain: "squadup-b88ac.firebaseapp.com",
  projectId: "squadup-b88ac",
  storageBucket: "squadup-b88ac.appspot.com",
  messagingSenderId: "266559594384",
  appId: "1:266559594384:web:c199e57507b03ea09b1d15",
  measurementId: "G-H59CFJ9NNW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize and export Cloud Firestore
export const db = getFirestore(app);

// Initialize and export Firebase Authentication
export const auth = getAuth(app);
