
import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDe9hVLmdWf-5nfyh-cTiLlj1qwlGwTuAQ",
  authDomain: "gogul-portfolio.firebaseapp.com",
  databaseURL: "https://gogul-portfolio-default-rtdb.firebaseio.com",
  projectId: "gogul-portfolio",
  storageBucket: "gogul-portfolio.firebasestorage.app",
  messagingSenderId: "656442102820",
  appId: "1:656442102820:web:3d70be7c275f7e44ab74b1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Analytics conditionally
const analytics = isSupported().then(yes => yes ? getAnalytics(app) : null);

// Initialize Firestore
const db = getFirestore(app);

// Initialize Auth
const auth = getAuth(app);

export { app, analytics, db, auth };
