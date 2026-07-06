// Language Dropdown
const language = document.getElementById("language");

language.addEventListener("change", function () {

    let selected = this.value;

    if (selected === "en") {
        alert("Language changed to English");
    }
    else if (selected === "hi") {
        alert("Language changed to Hindi");
    }
    else if (selected === "kn") {
        alert("Language changed to Kannada");
    }

});


// Sign In Button
const signin = document.getElementById("signin");

signin.addEventListener("click", function () {

    window.location.href = "signin.html";

});


// Get Started Button
const start = document.querySelector(".start");

start.addEventListener("click", function () {

    let email = document.getElementById("email").value;

    if (email === "") {

        alert("Please enter your email.");

    } else {

        alert("Welcome to Netflix!\n\nEmail: " + email);

    }

});