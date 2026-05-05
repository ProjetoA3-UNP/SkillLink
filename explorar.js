// ==========================
// MENU LATERAL
// ==========================
function toggleMenu() {
    const menu = document.getElementById("menu-direito");
    menu.classList.toggle("active");
}

// ==========================
// LOGOUT (FUTURO)
// ==========================
function logout() {
    alert("Sessão encerrada");
    window.location.href = "login.html";
}

// ==========================
// BASE DE DADOS FAKE (TEMPORÁRIA)
// ⚠️ APAGAR DEPOIS
// ==========================
const usuarios = [
    {
        nome: "João Silva",
        descricao: "Desenvolvedor front-end focado em interfaces modernas.",
        habilidades: ["HTML", "CSS", "JavaScript"],
        area: "frontend",
        nivel: "intermediario"
    },
    {
        nome: "Arthur",
        descricao: "Designer UI/UX apaixonada por experiências digitais.",
        habilidades: ["Design", "Figma"],
        area: "design",
        nivel: "avancado"
    }
];

// ==========================
// RENDERIZAR USUÁRIOS
// ==========================
function renderizarUsuarios(lista) {
    const container = document.getElementById("cardsContainer");
    container.innerHTML = "";

    if (lista.length === 0) {
        container.innerHTML = "<p>Nenhum resultado encontrado.</p>";
        return;
    }

    lista.forEach(user => {
        const card = document.createElement("div");
        card.classList.add("card-usuario");

        const tagsHTML = user.habilidades
            .map(hab => `<span>${hab}</span>`)
            .join("");

        card.innerHTML = `
            <h4>${user.nome}</h4>
            <p>${user.descricao}</p>

            <div class="tags">
                ${tagsHTML}
            </div>

            <button onclick="conectar('${user.nome}')">Conectar</button>
        `;

        container.appendChild(card);
    });
}

// ==========================
// BUSCA POR TEXTO (AO VIVO)
// ==========================
document.getElementById("searchInput").addEventListener("input", function () {
    const termo = this.value.toLowerCase();

    const filtrados = usuarios.filter(user =>
        user.habilidades.some(hab =>
            hab.toLowerCase().includes(termo)
        )
    );

    renderizarUsuarios(filtrados);
});

// ==========================
// FILTROS
// ==========================
function aplicarFiltros() {
    const area = document.getElementById("filtroArea").value;
    const nivel = document.getElementById("filtroNivel").value;

    let filtrados = usuarios;

    if (area) {
        filtrados = filtrados.filter(user => user.area === area);
    }

    if (nivel) {
        filtrados = filtrados.filter(user => user.nivel === nivel);
    }

    renderizarUsuarios(filtrados);
}

// ==========================
// CONECTAR (FUTURO)
// ==========================
function conectar(nome) {
    alert(`Pedido de conexão enviado para ${nome}`);
}

// ==========================
// INICIALIZAÇÃO
// ==========================
renderizarUsuarios(usuarios);