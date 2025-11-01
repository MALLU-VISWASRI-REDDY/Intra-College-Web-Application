// Import Firebase modules from CDN
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBv2eh53Td_GYoW0KgwpqDOUZEeyYToBGc",
  authDomain: "intracollegewebapplication.firebaseapp.com",
  projectId: "intracollegewebapplication",
  storageBucket: "intracollegewebapplication.appspot.com", // ✅ fixed
  messagingSenderId: "620385514524",
  appId: "1:620385514524:web:5fd28daba245881cdd9bd9",
  measurementId: "G-HFBVZRD4DJ"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Handle registration
document.getElementById("registerForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("registerEmail").value.trim();
  const password = document.getElementById("registerPassword").value.trim();

  createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      alert("Registration Successful! You can now login.");
      window.location.href = "login.html";
    })
    .catch((error) => {
      alert("Error: " + error.message);
    });
});
