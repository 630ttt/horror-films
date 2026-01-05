function loginUser() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const errorMsg = document.getElementById("error-msg");

    // Simple demo login
    if (username === "admin" && password === "horror123") {
        document.getElementById("login-section").style.display = "none";
        document.getElementById("main-content").style.display = "block";
    } else {
        errorMsg.textContent = "Invalid username or password";
    }

    return false; // prevent page reload
}
