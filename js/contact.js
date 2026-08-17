const contactForm = document.getElementById("contact-form");
const contactMessageResult = document.getElementById("contact-message-result");

function validateEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const requiredFields = contactForm.querySelectorAll("[required]");
    let formIsValid = true;

    requiredFields.forEach(field => {
        if (field.value.trim() === "") {
            formIsValid = false;
        }
    });

    if (!formIsValid) {
        contactMessageResult.textContent = "Please complete all required fields.";
        return;
    }

    const email = document.getElementById("contact-email").value.trim();

    if (!validateEmail(email)) {
        contactMessageResult.textContent = "Please enter a valid email address.";
        return;
    }

    contactMessageResult.textContent = "Contact form information is valid.";
});