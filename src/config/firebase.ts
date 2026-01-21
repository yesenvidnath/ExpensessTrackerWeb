import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyApc2RtKz3ibZgzfE4tQ99a4Sjc8PgKjG8",
  authDomain: "expensesstrackapp.firebaseapp.com",
  projectId: "expensesstrackapp",
  storageBucket: "expensesstrackapp.firebasestorage.app",
  messagingSenderId: "801972116080",
  appId: "1:801972116080:web:1d9dfaa54cec2275fcf2b5",
  measurementId: "G-LT4WXDPS1D",
  databaseURL: "https://expensesstrackapp-default-rtdb.firebaseio.com"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication
export const auth = getAuth(app);

// Initialize Realtime Database
export const db = getDatabase(app);

export default app;
