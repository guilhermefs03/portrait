// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBLM79x30vi87nujsKLFhcc9j4EmlzlmF0",
  authDomain: "portrait-18b78.firebaseapp.com",
  projectId: "portrait-18b78",
  storageBucket: "portrait-18b78.firebasestorage.app",
  messagingSenderId: "201230744236",
  appId: "1:201230744236:web:6f09fa5b7d9da6f6397d09",
  measurementId: "G-G452L7M4TY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
