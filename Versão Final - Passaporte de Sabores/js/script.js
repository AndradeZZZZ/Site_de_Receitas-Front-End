(() => {
  "use strict";

  const pratos = Array.from(document.querySelectorAll(".prato"));
  const secoes = Array.from(document.querySelectorAll("main > section[id]"));
  const formBusca = document.getElementById("formBusca");
  const campoBusca = document.getElementById("buscaReceitas");
  const limparBusca = document.getElementById("limparBusca");
  const statusResultados = document.getElementById("statusResultados");
  const semResultados = document.getElementById("semResultados");
  const totalPratos = document.getElementById("totalPratos");
  const mostrarFavoritas = document.getElementById("mostrarFavoritas");
  const contadorFavoritas = document.getElementById("contadorFavoritas");
  const menuBtn = document.getElementById("menuBtn");
  const menu = document.getElementById("menuPrincipal");
  const STORAGE_KEY = "passaporteSaboresFavoritos";

  function normalizar(valor) {
    return String(valor || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLocaleLowerCase("pt-BR")
      .trim();
  }

  function carregarFavoritos() {
    try {
      const salvos = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return new Set(Array.isArray(salvos) ? salvos.filter(item => typeof item === "string") : []);
    } catch (erro) {
      return new Set();
    }
  }

  let favoritos = carregarFavoritos();
  let somenteFavoritas = false;

  function salvarFavoritos() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(favoritos)));
    } catch (erro) {
      statusResultados.textContent = "Não foi possível salvar os favoritos neste navegador.";
    }
  }

  function obterNome(prato) {
    return prato.querySelector(".card h3")?.textContent.trim() || "Prato";
  }

  function atualizarBotaoFavorito(prato) {
    const nome = obterNome(prato);
    const salvo = favoritos.has(nome);
    const botao = prato.querySelector(".favorito");
    botao.textContent = salvo ? "Salvo nos favoritos" : "Adicionar aos favoritos";
    botao.setAttribute("aria-pressed", String(salvo));
    botao.setAttribute("aria-label", (salvo ? "Remover " : "Adicionar ") + nome + (salvo ? " dos favoritos" : " aos favoritos"));
  }

  function atualizarContador() {
    contadorFavoritas.textContent = String(favoritos.size);
  }

  // Adiciona controles de favoritos aos cards sem alterar o conteúdo das receitas.
  pratos.forEach(prato => {
    const card = prato.querySelector(".card");
    if (!card) return;

    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "favorito";
    botao.addEventListener("click", () => {
      const nome = obterNome(prato);
      if (favoritos.has(nome)) favoritos.delete(nome);
      else favoritos.add(nome);
      salvarFavoritos();
      atualizarBotaoFavorito(prato);
      atualizarContador();
      aplicarFiltros();
    });
    card.appendChild(botao);
    atualizarBotaoFavorito(prato);
  });

  // Descarta nomes de favoritos que não estejam mais presentes no conteúdo atual.
  const nomesAtuais = new Set(pratos.map(obterNome));
  favoritos = new Set(Array.from(favoritos).filter(nome => nomesAtuais.has(nome)));
  salvarFavoritos();
  pratos.forEach(atualizarBotaoFavorito);
  atualizarContador();

  function aplicarFiltros() {
    const termo = normalizar(campoBusca.value);
    let quantidadeVisivel = 0;

    pratos.forEach(prato => {
      const nome = obterNome(prato);
      const conteudo = normalizar(prato.textContent);
      const correspondeBusca = !termo || conteudo.includes(termo);
      const correspondeFavorito = !somenteFavoritas || favoritos.has(nome);
      const visivel = correspondeBusca && correspondeFavorito;
      prato.hidden = !visivel;
      if (visivel) quantidadeVisivel += 1;
    });

    secoes.forEach(secao => {
      const pratosDaSecao = Array.from(secao.querySelectorAll(".prato"));
      if (pratosDaSecao.length) {
        secao.hidden = pratosDaSecao.every(prato => prato.hidden);
      }
    });

    semResultados.hidden = quantidadeVisivel !== 0;
    totalPratos.textContent = quantidadeVisivel + (quantidadeVisivel === 1 ? " prato encontrado" : " pratos encontrados");
    statusResultados.textContent = somenteFavoritas
      ? quantidadeVisivel + (quantidadeVisivel === 1 ? " prato favorito exibido." : " pratos favoritos exibidos.")
      : quantidadeVisivel + (quantidadeVisivel === 1 ? " prato encontrado." : " pratos encontrados.");
    mostrarFavoritas.setAttribute("aria-pressed", String(somenteFavoritas));
  }

  campoBusca.addEventListener("input", aplicarFiltros);
  formBusca.addEventListener("submit", evento => {
    evento.preventDefault();
    aplicarFiltros();
    document.getElementById("conteudo").scrollIntoView({ behavior: "smooth" });
  });

  limparBusca.addEventListener("click", () => {
    campoBusca.value = "";
    somenteFavoritas = false;
    aplicarFiltros();
    campoBusca.focus();
  });

  mostrarFavoritas.addEventListener("click", () => {
    somenteFavoritas = !somenteFavoritas;
    aplicarFiltros();
    document.getElementById("conteudo").scrollIntoView({ behavior: "smooth" });
  });

  if (menuBtn && menu) {
    function fecharMenu() {
      menu.classList.remove("aberto");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.setAttribute("aria-label", "Abrir menu");
    }

    menuBtn.addEventListener("click", () => {
      const aberto = menu.classList.toggle("aberto");
      menuBtn.setAttribute("aria-expanded", String(aberto));
      menuBtn.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
    });

    menu.querySelectorAll("a").forEach(link => link.addEventListener("click", fecharMenu));
    document.addEventListener("keydown", evento => {
      if (evento.key === "Escape") fecharMenu();
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) fecharMenu();
    });
  }

  aplicarFiltros();
})();
