var socket = io();

var messages = document.getElementById("messages");
var activeUsers = document.getElementById("active-users");
var form = document.getElementById("form");
var input = document.getElementById("input");

// Username modal elements
var usernameModal = document.getElementById("username-modal");
var usernameInput = document.getElementById("username-input");
var joinBtn = document.getElementById("join-btn");
var username = "";

socket.on("connect", () => {
    console.log("Connected! My socket ID is:", socket.id);
    localStorage.setItem("USER_ID", socket.id);
});

// Handle username submission
joinBtn.addEventListener("click", function () {
    var name = usernameInput.value.trim();
    if (name) {
        username = name;
        socket.emit("set username", username);
        usernameModal.classList.add("hidden");
    }
});

// Allow Enter key to submit username
usernameInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        joinBtn.click();
    }
});

form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (input.value) {
        socket.emit("chat message", input.value);
        input.value = "";
    }
});

socket.on("chat message", function (msg) {
    var item = document.createElement("li");
    item.textContent = msg;
    messages.appendChild(item);
    // Auto-scroll within the message box
    messages.scrollTop = messages.scrollHeight;
});

socket.on("ongoing chats", function (chats) {
    messages.innerHTML = "";
    for (var i = 0; i < chats.length; i++) {
        var item = document.createElement("li");
        item.textContent = chats[i];
        messages.appendChild(item);
        // Auto-scroll within the message box
        messages.scrollTop = messages.scrollHeight;
    }
})


// Listen for active users updates
socket.on("active users", function (users) {
  activeUsers.innerHTML = "";
  console.log(users);
  users.forEach(function (user) {
    var item = document.createElement("li");
    item.textContent = user.name || "Anonymous";
    activeUsers.appendChild(item);
  });
});
