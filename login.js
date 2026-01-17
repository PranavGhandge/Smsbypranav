let username = document.getElementById("username");
let password = document.getElementById("password");
let usernameError = document.getElementById("usernameError");
let passwordError = document.getElementById("passwordError");
let btn = document.querySelector("button");

btn.addEventListener("click", () => {

    if (username.value.length === 0) {
        usernameError.innerText = "Please Enter Username";
        usernameError.style.color = "red";
        usernameError.style.fontWeight = "700";
        return;
    }

    if (password.value.length === 0) {
        passwordError.innerText = "Please Enter Password";
        passwordError.style.color = "red";
        passwordError.style.fontWeight = "700";
        return;
    }

    if (username.value !== "Admin") {
        usernameError.innerText = "Please Enter Valid Username";
        usernameError.style.color = "red";
        usernameError.style.fontWeight = "700";
        return;
    }

    if (password.value !== "1234") {
        passwordError.innerText = "Please Enter Valid Password";
        passwordError.style.color = "red";
        passwordError.style.fontWeight = "700";
        return;
    }

    passwordError.innerText = "Login Successful";
    passwordError.style.color = "green";
    passwordError.style.fontWeight = "700";
    setTimeout(() => {
        window.location.replace("dashboard.html")
    }, 500);
});

username.addEventListener("input", () => {
    usernameError.innerText = "";
});

password.addEventListener("input", () => {
    passwordError.innerText = "";
});
