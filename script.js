function checkPassword() {

    const password = document.getElementById("password").value;
    const result = document.getElementById("result");
    const suggestion = document.getElementById("suggestion");

    let score = 0;

    // Length Check
    if (password.length >= 8) {
        score++;
    }

    // Uppercase Check
    if (/[A-Z]/.test(password)) {
        score++;
    }

    // Lowercase Check
    if (/[a-z]/.test(password)) {
        score++;
    }

    // Number Check
    if (/[0-9]/.test(password)) {
        score++;
    }

    // Special Character Check
    if (/[@#$%^&*!]/.test(password)) {
        score++;
    }

    // Strength Result
    if (score <= 2) {
        result.innerHTML = "Password Strength: Weak ❌";
        suggestion.innerHTML = "Try adding uppercase letters, numbers, and symbols.";
    }
    else if (score <= 4) {
        result.innerHTML = "Password Strength: Medium ⚠️";
        suggestion.innerHTML = "Add more complexity to improve security.";
    }
    else {
        result.innerHTML = "Password Strength: Strong ✅";
        suggestion.innerHTML = "Your password looks secure.";
    }
}