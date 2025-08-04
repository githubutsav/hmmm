document.getElementById("admin-login-button").addEventListener("click", function() {
    const username = document.getElementById("admin-username").value;
    const password = document.getElementById("admin-password").value;
  
    const errorMessage = document.getElementById("admin-error");
  
    // Check username and password
    if (username !== "ADMIN01") {
      errorMessage.textContent = "Incorrect username";
      errorMessage.style.display = "block";
    } else if (password !== "Admin123") {
      errorMessage.textContent = "Incorrect password";
      errorMessage.style.display = "block";
    } else {
      // Redirect to dashboard
      window.location.href = "index.html";
    }
  });