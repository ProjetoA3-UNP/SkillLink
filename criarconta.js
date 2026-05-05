// ELEMENTOS
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm-password");

// REGEX SENHA FORTE
const senhaForte = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

// REGEX RA (somente números até 16)
const raValido = /^\d{1,16}$/;


// =========================
// EMAIL + RA
// =========================
email.addEventListener("input", function () {
    const valor = email.value;

    if (!valor.endsWith("@ulife.com.br")) {
        email.setCustomValidity("Use um e-mail @ulife.com.br");
        return;
    }

    const ra = valor.split("@")[0];

    if (!raValido.test(ra)) {
        email.setCustomValidity("RA inválido (apenas números e até 16 dígitos)");
    } else {
        email.setCustomValidity("");
    }
});


// =========================
// SENHA + CONFIRMAÇÃO
// =========================
function validarSenhaCompleta() {

    if (!senhaForte.test(password.value)) {
        password.setCustomValidity(
            "Mínimo 8 caracteres, com maiúscula, minúscula, número e símbolo"
        );
    } else {
        password.setCustomValidity("");
    }

    if (confirmPassword.value === "") {
        confirmPassword.setCustomValidity("Confirme sua senha");
    } 
    else if (confirmPassword.value !== password.value) {
        confirmPassword.setCustomValidity("As senhas não coincidem");
    } 
    else {
        confirmPassword.setCustomValidity("");
    }
}

password.addEventListener("input", validarSenhaCompleta);
confirmPassword.addEventListener("input", validarSenhaCompleta);


// =========================
// ENVIO DO FORMULÁRIO
// =========================
const form = document.getElementById("formCadastro");

form.addEventListener("submit", async function (e) {
    e.preventDefault();

    validarSenhaCompleta();

    if (form.checkValidity()) {

        const dados = {
            nome: document.getElementById("nome").value,
            curso: document.getElementById("curso").value,
            email: email.value,
            senha: password.value
        };

        try {
            const resposta = await fetch("http://localhost:8080/usuarios", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(dados)
            });

            if (resposta.ok) {
                alert("Conta criada com sucesso!");
                window.location.href = "login.html";
            } else {
                const erro = await resposta.text();
                alert(erro);
            }

        } catch (erro) {
            alert("Erro ao conectar com o servidor");
        }

    } else {
        form.reportValidity();
    }
});