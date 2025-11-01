import { auth } from "./firebaseConfig.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

// Check if user is logged in
onAuthStateChanged(auth, (user) => {
    if (user) {
        document.getElementById("userEmail").textContent = `Logged in as: ${user.email}`;
    } else {
        // If not logged in, redirect to login page
        window.location.href = "login.html";
    }
});
