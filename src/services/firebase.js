// src/services/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { createContext } from "react";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC0-aGohlbkhXrJP7fhnH6rphXNK_79FOU",
  authDomain: "apples-game-91dcf.firebaseapp.com",
  projectId: "apples-game-91dcf",
  storageBucket: "apples-game-91dcf.appspot.com",
  messagingSenderId: "183595553113",
  appId: "1:183595553113:web:0014bcf8ec7650be2d7c48"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firebase services
export const db = getFirestore(app);
export const auth = getAuth(app);

// React context for Firebase
export const FirebaseContext = createContext({
  auth: auth,
  db: db
});

// FirebaseProvider component — declare AFTER db and auth
export const FirebaseProvider = ({ children }) => {
  return (
    <FirebaseContext.Provider value={{ auth, db }}>
      {children}
    </FirebaseContext.Provider>
  );
};
