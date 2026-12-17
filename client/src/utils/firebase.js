// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getAuth, GoogleAuthProvider} from "firebase/auth"

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interviewai-f759f.firebaseapp.com",
  projectId: "interviewai-f759f",
  storageBucket: "interviewai-f759f.firebasestorage.app",
  messagingSenderId: "426810569444",
  appId: "1:426810569444:web:2f1ba4c88e06ab8d1e32f1",
  measurementId: "G-SHF3JV0VVP"
};


// Do not initialize Firebase until local credentials are configured.
const configured = Boolean(firebaseConfig.apiKey?.trim());
const app = configured ? initializeApp(firebaseConfig) : null;
const auth = app ? getAuth(app) : null;
const provider = app ? new GoogleAuthProvider() : null;

export { auth, provider };
