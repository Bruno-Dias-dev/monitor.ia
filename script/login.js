console.log("JS carregou");

const inputSenha = document.getElementById("senha");
const botao = document.getElementById("alternarSenha");

botao.addEventListener("click", () => {
    const estaOculta = inputSenha.type === "password";
    inputSenha.type = estaOculta ? "text" : "password";
    botao.innerHTML = estaOculta
        ? '<i class="bi bi-eye-slash"></i>'
        : '<i class="bi bi-eye"></i>';
    botao.setAttribute("aria-label", estaOculta ? "Ocultar senha" : "Mostrar senha");
    botao.setAttribute("aria-pressed", String(estaOculta));
});

document.getElementById("loginForm").addEventListener("submit", async function(e){
    e.preventDefault();

    const usuario = document.getElementById("usuario").value.trim();
    const senha = document.getElementById("senha").value.trim();

    try {
        const response = await fetch("http://127.0.0.1:5001/webhook/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: usuario,
                senha: senha
            })
        });

        const data = await response.json();
        console.log(data);

        if (data.ok) {
            localStorage.setItem("token", data.token);
            document.getElementById("status").innerText = `Entrando...`;
            window.location.href = "dashboard.html";
        } else {
            document.getElementById("mensagemErro").innerHTML = 
            `<div class="alert alert-danger error mt-3" role="alert">
                Usuário ou senha incorretos. Por favor, tente novamente!
            </div>`;

            setTimeout(() => {
                document.getElementById("mensagemErro").innerHTML = "";
            },5000);
        }

    } catch (error) {
        console.error(error);
        document.getElementById("mensagemErro").innerHTML = 
            `<div class="alert alert-danger error mt-3" role="alert">
                Erro na conexão com o servidor. Tente novamente mais tarde.
            </div>`;
    }
});

