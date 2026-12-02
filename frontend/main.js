// JavaScript will be added in Phase 4 for the visitor counter
console.log("Resume loaded successfully");

// Added JS here to rotate the roles in the hero section.
const roles = ["Engineer", "Analyst", "Architect", "Scientist"];
const roleEl = document.getElementById("rotating-role");
if (roleEl && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let roleIndex = 0;
    setInterval(() => {
        roleEl.classList.add("fade-out");
        setTimeout(() => {
            roleIndex = (roleIndex + 1) % roles.length;
            roleEl.textContent = roles[roleIndex];
            roleEl.classList.remove("fade-out");
        }, 350); // matches the 0.35s CSS transition
    }, 4000);
}

const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");

if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        navToggle.classList.toggle("open", isOpen);
        navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Auto-close the menu when a nav link is tapped on mobile
    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            navToggle.classList.remove("open");
            navToggle.setAttribute("aria-expanded", "false");
        });
    });
}