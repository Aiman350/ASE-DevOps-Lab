const form = document.getElementById("contactForm");

if (form) {

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const fullname = document.getElementById("fullname").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const institute = document.getElementById("institute").value.trim();
        const domain = document.getElementById("domain").value;
        const message = document.getElementById("message").value.trim();

        const formMessage = document.getElementById("formMessage");

        // Empty Fields Validation
        if (
            fullname === "" ||
            email === "" ||
            phone === "" ||
            institute === "" ||
            domain === "" ||
            message === ""
        ) {
            formMessage.innerHTML = "Please fill all fields.";
            formMessage.style.color = "red";
            return;
        }

        // Email Validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            formMessage.innerHTML = "Please enter a valid email address.";
            formMessage.style.color = "red";
            return;
        }

        // Phone Number Validation (11 digits)
        const phonePattern = /^\d{11}$/;

        if (!phonePattern.test(phone)) {
            formMessage.innerHTML = "Phone number must be exactly 11 digits.";
            formMessage.style.color = "red";
            return;
        }

        // Message Length Validation
        if (message.length < 20) {
            formMessage.innerHTML = "Message must contain at least 20 characters.";
            formMessage.style.color = "red";
            return;
        }

        form.reset();
formMessage.innerHTML = "Form submitted successfully!";
formMessage.style.color = "green";

    });

}

