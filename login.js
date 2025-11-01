// Import Firebase modules from CDN
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

// ✅ Correct Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBv2eh53Td_GYoW0KgwpqDOUZEeyYToBGc",
  authDomain: "intracollegewebapplication.firebaseapp.com",
  projectId: "intracollegewebapplication",
  storageBucket: "intracollegewebapplication.appspot.com", // ✅ fixed
  messagingSenderId: "620385514524",
  appId: "1:620385514524:web:5fd28daba245881cdd9bd9",
  measurementId: "G-HFBVZRD4DJ"
};


// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Password show/hide toggle
const passwordInput = document.getElementById("loginPassword");
const togglePassword = document.getElementById("togglePassword");
if (togglePassword && passwordInput) {
  togglePassword.addEventListener("click", function () {
    if (passwordInput.type === "password") {
      passwordInput.type = "text";
      togglePassword.textContent = "👁️"; // closed eye
    } else {
      passwordInput.type = "password";
      togglePassword.textContent = "👁️"; // open eye
    }
  });
}

// ✅ Handle login form submit
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();
  const errorMsg = document.getElementById("errorMsg");

  if (!email || !password) {
    if (errorMsg) errorMsg.textContent = "Please enter both email and password.";
    return;
  }

  signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      alert("Login Successful!");
      window.location.href = "index.html"; // Redirect to home page
    })
    .catch((error) => {
      if (errorMsg) {
        if (
          error.code === "auth/user-not-found" ||
          error.code === "auth/wrong-password"
        ) {
          errorMsg.textContent = "Invalid email or password.";
        } else if (error.code === "auth/invalid-email") {
          errorMsg.textContent = "Please enter a valid email address.";
        } else {
          errorMsg.textContent = "Error: " + error.message;
        }
      } else {
        alert("Error: " + error.message);
      }
    });
});

// ✅ Keep user logged in after refresh
onAuthStateChanged(auth, (user) => {
  if (user) {
    console.log("User logged in:", user.email);
  }
});

// ✅ Logout button
document.getElementById("logoutBtn")?.addEventListener("click", function () {
  signOut(auth).then(() => {
    alert("Logged out!");
    window.location.href = "login.html";
  });
});
