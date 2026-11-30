// Banco de 10 perguntas de Ciências (8º ano) em ordem crescente de dificuldade
const perguntas = [
  {
    nivel: "Nível 1 • Fácil",
    tempo: 18,
    pergunta: "Qual é o nome do órgão masculino que produz os espermatozoides?",
    opcoes: ["Testículo", "Próstata", "Bexiga"],
    correta: 0,
    explicacao: "Os testículos são as gônadas masculinas responsáveis por produzir espermatozoides e o hormônio testosterona."
  },
  {
    nivel: "Nível 2 • Fácil",
    tempo: 17,
    pergunta: "Qual é o nome do órgão feminino que produz os óvulos (ovócitos)?",
    opcoes: ["Útero", "Ovário", "Vagina"],
    correta: 1,
    explicacao: "Os ovários produzem os gametas femininos (ovócitos) e os hormônios estrogênio e progesterona."
  },
  {
    nivel: "Nível 3 • Fácil",
    tempo: 16,
    pergunta: "Em qual órgão feminino o bebê se desenvolve durante a gestação?",
    opcoes: ["Tuba uterina", "Ovário", "Útero"],
    correta: 2,
    explicacao: "O útero é um órgão musculoso e oco que abriga e nutre o embrião até o nascimento."
  },
  {
    nivel: "Nível 4 • Médio",
    tempo: 15,
    pergunta: "Qual canal leva os espermatozoides e também a urina para fora do corpo masculino?",
    opcoes: ["Uretra", "Ducto deferente", "Epidídimo"],
    correta: 0,
    explicacao: "Nos homens, a uretra passa pelo interior do pênis e conduz tanto o sêmen quanto a urina (em momentos diferentes)."
  },
  {
    nivel: "Nível 5 • Médio",
    tempo: 14,
    pergunta: "Em qual estrutura do sistema reprodutor feminino normalmente ocorre a fecundação?",
    opcoes: ["Colo do útero", "Tuba uterina", "Vagina"],
    correta: 1,
    explicacao: "A fecundação (encontro do espermatozoide com o ovócito) ocorre geralmente na tuba uterina."
  },
  {
    nivel: "Nível 6 • Médio",
    tempo: 13,
    pergunta: "Onde os espermatozoides ficam armazenados e terminam de amadurecer após saírem dos testículos?",
    opcoes: ["Vesícula seminal", "Próstata", "Epidídimo"],
    correta: 2,
    explicacao: "O epidídimo fica sobre cada testículo e é onde os espermatozoides ganham mobilidade e maturidade."
  },
  {
    nivel: "Nível 7 • Difícil",
    tempo: 12,
    pergunta: "Qual estrutura mantém os testículos fora da cavidade abdominal, ajudando a regular sua temperatura?",
    opcoes: ["Escroto (bolsa escrotal)", "Próstata", "Uretra"],
    correta: 0,
    explicacao: "O escroto mantém os testículos cerca de 2 °C abaixo da temperatura corporal, condição essencial para produzir espermatozoides."
  },
  {
    nivel: "Nível 8 • Difícil",
    tempo: 11,
    pergunta: "Como se chama a camada interna do útero que se espessa todo mês e descama na menstruação?",
    opcoes: ["Miométrio", "Endométrio", "Ovário"],
    correta: 1,
    explicacao: "O endométrio prepara o útero para receber um embrião; se não há fecundação, ele descama e sai na menstruação."
  },
  {
    nivel: "Nível 9 • Muito Difícil",
    tempo: 10,
    pergunta: "Qual glândula masculina produz um líquido nutritivo rico em frutose para dar energia aos espermatozoides?",
    opcoes: ["Epidídimo", "Testículo", "Vesícula seminal"],
    correta: 2,
    explicacao: "As vesículas seminais produzem grande parte do líquido seminal, fornecendo energia aos espermatozoides."
  },
  {
    nivel: "Nível 10 • Desafio Final",
    tempo: 9,
    pergunta: "Qual hormônio feminino estimula o espessamento do endométrio e o desenvolvimento das características sexuais secundárias?",
    opcoes: ["Estrogênio", "Testosterona", "Adrenalina"],
    correta: 0,
    explicacao: "O estrogênio, produzido principalmente nos ovários, atua no ciclo menstrual e nas mudanças da puberdade feminina."
  }
];

// Estado principal do jogo
let rodadaAtual = 0;
let pontos = 0;
let acertos = 0;
let posicaoJogador = 0; // Vai de 0 a 100
let posicaoRival = 0;   // Vai de 0 a 100
let tempoRestante = 0;
let tempoMaximoRodada = 18;
let intervaloTempo = null;
let intervaloRival = null;
let pocaoDisponivel = false;
let rivalAtrasado = false;
let perguntaRespondida = false;
let inicioPartidaMs = 0;

// Elementos da tela
const elTelaInicio = document.getElementById("tela-inicio");
const elTelaJogo = document.getElementById("tela-jogo");
const elTelaFim = document.getElementById("tela-fim");

const elPlacarTexto = document.getElementById("placar-texto");
const elStatusCorrida = document.getElementById("status-corrida");
const elBarraJogador = document.getElementById("barra-jogador");
const elCorredorJogador = document.getElementById("corredor-jogador");
const elBarraRival = document.getElementById("barra-rival");
const elCorredorRival = document.getElementById("corredor-rival");

const elTempoSegundos = document.getElementById("tempo-segundos");
const elBarraTempo = document.getElementById("barra-tempo");
const elBtnPocao = document.getElementById("btn-pocao");

const elNivelPergunta = document.getElementById("nivel-pergunta");
const elAlertaRival = document.getElementById("alerta-rival");
const elTextoPergunta = document.getElementById("texto-pergunta");
const elListaOpcoes = document.getElementById("lista-opcoes");

const elCaixaFeedback = document.getElementById("caixa-feedback");
const elTituloFeedback = document.getElementById("titulo-feedback");
const elExplicacaoFeedback = document.getElementById("explicacao-feedback");
const elBtnProxima = document.getElementById("btn-proxima");

// Funções de comunicação com o portal (vrgame)
function notificarAlturaPortal() {
  const altura = document.documentElement.scrollHeight;
  window.parent.postMessage({ type: "vrgame:resize", height: altura }, "*");
}

function aplicarTema(tema) {
  if (tema === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
  notificarAlturaPortal();
}

window.addEventListener("message", (evento) => {
  const dados = evento.data;
  if (!dados || typeof dados !== "object") return;

  if (dados.type === "vrgame:theme") {
    aplicarTema(dados.theme === "dark" ? "dark" : "light");
  }

  if (dados.type === "vrgame:fullscreen") {
    notificarAlturaPortal();
  }
});

window.addEventListener("resize", notificarAlturaPortal);

// Alternar tema manualmente pelo botão
document.getElementById("btn-tema").addEventListener("click", () => {
  const escuroAtivo = document.documentElement.getAttribute("data-theme") === "dark";
  aplicarTema(escuroAtivo ? "light" : "dark");
});

// Trocar entre telas
function mostrarTela(tela) {
  elTelaInicio.classList.remove("ativa");
  elTelaJogo.classList.remove("ativa");
  elTelaFim.classList.remove("ativa");
  tela.classList.add("ativa");
  notificarAlturaPortal();
}

// Iniciar ou reiniciar a partida
function iniciarJogo() {
  rodadaAtual = 0;
  pontos = 0;
  acertos = 0;
  posicaoJogador = 0;
  posicaoRival = 0;
  pocaoDisponivel = false;
  rivalAtrasado = false;
  inicioPartidaMs = Date.now();

  atualizarPista();
  mostrarTela(elTelaJogo);
  carregarRodada();
}

// Atualiza visualmente a pista de corrida
function atualizarPista() {
  const progJogador = Math.min(100, Math.max(0, posicaoJogador));
  const progRival = Math.min(100, Math.max(0, posicaoRival));

  elBarraJogador.style.width = `${progJogador}%`;
  elCorredorJogador.style.left = `${progJogador}%`;

  elBarraRival.style.width = `${progRival}%`;
  elCorredorRival.style.left = `${progRival}%`;

  elPlacarTexto.textContent = `Rodada ${Math.min(rodadaAtual + 1, 10)}/10 • ${pontos} pts`;
}

// Carrega a pergunta atual e inicia cronômetro + avanço do rival
function carregarRodada() {
  limparTimers();
  perguntaRespondida = false;
  rivalAtrasado = false;

  const dadosPergunta = perguntas[rodadaAtual];
  tempoMaximoRodada = dadosPergunta.tempo;
  tempoRestante = tempoMaximoRodada;

  // Atualiza cabeçalho da pergunta
  elNivelPergunta.textContent = dadosPergunta.nivel;
  elTextoPergunta.textContent = dadosPergunta.pergunta;
  elCaixaFeedback.classList.add("oculto");
  elCaixaFeedback.classList.remove("acerto", "erro");
  elStatusCorrida.textContent = "Correndo!";
  elAlertaRival.textContent = "";

  // Ativa a Poção de Atraso a partir da 2ª rodada (ou a cada 2 rodadas)
  if (rodadaAtual >= 1 && rodadaAtual % 2 === 1) {
    pocaoDisponivel = true;
    elBtnPocao.disabled = false;
    elBtnPocao.classList.add("pronta");
    elBtnPocao.textContent = "🧪 Usar Poção de Atraso!";
  } else {
    pocaoDisponivel = false;
    elBtnPocao.disabled = true;
    elBtnPocao.classList.remove("pronta");
    elBtnPocao.textContent = "🧪 Poção recarregando...";
  }

  // Cria os 3 botões de opções
  elListaOpcoes.innerHTML = "";
  dadosPergunta.opcoes.forEach((textoOpcao, indice) => {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "btn-opcao";
    botao.textContent = textoOpcao;
    botao.addEventListener("click", () => verificarResposta(indice));
    elListaOpcoes.appendChild(botao);
  });

  atualizarPista();
  atualizarBarraTempo();

  // Cronômetro regressivo da pergunta
  intervaloTempo = setInterval(() => {
    tempoRestante = Math.max(0, tempoRestante - 0.1);
    atualizarBarraTempo();

    if (tempoRestante <= 0) {
      tempoEsgotado();
    }
  }, 100);

  // Movimento contínuo do adversário durante a pergunta
  intervaloRival = setInterval(() => {
    if (perguntaRespondida) return;

    // Velocidade aumenta um pouco nas rodadas finais, mas reduz se a poção foi usada
    const velocidadeBase = 0.45 + rodadaAtual * 0.04;
    const avanco = rivalAtrasado ? velocidadeBase * 0.25 : velocidadeBase;

    posicaoRival = Math.min(100, posicaoRival + avanco);
    atualizarPista();

    if (posicaoRival >= 100) {
      finalizarJogo(false);
    }
  }, 200);

  notificarAlturaPortal();
}

function atualizarBarraTempo() {
  elTempoSegundos.textContent = `${tempoRestante.toFixed(1)}s`;
  const percentual = (tempoRestante / tempoMaximoRodada) * 100;
  elBarraTempo.style.width = `${percentual}%`;
}

// Usar a Poção de Atraso para desacelerar o rival
elBtnPocao.addEventListener("click", () => {
  if (!pocaoDisponivel || perguntaRespondida) return;

  pocaoDisponivel = false;
  rivalAtrasado = true;
  elBtnPocao.disabled = true;
  elBtnPocao.classList.remove("pronta");
  elBtnPocao.textContent = "🧪 Poção ativada!";
  elAlertaRival.textContent = "🐌 Rival ficou lento nesta rodada!";
  elStatusCorrida.textContent = "Rival atrasado!";
});

// Verifica a opção escolhida pelo aluno
function verificarResposta(indiceEscolhido) {
  if (perguntaRespondida) return;
  perguntaRespondida = true;
  limparTimers();

  const dadosPergunta = perguntas[rodadaAtual];
  const botoes = elListaOpcoes.querySelectorAll(".btn-opcao");
  const acertou = indiceEscolhido === dadosPergunta.correta;

  botoes.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === dadosPergunta.correta) {
      btn.classList.add("correta");
    } else if (idx === indiceEscolhido && !acertou) {
      btn.classList.add("errada");
    }
  });

  if (acertou) {
    acertos += 1;
    // Bônus por velocidade + salto maior na pista
    const bonusVelocidade = Math.round(tempoRestante * 5);
    pontos += 100 + bonusVelocidade;
    posicaoJogador = Math.min(100, posicaoJogador + 10);

    elStatusCorrida.textContent = "Você acelerou! ⚡";
    elCaixaFeedback.classList.add("acerto");
    elTituloFeedback.textContent = `✅ Muito bem! (+${100 + bonusVelocidade} pontos)`;
  } else {
    // Errou: avança muito pouco e o rival ganha vantagem
    posicaoJogador = Math.min(100, posicaoJogador + 3);
    posicaoRival = Math.min(100, posicaoRival + 7);

    elStatusCorrida.textContent = "Você desacelerou! ⚠️";
    elCaixaFeedback.classList.add("erro");
    elTituloFeedback.textContent = "❌ Ops! Resposta incorreta.";
  }

  elExplicacaoFeedback.textContent = dadosPergunta.explicacao;
  elCaixaFeedback.classList.remove("oculto");
  atualizarPista();

  // Verifica se alguém já cruzou a linha de chegada
  if (posicaoJogador >= 100) {
    elBtnProxima.textContent = "Ver Resultado 🏆";
  } else if (posicaoRival >= 100) {
    elBtnProxima.textContent = "Ver Resultado 🏁";
  } else if (rodadaAtual === perguntas.length - 1) {
    elBtnProxima.textContent = "Cruzar Chegada 🏁";
  } else {
    elBtnProxima.textContent = "Próxima Pergunta ➡️";
  }

  notificarAlturaPortal();
}

// Quando o tempo da pergunta acaba sem resposta
function tempoEsgotado() {
  if (perguntaRespondida) return;
  perguntaRespondida = true;
  limparTimers();

  const dadosPergunta = perguntas[rodadaAtual];
  const botoes = elListaOpcoes.querySelectorAll(".btn-opcao");

  botoes.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === dadosPergunta.correta) {
      btn.classList.add("correta");
    }
  });

  posicaoRival = Math.min(100, posicaoRival + 8);
  elStatusCorrida.textContent = "Tempo esgotado! ⏱️";
  elCaixaFeedback.classList.add("erro");
  elTituloFeedback.textContent = "⏱️ O tempo acabou! Você perdeu velocidade.";
  elExplicacaoFeedback.textContent = dadosPergunta.explicacao;
  elCaixaFeedback.classList.remove("oculto");

  atualizarPista();
  elBtnProxima.textContent =
    rodadaAtual === perguntas.length - 1 || posicaoRival >= 100
      ? "Ver Resultado 🏁"
      : "Próxima Pergunta ➡️";

  notificarAlturaPortal();
}

// Avança para a próxima pergunta ou encerra a corrida
elBtnProxima.addEventListener("click", () => {
  if (posicaoJogador >= 100) {
    finalizarJogo(true);
    return;
  }

  if (posicaoRival >= 100) {
    finalizarJogo(false);
    return;
  }

  rodadaAtual += 1;

  if (rodadaAtual < perguntas.length) {
    carregarRodada();
  } else {
    const venceu = posicaoJogador >= posicaoRival;
    finalizarJogo(venceu);
  }
});

// Tela final e envio da pontuação ao portal
function finalizarJogo(venceu) {
  limparTimers();
  const tempoTotalMs = Date.now() - inicioPartidaMs;
  const tempoTotalSegundos = Math.round(tempoTotalMs / 1000);
  const pontuacaoMaxima = 1900;

  document.getElementById("icone-resultado").textContent = venceu ? "🏆" : "🦠";
  document.getElementById("titulo-fim").textContent = venceu
    ? "Você venceu a BioCorrida!"
    : "O rival chegou primeiro!";

  document.getElementById("mensagem-final").textContent = venceu
    ? "Parabéns! Você dominou os conceitos dos sistemas reprodutores e cruzou a chegada na frente."
    : "Quase lá! Revise as explicações de cada órgão e tente novamente para vencer o rival.";

  document.getElementById("final-acertos").textContent = `${acertos}/10`;
  document.getElementById("final-pontos").textContent = `${pontos}`;
  document.getElementById("final-tempo").textContent = `${tempoTotalSegundos}s`;

  mostrarTela(elTelaFim);

  // Contrato obrigatório de finalização com o portal
  window.parent.postMessage(
    {
      type: "vrgame:finish",
      score: pontos,
      maxScore: pontuacaoMaxima,
      timeMs: tempoTotalMs,
      detail: {
        jogo: "biocorrida",
        acertos: acertos,
        totalPerguntas: perguntas.length,
        venceu: venceu
      }
    },
    "*"
  );
}

function limparTimers() {
  if (intervaloTempo) clearInterval(intervaloTempo);
  if (intervaloRival) clearInterval(intervaloRival);
}

// Eventos dos botões de iniciar e reiniciar
document.getElementById("btn-iniciar").addEventListener("click", iniciarJogo);
document.getElementById("btn-reiniciar").addEventListener("click", iniciarJogo);

// Avisa o portal que o jogo carregou e está pronto
window.addEventListener("load", () => {
  notificarAlturaPortal();
  window.parent.postMessage({ type: "vrgame:ready" }, "*");
});