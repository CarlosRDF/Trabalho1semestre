document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");

    form.addEventListener("submit", (e) => {
        e.preventDefault(); // impede reload

        // pega os valores dos inputs
        const email = form.querySelector("input[type='email']").value;
        const senha = form.querySelector("input[type='password']").value;

        // ⚠️ aqui você pode validar com PHP depois
        if (email.length < 3 || senha.length < 3) {
            alert("Email ou senha inválidos.");
            return;
        }

        // salva estado de login
        localStorage.setItem("logado", "true");

        // redireciona
        window.location.href = "../home/index.html";
    });
});
