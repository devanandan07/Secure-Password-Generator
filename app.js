// Generate password
document.getElementById("generate").addEventListener("click", function () {
    const length = document.getElementById("length").value;
    const useUpper = document.getElementById("uppercase").checked;
    const useLower = document.getElementById("lowercase").checked;
    const useNumber = document.getElementById("numbers").checked;
    const useSymbol = document.getElementById("symbols").checked;

    let upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let lower = "abcdefghijklmnopqrstuvwxyz";
    let numbers = "0123456789";
    let symbols = "!@#$%^&*()_+=-<>?/{}[]~";

    let chars = "";
    if (useUpper) chars += upper;
    if (useLower) chars += lower;
    if (useNumber) chars += numbers;
    if (useSymbol) chars += symbols;

    if (!chars) {
        alert("Select at least one character type!");
        return;
    }

    let password = "";
    for (let i = 0; i < length; i++) {
        password += chars[Math.floor(Math.random() * chars.length)];
    }

    document.getElementById("password").value = password;
});

// Copy password
document.getElementById("copy").addEventListener("click", function () {
    const passField = document.getElementById("password");
    if (!passField.value) {
        alert("No password to copy!");
        return;
    }
    passField.select();
    document.execCommand("copy");
    alert("Password copied!");
});

// Show / Hide password
document.getElementById("togglePassword").addEventListener("click", function () {
    const passField = document.getElementById("password");
    if (passField.type === "password") {
        passField.type = "text";
        this.textContent = "🙈";
    } else {
        passField.type = "password";
        this.textContent = "👁️";
    }
});
