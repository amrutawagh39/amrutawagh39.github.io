
// Get the theme button
const themeButton = document.getElementById("theme-toggle");

// Check previously selected theme
const savedTheme = localStorage.getItem("portfolio-theme");

// Apply saved theme
if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeButton.textContent = "☀️";
}

// Theme switching function
themeButton.addEventListener("click", function () {

    // Toggle light theme
    document.body.classList.toggle("light-theme");

    // Check current theme
    const isLight = document.body.classList.contains("light-theme");

    // Change button icon
    themeButton.textContent = isLight ? "☀️" : "🌙";

    // Save selected theme
    localStorage.setItem(
        "portfolio-theme",
        isLight ? "light" : "dark"
    );

});


const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        const successMessage = document.getElementById("form-success");
        const errorMessage = document.getElementById("form-error");

        successMessage.hidden = true;
        errorMessage.hidden = true;

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        try {
            const response = await fetch(
                "https://formspree.io/f/moewvvbv",
                {
                    method: "POST",
                    body: new FormData(contactForm),
                    headers: {
                        "Accept": "application/json"
                    }
                }
            );

            if (response.ok) {
                contactForm.reset();
                successMessage.hidden = false;
            } else {
                errorMessage.hidden = false;
            }

        } catch (error) {
            errorMessage.hidden = false;
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = "Send Message →";
        }
    });
}


document.querySelectorAll(".skill-header").forEach(button => {
    button.addEventListener("click", () => {
        const category = button.closest(".skill-category");
        category.classList.toggle("active");
    });
});
    