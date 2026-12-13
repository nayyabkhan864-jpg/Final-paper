
/* =====================================
   FAIZA FIDA - PORTFOLIO JAVASCRIPT
===================================== */

// 1. Welcome Message Button

const welcomeButton = document.getElementById("welcomeButton");
const welcomeMessage = document.getElementById("welcomeMessage");

welcomeButton.addEventListener("click", function () {

    welcomeMessage.textContent =
        "Welcome to my portfolio! I'm Faiza Fida. Thank you for stopping by and taking a look at my learning journey.";

    welcomeMessage.classList.add("show");

    welcomeButton.innerHTML =
        'Hello, and welcome! <i class="bi bi-check-circle"></i>';

    welcomeButton.disabled = true;
});


// 2. Contact Form Validation

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");
    const formMessage = document.getElementById("formMessage");

    // Clear previous messages

    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    formMessage.textContent = "";

    let isValid = true;

    // Name validation

    if (name === "") {
        nameError.textContent = "Please enter your name.";
        isValid = false;
    }

    // Email validation

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        emailError.textContent = "Please enter your email.";
        isValid = false;
    } else if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
    }

    // Message validation

    if (message === "") {
        messageError.textContent = "Please write a message.";
        isValid = false;
    }

    // Final result

    if (isValid) {

        formMessage.textContent =
            "Thank you! Your form has been validated successfully.";

        contactForm.reset();

    } else {

        formMessage.textContent =
            "Please correct the highlighted fields.";

        formMessage.style.color = "#b34e68";
    }

});


// 3. Automatic Footer Year

const currentYear = document.getElementById("currentYear");

currentYear.textContent = new Date().getFullYear();


// 4. Console Welcome

console.log("Welcome to Faiza Fida's Portfolio!");
