// Hero buttons scroll to their sections
document.getElementById("myWork").addEventListener("click", () => {
    document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("myContact").addEventListener("click", () => {
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
});

// Send the contact form without reloading the page
const form = document.querySelector(".contactForm");
const statusMsg = document.getElementById("formStatus");
const sendBtn = document.getElementById("sendBtn");

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    sendBtn.disabled = true;
    sendBtn.textContent = "Sending...";

    try {
        const response = await fetch(form.action, {
            method: "POST",
            body: new FormData(form),
            headers: { Accept: "application/json" }
        });

        if (response.ok) {
            statusMsg.textContent = "Thanks! Your message has been sent.";
            statusMsg.style.color = "rgb(0, 255, 128)";
            form.reset();
        } else {
            throw new Error("Failed");
        }
    } 
    catch (error) {
        statusMsg.textContent = "Something went wrong. Please try again.";
        statusMsg.style.color = "hsl(11, 85%, 50%)";
    }

    sendBtn.disabled = false;
    sendBtn.textContent = "Send Message";
});
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector("i");

function applyTheme(theme) {
    document.body.classList.toggle("light", theme === "light");
    themeIcon.className = theme === "light" ? "fa-solid fa-moon" : "fa-solid fa-sun";
}

applyTheme(localStorage.getItem("theme") || "dark");

themeToggle.addEventListener("click", () => {
    const next = document.body.classList.contains("light") ? "dark" : "light";
    localStorage.setItem("theme", next);
    applyTheme(next);
});