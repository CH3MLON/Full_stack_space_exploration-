// ============================================================
// app.js — Application entry point
// Checks authentication, boots the service layer, and
// hands control to the UI component.
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  // 0. Check Authentication Session
  const SESSION_KEY = "space_timeline_currentUser";
  const currentUser = localStorage.getItem(SESSION_KEY);

  if (!currentUser) {
    // If no user is logged in, redirect back to login
    window.location.href = "index.html";
    return;
  }

  // 1. Setup User Session UI
  const userBar = document.getElementById("userBar");
  const userNameDisplay = document.getElementById("userNameDisplay");
  const logoutBtn = document.getElementById("logoutBtn");

  if (userBar && userNameDisplay && logoutBtn) {
    userBar.classList.remove("hidden");
    userNameDisplay.textContent = currentUser;

    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem(SESSION_KEY);
      window.location.href = "index.html";
    });
  }

  // 2. Initialize the service layer with our hardcoded data
  TimelineService.init(timelineData);

  // 3. Mount the timeline UI into the #app container
  TimelineComponent.init("#app");

  // 4. Log confirmation
  console.log(
    `%c🚀 Space Exploration Timeline loaded for user: ${currentUser}`,
    "color: #818cf8; font-size: 14px; font-weight: bold;"
  );
});
