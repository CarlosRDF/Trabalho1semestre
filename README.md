# 🌊 Company Oceans

Um site educacional desenvolvido para apresentar informações sobre os cinco oceanos da Terra, além de conteúdos sobre animais marinhos e portfólio.  
O projeto utiliza sistema de **login**, **cadastro**, proteção com **PHP Sessions**, e uma **navbar dinâmica** que se adapta ao estado do usuário (logado ou não).

---

## 📘 Objetivo do Projeto

O *Company Oceans* tem como objetivo **ensinar sobre os oceanos**, suas características, biodiversidade e importância ambiental — de forma interativa e organizada.

---

## 📂 Páginas do Projeto

- 🏠 **Página Inicial (Home)**  
- 🐬 **Animais**  
- 🎨 **Portfólio**  
- 🔐 **Login**  
- 📝 **Cadastro**  
- 🧭 **Navbar Componente (HTML + JS)**

---

## 🛠️ Tecnologias Utilizadas

- **HTML5** — Estrutura das páginas  
- **CSS3** — Estilização e responsividade  
- **JavaScript (ES6)** — Navbar dinâmica e lógica do front-end  
- **PHP 8** — Back-end, autenticação e controle de sessão  
- **MySQL** — Banco de dados para usuários  
- **XAMPP** — Servidor Apache + MySQL local para testes  
- **Git & GitHub** — Versionamento e hospedagem do código  

---

## 🔐 Sistema de Autenticação e Proteção de Páginas

O site possui:

- Tela de **login**  
- Tela de **cadastro**  
- Validação de credenciais no banco MySQL  
- **Proteção de páginas com `$_SESSION` em PHP**  
- Navbar inteligente que oculta “Login” e “Cadastro” quando o usuário está logado  

### Exemplo típico de proteção em PHP (usado na home/index.php):

```php
session_start();
if (!isset($_SESSION['user_id'])) {
    header("Location: ../Login/Login.html");
    exit();
}

📁 Estrutura do Projeto

Trabalho1semestre/
│
├── Animais/
│   └── index.html
│
├── Form/
│   └── Formulario.html
│
├── home/
│   ├── index.php
│   └── home.css
│
├── Login/
│   ├── Login.html
│   ├── Login.css
│   └── login.php
│
├── Navbar/
│   ├── navbar.html
│   ├── navbar.css
│   └── navbarComponent.js
│
├── Portifólio/
│   └── portifólio.html
│
├── Imagens/           
│
└── banco/             
```
---
## Configuração do Banco de Dados (MySQL)
Para criar o banco:
---

    CREATE DATABASE my_database;  -- ou o nome que preferir
    USE my_database;

---

A tabela de usuários:
---
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    
    senha VARCHAR(255) NOT NULL
);

---
## ⚠️ Certifique-se de atualizar o arquivo login.php (e o cadastro, se houver) com o nome correto do banco:


$conn = new mysqli("localhost", "root", "", "my_database");

---

## Como Rodar o Projeto no XAMPP?

Instale o XAMPP.

Copie/clo­ne o repositório dentro da pasta do XAMPP 
C:/xampp/htdocs/Trabalho1semestre

---
## Abra o painel do XAMPP e inicie:


Apache

MySQL

---
## No navegador, acesse:


http://localhost/Trabalho1semestre/home/index.php

Para gerenciar o banco, acesse:
http://localhost/phpmyadmin

---
## Fluxo de Login:

Usuário abre Login.html

Insere email e senha

Dados são enviados a login.php

PHP verifica credenciais no MySQL

---
## Se estiver tudo correto:

cria $_SESSION['user_id']

redireciona para home/index.php

A navbar é atualizada e oculta “Login” / “Cadastro”

Uso / Execução

Clone ou baixe este repositório.

Configure o banco MySQL conforme instruções.

Faça login para acessar conteúdos restritos da Home.

Navegue entre páginas com a navbar.

---
Autor:
Carlos RDF
---
Projeto realizado como trabalho de Desenvolvimento Web 
 Estácio, 1º semestre.