import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics, isSupported } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCng-VAUZdPZk3izW_NcQh_bUNAfcYsscc",
  authDomain: "socio-2ebf5.firebaseapp.com",
  projectId: "socio-2ebf5",
  storageBucket: "socio-2ebf5.firebasestorage.app",
  messagingSenderId: "707611671612",
  appId: "1:707611671612:web:a658efd7498d76ef6fd739",
  measurementId: "G-54GZVWCYQ0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Analytics is optional and might not work in all environments (like Metro) without specific native setup
let analytics;
isSupported().then((supported) => {
  if (supported) {
    analytics = getAnalytics(app);
  }
});

export { app, auth, analytics };
