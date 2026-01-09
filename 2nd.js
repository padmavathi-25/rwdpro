function showRegister() {
    document.getElementById("login-form").style.display = "none";
    document.getElementById("register-form").style.display = "block";
    document.getElementById("form-title").innerText = "Register";
}

function showLogin() {
    document.getElementById("register-form").style.display = "none";
    document.getElementById("login-form").style.display = "block";
    document.getElementById("form-title").innerText = "Login";
}

function login() {
    let user = document.getElementById("login-username").value;
    let pass = document.getElementById("login-password").value;

    if (user === "" || pass === "") {
        alert("Please enter username and password!");
    } else {
        alert("Login Successful!");
    }
}

function register() {
    let user = document.getElementById("reg-username").value;
    let email = document.getElementById("reg-email").value;
    let pass = document.getElementById("reg-password").value;

    if (user === "" || email === "" || pass === "") {
        alert("Please fill all fields!");
    } else {
        alert("Registration Successful!");
        showLogin();
    }
}