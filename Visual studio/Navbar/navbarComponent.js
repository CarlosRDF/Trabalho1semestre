class AppNavbar extends HTMLElement {
  async connectedCallback() {
    try {
      // Carrega o HTML da navbar
      const response = await fetch("../Navbar/navbar.html");
      const html = await response.text();
      this.innerHTML = html;

      // === OCULTAR LOGIN / CADASTRO SE LOGADO ===
      const logado = localStorage.getItem("logado");

      if (logado === "true") {
        const loginBtn = this.querySelector("#nav-login");
        const cadastroBtn = this.querySelector("#nav-cadastro");

        if (loginBtn) loginBtn.style.display = "none";
        if (cadastroBtn) cadastroBtn.style.display = "none";
      }

    } catch (err) {
      console.error("Erro ao carregar navbar:", err);
      this.innerHTML =
        "<p style='color: white; padding: 8px;'>Erro ao carregar navbar.</p>";
    }
  }
}

customElements.define("app-navbar", AppNavbar);
