
document.addEventListener("DOMContentLoaded", function () {
    const yearSpan = document.getElementById("year");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});

window.addEventListener("scroll", function () {
    const btn = document.getElementById("to-top");
    if (!btn) return;

    if (window.scrollY > 250) {
        btn.style.display = "block";
    } else {
        btn.style.display = "none";
    }
});

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}

const contactForm = document.getElementById("contact-form");
if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();
        alert("Děkujeme za zprávu a děkujeme, že nám pomáháte se nadále zlepšovat.");
        contactForm.reset();
    });
}
