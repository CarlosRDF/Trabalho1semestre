// Mapeamento dos animais -> info
const animalData = {
  "Baleia-azul": {
    oceano: "Oceano Pacífico",
    descricao:
      "A baleia-azul é o maior animal que já existiu na Terra. Alimenta-se principalmente de krill e pode ultrapassar 30 metros de comprimento.",
    imagem: "../Imagens/animais/baleia-azul.jpg"
  },
  "Tubarão-martelo": {
    oceano: "Oceano Pacífico",
    descricao:
      "Reconhecido pela cabeça em forma de ‘T’, o tubarão-martelo usa esse formato para melhorar a visão e a percepção de presas.",
    imagem: "../Imagens/animais/tubarao-martelo.jpg"
  },
  "Polvo-gigante-do-pacífico": {
    oceano: "Oceano Pacífico",
    descricao:
      "Um dos maiores polvos do mundo, conhecido por sua inteligência e capacidade de se camuflar em ambientes rochosos.",
    imagem: "../Imagens/animais/polvo-gigante-do-pacifico.jpg"
  },
  "Leão-marinho": {
    oceano: "Oceano Pacífico",
    descricao:
      "Mamífero marinho ágil e curioso, costuma viver em colônias e é excelente nadador, passando boa parte do tempo na água.",
    imagem: "../Imagens/animais/leao-marinho.jpg"
  },
  "Peixe-palhaço": {
    oceano: "Oceano Pacífico",
    descricao:
      "Pequeno peixe colorido que vive em simbiose com anêmonas-do-mar, ganhando proteção em troca de limpeza e nutrientes.",
    imagem: "../Imagens/animais/peixe-palhaco.jpg"
  },

  // ATLÂNTICO
  "Golfinho-rotador": {
    oceano: "Oceano Atlântico",
    descricao:
      "Espécie de golfinho conhecida pelos saltos giratórios fora d’água, muito sociável e frequentemente vista em grupos.",
    imagem: "../Imagens/animais/golfinho-rotador.jpg"
  },
  "Tubarão-branco": {
    oceano: "Oceano Atlântico",
    descricao:
      "Um dos maiores predadores dos oceanos, com excelente olfato e visão, desempenha papel importante no equilíbrio ecológico.",
    imagem: "../Imagens/animais/tubarao-branco.jpg"
  },
  "Tartaruga-de-couro": {
    oceano: "Oceano Atlântico",
    descricao:
      "Maior espécie de tartaruga marinha, possui casco flexível e pode realizar longas migrações entre áreas de alimentação e reprodução.",
    imagem: "../Imagens/animais/tartaruga-de-couro.jpg"
  },
  "Bacalhau-do-atlântico": {
    oceano: "Oceano Atlântico",
    descricao:
      "Peixe de águas frias muito explorado pela pesca, importante economicamente e presente em diversos pratos tradicionais.",
    imagem: "../Imagens/animais/bacalhau-do-atlantico.jpg"
  },
  "Água-viva-lua": {
    oceano: "Oceano Atlântico",
    descricao:
      "Água-viva de aparência delicada, com tentáculos curtos e umbrela arredondada, geralmente de baixa periculosidade para humanos.",
    imagem: "../Imagens/animais/agua-viva-lua.jpg"
  },

  // ÍNDICO
  "Dugongo": {
    oceano: "Oceano Índico",
    descricao:
      "Mamífero marinho herbívoro, parente dos peixes-boi, alimenta-se principalmente de capim-marinho em áreas rasas.",
    imagem: "../Imagens/animais/dugongo.jpg"
  },
  "Tubarão-tigre": {
    oceano: "Oceano Índico",
    descricao:
      "Grande predador oportunista, conhecido por se alimentar de uma grande variedade de presas, desde peixes até aves marinhas.",
    imagem: "../Imagens/animais/tubarao-tigre.jpg"
  },
  "Peixe-borboleta": {
    oceano: "Oceano Índico",
    descricao:
      "Peixe colorido de recifes de coral, com corpo achatado e padrões vivos, geralmente visto em pares.",
    imagem: "../Imagens/animais/peixe-borboleta.jpg"
  },
  Moreia: {
    oceano: "Oceano Índico",
    descricao:
      "Enguia marinha que vive em fendas de rochas e corais, com dentição afiada e comportamento geralmente noturno.",
    imagem: "../Imagens/animais/moreia.jpg"
  },
  "Caranguejo-eremita": {
    oceano: "Oceano Índico",
    descricao:
      "Crustáceo que utiliza conchas vazias para proteger o corpo macio, trocando de ‘casa’ conforme cresce.",
    imagem: "../Imagens/animais/caranguejo-eremita.jpg"
  },

  // ÁRTICO
  Morsa: {
    oceano: "Oceano Ártico",
    descricao:
      "Grande mamífero marinho com enormes presas de marfim, usa o peso do corpo e as presas para se arrastar sobre o gelo.",
    imagem: "../Imagens/animais/morsa.jpg"
  },
  "Foca-anelada": {
    oceano: "Oceano Ártico",
    descricao:
      "Pequena espécie de foca que constrói tocas na neve e no gelo, sendo presa importante para ursos-polares.",
    imagem: "../Imagens/animais/foca-anelada.jpg"
  },
  Narval: {
    oceano: "Oceano Ártico",
    descricao:
      "Conhecido como o ‘unicórnio-do-mar’, possui um longo dente em espiral que pode passar de 2 metros de comprimento.",
    imagem: "../Imagens/animais/narval.jpg"
  },
  Beluga: {
    oceano: "Oceano Ártico",
    descricao:
      "Baleia de cor branca e cabeça arredondada, famosa pelos sons variados que emite, às vezes chamada de ‘canário-do-mar’.",
    imagem: "../Imagens/animais/beluga.jpg"
  },
  "Bacalhau-do-ártico": {
    oceano: "Oceano Ártico",
    descricao:
      "Peixe adaptado a águas frias, é base alimentar para muitas espécies de aves e mamíferos marinhos da região.",
    imagem: "../Imagens/animais/bacalhau-do-artico.jpg"
  },

  // ANTÁRTICO
  "Pinguim-imperador": {
    oceano: "Oceano Antártico (Austral)",
    descricao:
      "Maior espécie de pinguim, realiza longas caminhadas sobre o gelo para se reproduzir e mergulha a grandes profundidades para caçar.",
    imagem: "../Imagens/animais/pinguim-imperador.jpg"
  },
  "Foca-leopardo": {
    oceano: "Oceano Antártico (Austral)",
    descricao:
      "Predador ágil e poderoso, alimenta-se de pinguins, peixes e krill, reconhecida pelas manchas que lembram as de um leopardo.",
    imagem: "../Imagens/animais/foca-leopardo.jpg"
  },
  "Krill antártico": {
    oceano: "Oceano Antártico (Austral)",
    descricao:
      "Pequeno crustáceo semelhante a um camarão, forma enormes cardumes e é a base da cadeia alimentar de muitas espécies antárticas.",
    imagem: "../Imagens/animais/krill-antartico.jpg"
  },
  "Baleia-minke": {
    oceano: "Oceano Antártico (Austral)",
    descricao:
      "Baleia relativamente pequena em comparação a outras baleias de barbatana, migra entre águas frias e temperadas ao longo do ano.",
    imagem: "../Imagens/animais/baleia-minke.jpg"
  },
  "Lula colossal": {
    oceano: "Oceano Antártico (Austral)",
    descricao:
      "Uma das maiores lulas do mundo, com olhos gigantescos e tentáculos poderosos, habitante das profundezas geladas.",
    imagem: "../Imagens/animais/lula-colossal.jpg"
  }
};

// Seletores
const pills = document.querySelectorAll(".animal-pill");
const imageEl = document.getElementById("animal-image");
const nameEl = document.getElementById("animal-name");
const oceanEl = document.getElementById("animal-ocean");
const descEl = document.getElementById("animal-description");

// Função para atualizar o painel
function mostrarAnimal(nome) {
  const data = animalData[nome];
  if (!data) {
    nameEl.textContent = nome;
    oceanEl.textContent = "";
    descEl.textContent = "Ainda não há descrição cadastrada para este animal.";
    imageEl.removeAttribute("src");
    imageEl.alt = "Sem imagem";
    return;
  }

  nameEl.textContent = nome;
  oceanEl.textContent = data.oceano;
  descEl.textContent = data.descricao;

  if (data.imagem) {
    imageEl.src = data.imagem;
    imageEl.alt = nome;
  } else {
    imageEl.removeAttribute("src");
    imageEl.alt = "Imagem não disponível";
  }
}

// Clique nas pills
pills.forEach((pill) => {
  pill.addEventListener("click", () => {
    pills.forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");

    const nome = pill.textContent.trim();
    mostrarAnimal(nome);
  });
});
