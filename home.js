function toggleMenu() {
    const menu = document.getElementById("menu");
    const overlay = document.getElementById("overlay");
    const button = document.getElementById("menuBtn");

    menu.classList.toggle("active");
    overlay.classList.toggle("active");
    button.classList.toggle("active");

    document.body.classList.toggle("menu-open");
}

/* TEMA GLOBAL */
const btn = document.getElementById("toggleTheme");
const icon = document.getElementById("themeIcon");

if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light");
    icon.innerHTML = "&#9790;";
}

btn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        localStorage.setItem("theme", "light");
        icon.innerHTML = "&#9790;";
    } else {
        localStorage.setItem("theme", "dark");
        icon.innerHTML = "&#9728;";
    }

});

