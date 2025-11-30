class AppNavbar extends HTMLElement {
  async connectedCallback() {
    try {
      const response = await fetch("../Navbar/navbar.html");
      const html = await response.text();
      this.innerHTML = html;
    } catch (err) {
      console.error("Erro ao carregar navbar:", err);
      this.innerHTML = "<p style='color: white; padding: 8px;'>Erro ao carregar navbar.</p>";
    }
  }
}

customElements.define("app-navbar", AppNavbar);
