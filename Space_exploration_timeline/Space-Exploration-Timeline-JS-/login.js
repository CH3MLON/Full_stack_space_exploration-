// ============================================================
// login.js — Authentication Logic
// Simulates a backend database using browser localStorage.
// Allows open registration and validates existing users.
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const messageBox = document.getElementById("messageBox");

  // Database Keys
  const DB_KEY = "space_timeline_users";
  const SESSION_KEY = "space_timeline_currentUser";

  // Helper: Display message
  function showMessage(text, isError = true) {
    messageBox.textContent = text;
    messageBox.classList.remove("hidden");
    if (isError) {
      messageBox.className = "text-sm p-3 rounded-lg text-center font-semibold bg-red-500/20 text-red-400 border border-red-500/30";
    } else {
      messageBox.className = "text-sm p-3 rounded-lg text-center font-semibold bg-green-500/20 text-green-400 border border-green-500/30";
    }
  }

  // Handle Form Submission
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    if (!username || !password) {
      showMessage("Please enter both username and passcode.");
      return;
    }

    // 1. Fetch our simulated "Database" from localStorage
    let usersDb = JSON.parse(localStorage.getItem(DB_KEY)) || [];

    // 2. Check if user exists
    const existingUser = usersDb.find(u => u.username === username);

    if (existingUser) {
      // Validate password
      if (existingUser.password === password) {
        showMessage(`Welcome back, ${username}! Launching...`, false);
        loginSuccess(username);
      } else {
        showMessage("Access Denied: Incorrect passcode.");
      }
    } else {
      // 3. User doesn't exist -> Open Registration
      const newUser = {
        username: username,
        password: password,
        createdAt: new Date().toISOString()
      };
      
      usersDb.push(newUser);
      localStorage.setItem(DB_KEY, JSON.stringify(usersDb));
      
      showMessage(`Welcome new explorer! Credentials saved. Launching...`, false);
      loginSuccess(username);
    }
  });

  // Handle successful login
  function loginSuccess(username) {
    // Save current active session
    localStorage.setItem(SESSION_KEY, username);
    
    // Redirect to the main application after a short delay for effect
    setTimeout(() => {
      window.location.href = "timeline.html";
    }, 1200);
  }
});
