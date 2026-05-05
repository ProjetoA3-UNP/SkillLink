// ELEMENTOS
const email = document.getElementById("email");
const password = document.getElementById("password");

//  REGEX SENHA FORTE
const senhaForte = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;


// =========================
//  EMAIL
// =========================
email.addEventListener("input", function () {
    if (!email.value.endsWith("@ulife.com.br")) {
        email.setCustomValidity("Use um e-mail @ulife.com.br");
    } else {
        email.setCustomValidity("");
    }
});


// =========================
//  SENHA (VALIDAÇÃO)
function validarSenha() {

    if (!senhaForte.test(password.value)) {
        password.setCustomValidity(
            "Mínimo 8 caracteres, com maiúscula, minúscula, número e símbolo"
        );
    } else {
        password.setCustomValidity("");
    }
}

// evento em tempo real
password.addEventListener("input", validarSenha);


// =========================
//  ENVIO DO FORMULÁRIO
// =========================
const form = document.getElementById("formLogin");
const mensagem = document.getElementById("mensagem-sucesso");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    // força validação final
    validarSenha();

    if (form.checkValidity()) {

        //  mostra mensagem bonita
        mensagem.classList.add("ativo");

        //  espera e redireciona
        setTimeout(() => {
            window.location.href = "perfil.html";
        }, 2000);

    } else {
        form.reportValidity();
    }
});