let habilidades = [
    "HTML",
    "CSS",
    "JavaScript",
    "Design"
];

// =========================
// MOSTRAR NA TELA
// =========================
function renderizarHabilidades() {
    const container = document.getElementById("lista-habilidades");
    container.innerHTML = "";

    habilidades.forEach((hab, index) => {
        const tag = document.createElement("div");
        tag.classList.add("tag");

        tag.innerHTML = `
            ${hab}
            <button onclick="removerHabilidade(${index})">x</button>
        `;

        container.appendChild(tag);
    });
}

// =========================
// ADICIONAR
// =========================
function adicionarHabilidade() {
    const input = document.getElementById("nova-habilidade");
    const valor = input.value.trim();

    if (valor === "") return;

    if (!habilidades.includes(valor)) {
        habilidades.push(valor);
    }

    input.value = "";
    renderizarHabilidades();
}

// =========================
// REMOVER
// =========================
function removerHabilidade(index) {
    habilidades.splice(index, 1);
    renderizarHabilidades();
}

// =========================
// SALVAR PERFIL (COM UX)
// =========================
function salvarPerfil() {
    const nomeInput = document.getElementById("nome");
    const nome = nomeInput.value.trim();

    const sobreInput = document.getElementById("sobre");
    const sobre = sobreInput ? sobreInput.value.trim() : "";

    const mensagem = document.getElementById("mensagem-sucesso");

    // VALIDAÇÃO DO NOME
    if (nome === "") {
        nomeInput.setCustomValidity("Informe seu nome");
        nomeInput.reportValidity();
        return;
    } else {
        nomeInput.setCustomValidity("");
    }

    // VALIDAÇÃO DAS HABILIDADES
    if (habilidades.length === 0) {
        nomeInput.setCustomValidity("Adicione pelo menos uma habilidade");
        nomeInput.reportValidity();
        return;
    }

    // SALVAR NO LOCALSTORAGE
    const perfil = {
        nome: nome,
        habilidades: habilidades,
        sobre: sobre
    };

    localStorage.setItem("perfil", JSON.stringify(perfil));

    // =========================
    // MOSTRAR MENSAGEM BONITA
    // =========================
    if (mensagem) {
        mensagem.classList.add("ativo");
    }

    // =========================
    // REDIRECIONAMENTO SUAVE
    // =========================
    setTimeout(() => {
        window.location.href = "explorar.html";
    }, 2000);
}

// =========================
// LIMPA ERRO AUTOMÁTICO
// =========================
document.getElementById("nome").addEventListener("input", function () {
    this.setCustomValidity("");
});

// =========================
// VALIDAÇÃO DO "SOBRE"
// =========================
const sobreInput = document.getElementById("sobre");

sobreInput.addEventListener("input", function () {
    if (this.value.length > 200) {
        this.value = this.value.slice(0, 200);
        this.setCustomValidity("Máximo de 200 caracteres");
        this.reportValidity();
    } else {
        this.setCustomValidity("");
    }
});

// =========================
// INICIALIZA
// =========================
renderizarHabilidades();

// =========================
// BOTÃO VOLTAR
// =========================
function voltar() {
    window.history.back();
}

function mostrarPreview() {
    const nome = document.getElementById("nome").value.trim();
    const sobre = document.getElementById("sobre").value.trim();

    const resultado = document.getElementById("resultado");

    if (nome === "" || habilidades.length === 0) {
        resultado.innerHTML = "Preencha seu nome e adicione pelo menos uma habilidade.";
        return;
    }

    resultado.innerHTML = `
        <strong>${nome}</strong><br><br>
        ${sobre ? sobre + "<br><br>" : ""}
        <strong>Habilidades:</strong><br>
        ${habilidades.join(", ")}
    `;
}