// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TODO: FIX THIS FUCKING THING
// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional

// NOTE THAT THIS IS VERY BAD PRACTICE AND USUALLY YOU'D USE A .ENV FILE OR SMTHN
// THIS IS JUST TO MAKE THE EXAMPLE EASY TO WORK WITH. see the hw for more info.
// DON'T DO THIS FOR THE FINAL PROJECT. USE .env file for the final project (also for your technical assessment)
const firebaseConfig = {
  apiKey: "AIzaSyCAUlGaFiOxcF7uRgPGiyt8tf809FMeqgM",
  authDomain: "fir-example-f25.firebaseapp.com",
  projectId: "fir-example-f25",
  storageBucket: "fir-example-f25.firebasestorage.app",
  messagingSenderId: "907343852635",
  appId: "1:907343852635:web:28164fb34f52c5a842fb7e",
};


// Initialize Firebase, firestore database
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
// you can also do const db = getFirestore(app); and then export { db };, doesn't matter.