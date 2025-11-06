// ------------------
// Firebase Config
// ------------------
const firebaseConfig = {
  apiKey: "AIzaSyCe90lgUpeeAY_l1vTniNTftPnr9_vVjDI",
  authDomain: "new-app-459.firebaseapp.com",
  databaseURL: "https://new-app-459-default-rtdb.firebaseio.com/",
  projectId: "new-app-459",
  storageBucket: "new-app-459.firebasestorage.app",
  messagingSenderId: "965960544195",
  appId: "1:965960544195:web:5ad65ef486e2a541389776"
};

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.2/firebase-app.js";
import { getDatabase, ref, push, onChildAdded } from "https://www.gstatic.com/firebasejs/10.7.2/firebase-database.js";

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const msgRef = ref(db, "messages");

// ------------------
// Send Message
// ------------------
document.getElementById("sendBtn").addEventListener("click", () => {
  const msg = document.getElementById("messageInput").value;

  if (!msg.trim()) return;

  push(msgRef, msg);
  document.getElementById("messageInput").value = "";
});

// ------------------
// Receive Messages
// ------------------
onChildAdded(msgRef, (data) => {
  const messageDiv = document.createElement("div");
  messageDiv.className = "message";
  messageDiv.innerText = data.val();
  document.getElementById("messages").appendChild(messageDiv);
});
