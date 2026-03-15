const form = document.getElementById("feedback-form");
const username = document.getElementById("username");
const email = document.getElementById("email");
const comments = document.getElementById("comments");
const countDisplay = document.getElementById("count");
const tooltip = document.getElementById("tooltip");
const feedbackDisplay = document.getElementById("feedback-display");

const usernameError = document.getElementById("username-error");
const emailError = document.getElementById("email-error");
const commentsError = document.getElementById("comments-error");

// Character counting
comments.addEventListener("input", function () {
    countDisplay.textContent = comments.value.length;
});

// Event delegation for tooltips
form.addEventListener("mouseover", function (event) {
    if (event.target.classList.contains("tooltip-input")) {
        tooltip.textContent = event.target.dataset.tooltip;
        tooltip.style.display = "block";
    }
});

form.addEventListener("mousemove", function (event) {
    if (event.target.classList.contains("tooltip-input")) {
        tooltip.style.left = event.pageX + 15 + "px";
        tooltip.style.top = event.pageY + 15 + "px";
    }
});

form.addEventListener("mouseout", function (event) {
    if (event.target.classList.contains("tooltip-input")) {
        tooltip.style.display = "none";
    }
});

// Event bubbling and delegation for input fields
form.addEventListener("input", function (event) {
    if (event.target.id === "username") {
        usernameError.textContent = "";
    }

    if (event.target.id === "email") {
        emailError.textContent = "";
    }

    if (event.target.id === "comments") {
        commentsError.textContent = "";
    }
});

// Keyboard event
form.addEventListener("keydown", function (event) {
    if (event.target.id === "comments") {
        countDisplay.textContent = comments.value.length;
    }
});

// Prevent background clicks from triggering form-related events
form.addEventListener("click", function (event) {
    event.stopPropagation();
});

// Background click event
document.body.addEventListener("click", function () {
    tooltip.style.display = "none";
});

form.addEventListener("submit", function (event) {
    event.preventDefault();

    let isValid = true;

    usernameError.textContent = "";
    emailError.textContent = "";
    commentsError.textContent = "";

    const usernameValue = username.value.trim();
    const emailValue = email.value.trim();
    const commentsValue = comments.value.trim();

    if (usernameValue === "") {
        usernameError.textContent = "Please enter your name.";
        isValid = false;
    }

    if (emailValue === "") {
        emailError.textContent = "Please enter your email.";
        isValid = false;
    }

    if (commentsValue === "") {
        commentsError.textContent = "Please enter your comments.";
        isValid = false;
    }

    if (!isValid) {
        return;
    }

    const feedbackEntry = document.createElement("div");
    feedbackEntry.classList.add("feedback-entry");

    feedbackEntry.innerHTML = `
        <h3>${usernameValue}</h3>
        <p class="entry-email">${emailValue}</p>
        <p>${commentsValue}</p>
    `;

    feedbackDisplay.prepend(feedbackEntry);

    form.reset();
    countDisplay.textContent = "0";
});