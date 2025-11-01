import { db } from "./firebaseConfig.js";
import { ref, push, onChildAdded } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";

const chatBox = document.getElementById("chat-box");
const messageInput = document.getElementById("message");
const sendBtn = document.getElementById("sendBtn");

// Reference to "messages" node in Firebase
const messagesRef = ref(db, "messages");

// Send message
sendBtn.addEventListener("click", () => {
  const message = messageInput.value;
  if (message.trim() !== "") {
    push(messagesRef, {
      text: message,
      timestamp: Date.now()
    });
    messageInput.value = "";
  }
});

// Receive messages
onChildAdded(messagesRef, (data) => {
  const msg = data.val();
  const p = document.createElement("p");
  p.textContent = msg.text;
  chatBox.appendChild(p);
  chatBox.scrollTop = chatBox.scrollHeight;
});
