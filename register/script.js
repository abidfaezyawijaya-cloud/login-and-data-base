// SHOW / HIDE PASSWORD
document.querySelectorAll(".toggle").forEach(icon => {
    icon.addEventListener("click", () => {
        let target = document.getElementById(icon.getAttribute("data-target"));

        if (target.type === "password") {
            target.type = "text";
            icon.textContent = "🙈";
        } else {
            target.type = "password";
            icon.textContent = "👁️";
        }
    });
});


// SUBMIT & VALIDASI
document.getElementById("submitBtn").addEventListener("click", () => {
    
    let username = document.getElementById("username").value.trim();
    let email = document.getElementById("email").value;
    let verifyEmail = document.getElementById("verifyEmail").value;
    let password = document.getElementById("password").value;
    let verifyPassword = document.getElementById("verifyPassword").value;
    let msg = document.getElementById("message");

    function showMsg(text, color) {
        msg.textContent = text;
        msg.style.color = color;
        msg.style.transition = "0.3s";
    }

    // VALIDASI FORM
    if (!username || !email || !verifyEmail || !password || !verifyPassword) {
        showMsg("Semua input harus diisi!", "red");
        return;
    }

    if (username.length < 3) {
        showMsg("Username minimal 3 karakter!", "red");
        return;
    }

    if (email !== verifyEmail) {
        showMsg("Email tidak cocok!", "red");
        return;
    }

    if (password.length < 6) {
        showMsg("Password minimal 6 karakter!", "red");
        return;
    }

    if (password !== verifyPassword) {
        showMsg("Password tidak cocok!", "red");
        return;
    }

    // JIKA SEMUA VALID
    showMsg("Akun berhasil dibuat! ✔", "lightgreen");

    // RESET FORM SETELAH 1 DETIK
    setTimeout(() => {
        document.querySelectorAll("input").forEach(input => {
            input.value = "";
        });

        msg.textContent = "";
    }, 1000);
});
