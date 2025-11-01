// firebaseConfig.js
// firebaseConfig.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth }           from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore }      from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBv2eh53Td_GYoW0KgwpqDOUZEeyYToBGc", // your API key
  authDomain: "intracollegewebapplication.firebaseapp.com",
  projectId: "intracollegewebapplication",
  storageBucket: "intracollegewebapplication.appspot.com",
  messagingSenderId: "620385514524",
  appId: "1:620385514524:web:5fd28daba245881cdd9bd9",
  measurementId: "G-HFBVZRD4DJ"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
