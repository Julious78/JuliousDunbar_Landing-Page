// Mobile Menu

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Contact Form

document
    .getElementById("contactForm")
    .addEventListener("submit", function(e) {

    e.preventDefault();

    alert("Thank you! Your message has been received.");

    this.reset();
});
