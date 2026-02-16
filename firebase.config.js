// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAyziFmiskxH8rB4DG2cN2M6N4SePp9onE",
  authDomain: "products-recommendation-fc8b7.firebaseapp.com",
  projectId: "products-recommendation-fc8b7",
  storageBucket: "products-recommendation-fc8b7.firebasestorage.app",
  messagingSenderId: "276136714185",
  appId: "1:276136714185:web:b149c111da98b3bbb01218",
  measurementId: "G-GJE64VRRCD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);