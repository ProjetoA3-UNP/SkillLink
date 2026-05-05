// MENU
function toggleMenu() {
    const menu = document.getElementById("menu");
    const overlay = document.getElementById("overlay");
    const btn = document.getElementById("menuBtn");

    menu.classList.toggle("active");
    overlay.classList.toggle("active");
    btn.classList.toggle("active");
}

// TEMA
const btnTheme = document.getElementById("toggleTheme");
const icon = document.getElementById("themeIcon");

if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light");
    icon.innerHTML = "&#9790;";
}

btnTheme.addEventListener("click", () => {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        localStorage.setItem("theme", "light");
        icon.innerHTML = "&#9790;";
    } else {
        localStorage.setItem("theme", "dark");
        icon.innerHTML = "&#9728;";
    }
});

// =========================
// COMO FUNCIONA (AGORA FUNCIONA)
// =========================

const howCards = document.querySelectorAll(".how-card");
let currentHow = 0;

howCards.forEach((card, index) => {
    card.addEventListener("click", () => {

        const current = howCards[currentHow];
        current.classList.remove("active");
        current.classList.add("exit");

        setTimeout(() => {
            current.classList.remove("exit");

            currentHow = (currentHow + 1) % howCards.length;

            const next = howCards[currentHow];
            next.classList.add("active");
            next.classList.add("enter");

            setTimeout(() => {
                next.classList.remove("enter");
            }, 300);

        }, 250);

    });
});

// =========================
// MVV INTERATIVO
// =========================

const mvvCards = document.querySelectorAll(".mvv-card");

mvvCards.forEach(card => {
    card.addEventListener("click", () => {

        mvvCards.forEach(c => c.classList.remove("active"));
        card.classList.add("active");

        card.classList.add("pulse");
        setTimeout(() => card.classList.remove("pulse"), 300);
    });
});