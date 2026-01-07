
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyB5ANZ_b7yCl83aXh5A8MOLmA9Wkb1nCGU",
  authDomain: "ct-auth-c6471.firebaseapp.com",
  projectId: "ct-auth-c6471",
  storageBucket: "ct-auth-c6471.appspot.com", // ✅ fixed
  messagingSenderId: "406228783416",
  appId: "1:406228783416:web:fa4a185221a435a20c71cd",
  measurementId: "G-G3F5ZZNSWX"
};
  
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
