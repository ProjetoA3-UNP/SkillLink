const btn = document.getElementById("toggleTheme");
const icon = document.getElementById("themeIcon");

// carregar tema salvo
if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light");
    icon.innerHTML = "&#9790;";
}

// clique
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

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});