document.getElementById("loginBtn").addEventListener("click", () => {
    const user = document.getElementById("username").value.trim();
    const pass = document.getElementById("password").value.trim();

    if (user === "student" && pass === "12345") {
        // ✅ SAVE USERNAME
        localStorage.setItem("username", user);

        window.location.href = "../html/dashboard.html";
    } else {
        alert("Invalid credentials");
    }
});
