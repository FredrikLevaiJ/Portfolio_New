//////////
const themeBtn = document.querySelector("#theme-btn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
});

//////////
// const upBtn = document.querySelector("#back-to-top");

// window.addEventListener("scroll", () => {
//     if (window.scrollY > 500) {
//         upBtn.style.display = "block";
//     } else {
//         upBtn.style.display = "none";
//     }
// });

// upBtn.addEventListener("click", () => {
//     window.scrollTo({
//         top: 0,
//         behavior: "smooth",
//     });
// });

//////////
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
    let currentSection = "";

    sections.forEach((section) => {
        const top = section.getBoundingClientRect().top;

        if (top <= 150) {
            currentSection = section.id;
        }
    });
    console.log(currentSection);
    navLinks.forEach((link) => {
        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }
    });
});