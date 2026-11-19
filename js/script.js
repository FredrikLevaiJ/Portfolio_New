// Funktion för att visa menyn från hamburgarikon för mobil
const menuBtn = document.querySelector("#menu-btn");
const nav = document.querySelector("#main-nav");

menuBtn.addEventListener("click", () => {
    const expanded = menuBtn.getAttribute("aria-expanded") === "true";

    menuBtn.setAttribute("aria-expanded", !expanded);

    if (expanded) {
        menuBtn.setAttribute("aria-label", "Öppna navigationsmeny");
    } else {
        menuBtn.setAttribute("aria-label", "Stäng navigationsmeny");
    }

    nav.classList.toggle("show");
});

// Stäng menyn när man klickar på en länk
document.querySelectorAll("#main-nav a")
    .forEach(link => {
        link.addEventListener("click", () => {
            nav.classList.remove("show");
            menuBtn.setAttribute("aria-expanded", "false");
        });
    });


// Funktion för att ändra tema på sidan
const themeBtn = document.querySelector("#theme-btn");

if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light-theme");
    themeBtn.textContent = "☀️";
} else {
    themeBtn.textContent = "🌙";
}

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");

    if (document.body.classList.contains("light-theme")) {
        localStorage.setItem("theme", "light");
        themeBtn.textContent = "☀️";
    } else {
        localStorage.setItem("theme", "dark");
        themeBtn.textContent = "🌙";
    }
});



// Funktion för att markera i navbar vilken sektion man är på
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
    let currentSection = "";

    sections.forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;

        if (scrollY >= top - 200 &&
            scrollY < top + height - 200
        ) {
            currentSection = section.id;
        }
    });
    navLinks.forEach((link) => {
        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }
    });
});

// Funktion som lägger till och tarbort klassen show när kompetenskorten visas på sidan eller ej
const cards = document.querySelectorAll(".skill-card");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            cards.forEach((card, index) => {
                setTimeout(() => {
                    card.classList.add("show");
                }, index * 500);
            });
        } else {
            cards.forEach((card) => {
                card.classList.remove("show");
            });
        }
    });
});

observer.observe(document.querySelector("#skills"))