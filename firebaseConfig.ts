// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";


// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional

// NOTE THAT THIS IS VERY BAD PRACTICE AND USUALLY YOU'D USE A .ENV FILE OR SMTHN
// THIS IS JUST TO MAKE THE EXAMPLE EASY TO WORK WITH. see the hw for more info.
// DON'T DO THIS FOR THE FINAL PROJECT. USE .env file for the final project (also for your technical assessment)
const firebaseConfig = {
  apiKey: "AIzaSyBi3G3J1NPGpSY0zJYKvTGW2qM62fNyh7k",
  authDomain: "fir-example-s26.firebaseapp.com",
  projectId: "fir-example-s26",
  storageBucket: "fir-example-s26.firebasestorage.app",
  messagingSenderId: "848029061208",
  appId: "1:848029061208:web:b8ca3b84a15e5bc823fa2d"
};


// Initialize Firebase, firestore database
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
// you can also do const db = getFirestore(app); and then export { db };, doesn't matter.