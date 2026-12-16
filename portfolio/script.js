
// =============================
// DARK / LIGHT MODE
// =============================

const themeButton = document.getElementById("theme-toggle");

// Membaca tema yang pernah dipilih
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
    document.body.classList.add("light");
}

function updateThemeButton() {
    if (document.body.classList.contains("light")) {
        themeButton.textContent = "🌙";
    } else {
        themeButton.textContent = "☀️";
    }
}

updateThemeButton();

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("light");

    const currentTheme = document.body.classList.contains("light")
        ? "light"
        : "dark";

    localStorage.setItem("portfolio-theme", currentTheme);
    updateThemeButton();
});

// =============================
// ANIMASI SECTION
// =============================

const sections = document.querySelectorAll(
    ".content-section, .hero"
);

const observer = new IntersectionObserver(
    function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    },
    {
        threshold: 0.12
    }
);

sections.forEach(function (section) {
    observer.observe(section);
});

// =============================
// TAHUN FOOTER
// =============================

const footerText = document.querySelector("footer p");

if (footerText) {
    footerText.textContent =
        "© " + new Date().getFullYear() +
        " K.PORTFOLIO. All Rights Reserved.";
}
