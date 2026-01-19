// Simple mock credentials
const USERNAME = "siva";
const PASSWORD = "12345";

document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const errorMsg = document.getElementById("error-message");

  if (username === USERNAME && password === PASSWORD) {
    errorMsg.style.color = "green";
    errorMsg.textContent = "Login successful! Redirecting...";
    // Redirect to dashboard (example)
    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 1500);
  } else {
    errorMsg.textContent = "Invalid username or password!";
  }
});
