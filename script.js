// Load existing users or initialize
let users = JSON.parse(localStorage.getItem("users")) || [];
currentUser = JSON.parse(localStorage.getItem("currentUser"));

function getUserIndex(email) {
  return users.findIndex(user => user.email === email);
}


// Sign Up
const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("signupName").value;
    const email = document.getElementById("signupEmail").value;
    const password = document.getElementById("signupPassword").value;

    const exists = users.some(user => user.email === email);
    if (exists) {
      alert("User already exists!");
      return;
    }

    
    users.push({ name, email, password, friends: [] });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Account created. Please log in.");
    window.location.href = "index.html";
  });
}


// Log In
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const user = users.find(user => user.email === email && user.password === password);
    if (user) {
      localStorage.setItem("currentUser", JSON.stringify(user));
      window.location.href = "jhome.html";
    } else {
      alert("Invalid credentials!");
    }
  });
}

if (window.location.pathname.includes("jhome.html")) {
  if (!currentUser) {
    window.location.href = "index.html";
  } else {
    document.getElementById("welcome").textContent = `Welcome, ${currentUser.name}!`;
    showSuggestions();
    showFriends();
  }
}

// Show Suggested Friends
function showSuggestions() {
  const suggestionsList = document.getElementById("suggestionsList");
  suggestionsList.innerHTML = "";

  users.forEach(user => {
    if (user.email !== currentUser.email) {
      const isFriend = (currentUser.friends || []).includes(user.email);
      if (!isFriend) {
        const li = document.createElement("li");
        li.textContent = user.name + " ";

        const btn = document.createElement("button");
        btn.textContent = "Add Friend";
        btn.onclick = () => addFriend(user.email, getUserIndex(currentUser.email));
        li.appendChild(btn);
        suggestionsList.appendChild(li);
      }
    }
  });
}

// Show Friend List
function showFriends() {
  const friendList = document.getElementById("friendList");
  friendList.innerHTML = "";

  (currentUser.friends || []).forEach(friendEmail => {
    const friend = users.find(u => u.email === friendEmail);
    if (friend) {
      const li = document.createElement("li");
      li.textContent = friend.name + " ";

      const btn = document.createElement("button");
      btn.textContent = "Unfriend";
      btn.onclick = () => unFriend(friend.email, getUserIndex(currentUser.email));
      li.appendChild(btn);
      friendList.appendChild(li);
    }
  });
}

// Add Friend (your function with improvements)
function addFriend(friendId, userId) {
  users = JSON.parse(localStorage.getItem("users")) || [];
  currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if (!Array.isArray(currentUser.friends)) {
    currentUser.friends = [];
  }

  if (!currentUser.friends.includes(friendId)) {
    currentUser.friends.push(friendId);
  }

  users[userId] = currentUser;
  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("currentUser", JSON.stringify(currentUser));

  showSuggestions();
  showFriends();
}

// Unfriend
function unFriend(removeFriendId, userId) {
  users = JSON.parse(localStorage.getItem("users")) || [];
  currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const index = currentUser.friends.indexOf(removeFriendId);
  if (index !== -1) {
    currentUser.friends.splice(index, 1);
  }

  users[userId] = currentUser;
  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("currentUser", JSON.stringify(currentUser));

  showSuggestions();
  showFriends();
}


// Logout
function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
}