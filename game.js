/* ==========================================================================
   EXAM REVIEW - Caderno de Revisão Escolar
   Autora: Yasmin (8º ano B)
   ========================================================================== */

// Banco de dados com os conteúdos de cada disciplina (15 perguntas por tema)
const BANCO_MATERIAS = {
  portugues: {
    nome: "Português",
    temas: [
      {
        id: "classes-gramaticais",
        titulo: "Classes de Palavras e Verbos",
        palavrasChave: "substantivo adjetivo verbo pronome adverbio artigo classes palavras",
        descricao: "Identificação de substantivos, adjetivos, verbos e tempos verbais",
        perguntas: [
          {
            nivel: "Fácil",
            enunciado: "Qual palavra abaixo é um substantivo (dá nome a um ser ou objeto)?",
            opcoes: ["Correr", "Caderno", "Bonito", "Rapidamente"],
            correta: 1,
            explicacao: "'Caderno' é um substantivo porque dá nome a um objeto. 'Correr' é verbo, 'bonito' é adjetivo e 'rapidamente' é advérbio."
          },
          {
            nivel: "Fácil",
            enunciado: "Na frase 'O cachorro peludo latiu alto', qual palavra é um adjetivo?",
            opcoes: ["Cachorro", "Latiu", "Peludo", "O"],
            correta: 2,
            explicacao: "'Peludo' é um adjetivo porque dá uma característica ao substantivo 'cachorro'."
          },
          {
            nivel: "Fácil",
            enunciado: "Qual palavra indica uma ação (verbo) na frase 'Os alunos estudam para a prova'?",
            opcoes: ["Alunos", "Estudam", "Para", "Prova"],
            correta: 1,
            explicacao: "'Estudam' é o verbo da frase, pois mostra a ação praticada pelos alunos."
          },
          {
            nivel: "Fácil",
            enunciado: "Qual é o plural correto da palavra 'papel'?",
            opcoes: ["Papels", "Papéis", "Papeis", "Papéises"],
            correta: 1,
            explicacao: "Palavras terminadas em -el fazem o plural em -éis com acento agudo: 'papéis'."
          },
          {
            nivel: "Fácil",
            enunciado: "Na frase 'Ela chegou cedo na escola', a palavra 'Ela' é um:",
            opcoes: ["Pronome pessoal", "Adjetivo", "Substantivo próprio", "Artigo definido"],
            correta: 0,
            explicacao: "'Ela' é um pronome pessoal que substitui o nome de alguém na frase."
          },
          {
            nivel: "Médio",
            enunciado: "Em qual tempo verbal está o verbo na frase 'Amanhã nós viajaremos cedo'?",
            opcoes: ["Passado (Pretérito)", "Presente", "Futuro", "Infinitivo"],
            correta: 2,
            explicacao: "'Viajaremos' indica algo que ainda vai acontecer, portanto está no tempo Futuro."
          },
          {
            nivel: "Médio",
            enunciado: "Na frase 'O menino correu muito rápido', a palavra 'muito' modifica o sentido de 'rápido'. Ela é um:",
            opcoes: ["Substantivo", "Advérbio", "Verbo", "Preposição"],
            correta: 1,
            explicacao: "'Muito' é um advérbio de intensidade, pois intensifica o modo como o menino correu."
          },
          {
            nivel: "Médio",
            enunciado: "Qual alternativa apresenta apenas artigos definidos?",
            opcoes: ["Um, uma, uns, umas", "O, a, os, as", "De, em, por, com", "Eu, tu, ele, nós"],
            correta: 1,
            explicacao: "'O, a, os, as' são artigos definidos porque determinam o substantivo de forma exata."
          },
          {
            nivel: "Médio",
            enunciado: "Qual palavra abaixo é um substantivo abstrato (indica sentimento, ação ou estado)?",
            opcoes: ["Árvore", "Alegria", "Pedra", "Mochila"],
            correta: 1,
            explicacao: "'Alegria' é um substantivo abstrato porque depende de alguém sentir para existir."
          },
          {
            nivel: "Médio",
            enunciado: "Qual é o sujeito da oração 'As estrelas brilhavam no céu escuro'?",
            opcoes: ["No céu escuro", "Brilhavam", "As estrelas", "Céu escuro"],
            correta: 2,
            explicacao: "'As estrelas' é o sujeito, pois é de quem se fala e quem pratica a ação de brilhar."
          },
          {
            nivel: "Difícil",
            enunciado: "Na frase 'Comprei um livro e o li ontem', a palavra destacada 'o' funciona como:",
            opcoes: ["Artigo definido", "Pronome oblíquo", "Preposição", "Conjunção"],
            correta: 1,
            explicacao: "Antes do verbo 'li', o 'o' substitui 'o livro' (li ele), funcionando como pronome pessoal oblíquo."
          },
          {
            nivel: "Difícil",
            enunciado: "Qual frase usa uma conjunção que indica ideia de oposição (contraste)?",
            opcoes: ["Estudei muito e passei.", "Estudei muito, mas fiquei nervoso.", "Vou estudar porque tenho prova.", "Quando chegar, me avise."],
            correta: 1,
            explicacao: "A conjunção 'mas' liga duas ideias opostas (estudar muito versus ficar nervoso)."
          },
          {
            nivel: "Difícil",
            enunciado: "Em 'Havia muitas pessoas na sala', por que o verbo 'haver' ficou no singular?",
            opcoes: ["Foi um erro de digitação", "Porque no sentido de existir ele é impessoal", "Porque 'pessoas' é singular", "Porque está no futuro"],
            correta: 1,
            explicacao: "Quando o verbo 'haver' significa 'existir', ele não tem sujeito (é impessoal) e fica sempre no singular."
          },
          {
            nivel: "Difícil",
            enunciado: "Qual das palavras abaixo está no modo Imperativo (expressa ordem ou pedido)?",
            opcoes: ["Estudava", "Estudaria", "Estude", "Estudarmos"],
            correta: 2,
            explicacao: "'Estude!' está no modo Imperativo, usado para dar um conselho, pedido ou ordem."
          },
          {
            nivel: "Difícil",
            enunciado: "Na frase 'O bolo foi feito pela avó', o termo 'pela avó' é chamado de:",
            opcoes: ["Sujeito simples", "Agente da passiva", "Objeto direto", "Vocativo"],
            correta: 1,
            explicacao: "Na voz passiva, quem pratica a ação sofrida pelo sujeito ('o bolo') é o agente da passiva ('pela avó')."
          }
        ]
      },
      {
        id: "ortografia-acentuacao",
        titulo: "Ortografia, Acentuação e Pontuação",
        palavrasChave: "acento ortografia virgula pontuacao porque crase oxitona paroxitona",
        descricao: "Regras de acentuação, uso dos porquês e sinais de pontuação",
        perguntas: [
          {
            nivel: "Fácil",
            enunciado: "Qual sinal de pontuação usamos no final de uma pergunta direta?",
            opcoes: ["Ponto final (.)", "Ponto de interrogação (?)", "Ponto de exclamação (!)", "Vírgula (,)"],
            correta: 1,
            explicacao: "O ponto de interrogação (?) é usado sempre ao final de perguntas diretas."
          },
          {
            nivel: "Fácil",
            enunciado: "Qual palavra abaixo está escrita corretamente?",
            opcoes: ["Caza", "Casa", "Kasa", "Cassa"],
            correta: 1,
            explicacao: "Escreve-se 'casa' com S, pois entre duas vogais o S tem som de Z."
          },
          {
            nivel: "Fácil",
            enunciado: "A palavra 'café' recebe acento agudo porque é uma:",
            opcoes: ["Oxítona terminada em E", "Paroxítona terminada em A", "Proparoxítona", "Monossílaba átona"],
            correta: 0,
            explicacao: "A sílaba mais forte é a última ('fé'), então é oxítona terminada em E, e todas assim são acentuadas."
          },
          {
            nivel: "Fácil",
            enunciado: "Qual é a regra para acentuar palavras proparoxítonas (como 'lâmpada' e 'médico')?",
            opcoes: ["Nunca são acentuadas", "Apenas as terminadas em A", "Todas são acentuadas", "Apenas no plural"],
            correta: 2,
            explicacao: "Regra de ouro do português: TODAS as palavras proparoxítonas recebem acento gráfico!"
          },
          {
            nivel: "Fácil",
            enunciado: "Antes das consoantes P e B, qual letra devemos usar?",
            opcoes: ["N", "M", "L", "R"],
            correta: 1,
            explicacao: "Usa-se sempre M antes de P e B, como em 'campo' e 'tambor'."
          },
          {
            nivel: "Médio",
            enunciado: "Complete corretamente: '_____ você não veio à aula ontem?'",
            opcoes: ["Porque", "Por que", "Porquê", "Por quê"],
            correta: 1,
            explicacao: "No início de perguntas usamos 'Por que' separado e sem acento (equivale a 'por qual motivo')."
          },
          {
            nivel: "Médio",
            enunciado: "Complete a resposta: 'Não fui à aula _____ estava com febre.'",
            opcoes: ["porque", "por que", "porquê", "por quê"],
            correta: 0,
            explicacao: "Em respostas e explicações usamos 'porque' junto e sem acento (equivale a 'pois')."
          },
          {
            nivel: "Médio",
            enunciado: "Em 'Comprei maçã, banana, uva e pera', a vírgula foi usada para:",
            opcoes: ["Separar uma pergunta", "Separar itens de uma enumeração", "Indicar surpresa", "Encerrar a frase"],
            correta: 1,
            explicacao: "A vírgula separa elementos listados em sequência (uma enumeração)."
          },
          {
            nivel: "Médio",
            enunciado: "Qual palavra abaixo perdeu o acento no Novo Acordo Ortográfico?",
            opcoes: ["Saúde", "Ideia", "Árvore", "Você"],
            correta: 1,
            explicacao: "Ditongos abertos 'ei' e 'oi' em palavras paroxítonas perderam o acento: 'ideia' e 'heroico'."
          },
          {
            nivel: "Médio",
            enunciado: "Qual opção completa corretamente: 'Ele agiu _____ durante o jogo.' (contrário de bem)",
            opcoes: ["mau", "mal", "máu", "mál"],
            correta: 1,
            explicacao: "'Mal' com L é o contrário de 'bem'. 'Mau' com U é o contrário de 'bom'."
          },
          {
            nivel: "Difícil",
            enunciado: "Quando usamos 'por quê' (separado e com acento)?",
            opcoes: ["No começo de perguntas", "Em respostas longas", "No final de frases interrogativas", "Como substantivo com artigo"],
            correta: 2,
            explicacao: "No final de frases (antes de ponto final, interrogação ou exclamação), usa-se 'por quê' com acento."
          },
          {
            nivel: "Difícil",
            enunciado: "Em qual frase o uso da crase (à) está correto?",
            opcoes: ["Fui à pé para a escola.", "Entreguei o trabalho à professora.", "Comecei à estudar agora.", "Ele foi à cavalo."],
            correta: 1,
            explicacao: "Usa-se crase antes de palavras femininas que aceitam artigo 'a' quando o verbo pede preposição 'a' (entregar a + a professora)."
          },
          {
            nivel: "Difícil",
            enunciado: "Por que a frase 'Não, espere!' tem sentido diferente de 'Não espere!'?",
            opcoes: ["Não há diferença", "A vírgula muda a ordem de esperar para não esperar", "O ponto de exclamação muda o verbo", "Apenas por estética"],
            correta: 1,
            explicacao: "Em 'Não, espere!', a pessoa pede para aguardar. Sem vírgula ('Não espere!'), ela manda ir embora sem esperar."
          },
          {
            nivel: "Difícil",
            enunciado: "Qual palavra abaixo é acentuada pela regra do hiato?",
            opcoes: ["Saída", "Café", "Lápis", "Fácil"],
            correta: 0,
            explicacao: "Em 'sa-í-da', o 'í' fica sozinho na sílaba após outra vogal, formando hiato tônico."
          },
          {
            nivel: "Difícil",
            enunciado: "Qual alternativa usa corretamente 'mas' e 'mais'?",
            opcoes: ["Quero mas água, mais está acabando.", "Quero mais água, mas está acabando.", "Mais eu não sabia disso.", "Ele é o mas alto da turma."],
            correta: 1,
            explicacao: "'Mais' indica quantidade (contrário de menos) e 'mas' indica oposição (equivale a porém)."
          }
        ]
      }
    ]
  },

  matematica: {
    nome: "Matemática",
    temas: [
      {
        id: "fracoes-porcentagem",
        titulo: "Frações, Decimais e Porcentagem",
        palavrasChave: "fracao fracoes porcentagem decimal metade dobro regra de tres",
        descricao: "Cálculos com frações, números decimais e porcentagens do dia a dia",
        perguntas: [
          {
            nivel: "Fácil",
            enunciado: "Se uma pizza foi dividida em 8 fatias iguais e você comeu 2, qual fração representa o que você comeu?",
            opcoes: ["2/8", "8/2", "2/6", "6/8"],
            correta: 0,
            explicacao: "O número de baixo (denominador) mostra o total de fatias (8) e o de cima (numerador) quantas você pegou (2): 2/8."
          },
          {
            nivel: "Fácil",
            enunciado: "Quanto é 50% de 40 reais?",
            opcoes: ["10 reais", "20 reais", "30 reais", "50 reais"],
            correta: 1,
            explicacao: "50% é exatamente a metade de um valor. A metade de 40 é 20."
          },
          {
            nivel: "Fácil",
            enunciado: "Qual número decimal é igual à fração 1/2 (metade)?",
            opcoes: ["0,2", "0,5", "1,2", "2,0"],
            correta: 1,
            explicacao: "Dividindo 1 por 2 encontramos 0,5 (meio)."
          },
          {
            nivel: "Fácil",
            enunciado: "Quanto é 1/4 + 2/4?",
            opcoes: ["3/8", "3/4", "2/4", "3/16"],
            correta: 1,
            explicacao: "Quando os denominadores (números de baixo) são iguais, somamos só os de cima: 1 + 2 = 3, mantendo o 4 embaixo."
          },
          {
            nivel: "Fácil",
            enunciado: "Quanto é 10% de 150?",
            opcoes: ["1,5", "15", "30", "150"],
            correta: 1,
            explicacao: "Para achar 10% de um número, basta dividir por 10 (ou andar uma casa com a vírgula): 150 ÷ 10 = 15."
          },
          {
            nivel: "Médio",
            enunciado: "Simplificando a fração 6/12 até ficar irredutível, encontramos:",
            opcoes: ["3/6", "2/4", "1/2", "1/3"],
            correta: 2,
            explicacao: "Dividindo o número de cima e o de baixo por 6, temos: 6÷6 = 1 e 12÷6 = 2, resultando em 1/2."
          },
          {
            nivel: "Médio",
            enunciado: "Uma camiseta custa R$ 80,00 e tem 25% de desconto. Qual o valor do desconto?",
            opcoes: ["R$ 15,00", "R$ 20,00", "R$ 25,00", "R$ 60,00"],
            correta: 1,
            explicacao: "25% equivale a 1/4 (um quarto). Dividindo 80 por 4, o desconto é de R$ 20,00."
          },
          {
            nivel: "Médio",
            enunciado: "Quanto é 1/2 + 1/3?",
            opcoes: ["2/5", "5/6", "2/6", "3/5"],
            correta: 1,
            explicacao: "O MMC entre 2 e 3 é 6. Convertendo as frações: 3/6 + 2/6 = 5/6."
          },
          {
            nivel: "Médio",
            enunciado: "A fração 3/4 corresponde a qual porcentagem?",
            opcoes: ["25%", "34%", "50%", "75%"],
            correta: 3,
            explicacao: "3 dividido por 4 dá 0,75. Multiplicando por 100, temos 75%."
          },
          {
            nivel: "Médio",
            enunciado: "Quanto é 0,4 × 0,2?",
            opcoes: ["0,8", "0,08", "8,0", "0,6"],
            correta: 1,
            explicacao: "4 × 2 = 8. Como temos duas casas decimais no total (uma em cada número), o resultado é 0,08."
          },
          {
            nivel: "Difícil",
            enunciado: "Em uma sala com 40 alunos, 30% usam óculos. Quantos alunos NÃO usam óculos?",
            opcoes: ["12 alunos", "28 alunos", "30 alunos", "10 alunos"],
            correta: 1,
            explicacao: "30% de 40 são 12 alunos que usam óculos. Logo, 40 - 12 = 28 alunos não usam."
          },
          {
            nivel: "Difícil",
            enunciado: "Quanto é 2/3 de 45?",
            opcoes: ["15", "30", "20", "35"],
            correta: 1,
            explicacao: "Dividimos 45 pelo denominador 3 (dá 15) e multiplicamos pelo numerador 2: 15 × 2 = 30."
          },
          {
            nivel: "Difícil",
            enunciado: "Um produto subiu de R$ 50,00 para R$ 60,00. Qual foi o percentual de aumento?",
            opcoes: ["10%", "15%", "20%", "25%"],
            correta: 2,
            explicacao: "O aumento foi de R$ 10,00 sobre R$ 50,00. Como 10/50 = 20/100, o aumento foi de 20%."
          },
          {
            nivel: "Difícil",
            enunciado: "Qual é o resultado da divisão de frações: (3/5) ÷ (3/10)?",
            opcoes: ["9/50", "2", "1/2", "6/15"],
            correta: 1,
            explicacao: "Conservamos a primeira fração e multiplicamos pelo inverso da segunda: (3/5) × (10/3) = 30/15 = 2."
          },
          {
            nivel: "Difícil",
            enunciado: "Se 4 cadernos custam R$ 36,00, quanto custarão 7 cadernos iguais?",
            opcoes: ["R$ 54,00", "R$ 63,00", "R$ 72,00", "R$ 49,00"],
            correta: 1,
            explicacao: "Cada caderno custa 36 ÷ 4 = R$ 9,00. Multiplicando por 7 cadernos: 9 × 7 = R$ 63,00."
          }
        ]
      },
      {
        id: "equacoes-geometria",
        titulo: "Equações do 1º Grau e Geometria",
        palavrasChave: "equacao x algebra area perimetro triangulo quadrado angulo geometria",
        descricao: "Resolução de equações simples, áreas, perímetros e ângulos",
        perguntas: [
          {
            nivel: "Fácil",
            enunciado: "Na equação x + 5 = 12, qual é o valor de x?",
            opcoes: ["5", "7", "12", "17"],
            correta: 1,
            explicacao: "Subtraindo 5 dos dois lados: x = 12 - 5, então x = 7."
          },
          {
            nivel: "Fácil",
            enunciado: "Qual é o perímetro de um quadrado que tem lados medindo 6 cm?",
            opcoes: ["12 cm", "24 cm", "36 cm", "18 cm"],
            correta: 1,
            explicacao: "Perímetro é a soma de todos os lados. Um quadrado tem 4 lados iguais: 6 + 6 + 6 + 6 = 24 cm."
          },
          {
            nivel: "Fácil",
            enunciado: "Quantos graus mede um ângulo reto (como o canto de uma folha de caderno)?",
            opcoes: ["45°", "90°", "180°", "360°"],
            correta: 1,
            explicacao: "Um ângulo reto mede exatamente 90 graus."
          },
          {
            nivel: "Fácil",
            enunciado: "Se 3x = 18, quanto vale x?",
            opcoes: ["3", "6", "15", "21"],
            correta: 1,
            explicacao: "Dividindo 18 por 3, descobrimos que x = 6."
          },
          {
            nivel: "Fácil",
            enunciado: "Qual é a área de um retângulo de 5 m de base por 4 m de altura?",
            opcoes: ["9 m²", "18 m²", "20 m²", "25 m²"],
            correta: 2,
            explicacao: "A área do retângulo é base × altura: 5 × 4 = 20 m²."
          },
          {
            nivel: "Médio",
            enunciado: "Resolva a equação: 2x - 4 = 10.",
            opcoes: ["x = 3", "x = 7", "x = 14", "x = 6"],
            correta: 1,
            explicacao: "Passamos o -4 somando: 2x = 14. Depois dividimos por 2: x = 7."
          },
          {
            nivel: "Médio",
            enunciado: "A soma dos ângulos internos de qualquer triângulo é sempre igual a:",
            opcoes: ["90°", "180°", "270°", "360°"],
            correta: 1,
            explicacao: "Em qualquer triângulo, se somarmos seus três ângulos internos, o resultado é sempre 180°."
          },
          {
            nivel: "Médio",
            enunciado: "Qual é a área de um triângulo com base de 8 cm e altura de 5 cm?",
            opcoes: ["40 cm²", "20 cm²", "13 cm²", "80 cm²"],
            correta: 1,
            explicacao: "A área do triângulo é (base × altura) ÷ 2. Logo: (8 × 5) ÷ 2 = 40 ÷ 2 = 20 cm²."
          },
          {
            nivel: "Médio",
            enunciado: "Quanto vale (-4) + (-6)?",
            opcoes: ["+10", "-10", "+2", "-2"],
            correta: 1,
            explicacao: "Na soma de dois números negativos, somamos os valores e mantemos o sinal negativo: -10."
          },
          {
            nivel: "Médio",
            enunciado: "Um triângulo que possui os três lados com medidas diferentes é chamado de:",
            opcoes: ["Equilátero", "Isósceles", "Escaleno", "Retângulo"],
            correta: 2,
            explicacao: "Escaleno tem os 3 lados diferentes; isósceles tem 2 iguais; equilátero tem os 3 iguais."
          },
          {
            nivel: "Difícil",
            enunciado: "Resolva a equação: 5x - 3 = 2x + 12.",
            opcoes: ["x = 3", "x = 5", "x = 9", "x = 15"],
            correta: 1,
            explicacao: "Agrupando x de um lado e números do outro: 5x - 2x = 12 + 3 → 3x = 15 → x = 5."
          },
          {
            nivel: "Difícil",
            enunciado: "O dobro de um número somado com 7 é igual a 25. Que número é esse?",
            opcoes: ["8", "9", "16", "18"],
            correta: 1,
            explicacao: "Montamos a equação: 2x + 7 = 25 → 2x = 18 → x = 9."
          },
          {
            nivel: "Difícil",
            enunciado: "Um quadrado tem área de 64 cm². Qual é o seu perímetro?",
            opcoes: ["8 cm", "16 cm", "32 cm", "64 cm"],
            correta: 2,
            explicacao: "Se a área é 64 cm², cada lado mede √64 = 8 cm. O perímetro é 4 × 8 = 32 cm."
          },
          {
            nivel: "Difícil",
            enunciado: "Quanto vale (-3) × (-5) + (-4)?",
            opcoes: ["+11", "-19", "+19", "-11"],
            correta: 0,
            explicacao: "Primeiro multiplicamos: (-3) × (-5) = +15 (menos com menos dá mais). Depois: 15 - 4 = +11."
          },
          {
            nivel: "Difícil",
            enunciado: "Em um triângulo retângulo, dois ângulos medem 90° e 35°. Quanto mede o terceiro ângulo?",
            opcoes: ["45°", "55°", "65°", "125°"],
            correta: 1,
            explicacao: "Como a soma total é 180°, fazemos: 180° - (90° + 35°) = 180° - 125° = 55°."
          }
        ]
      }
    ]
  },

  ciencias: {
    nome: "Ciências",
    temas: [
      {
        id: "celulas-corpo-humano",
        titulo: "Células e Corpo Humano",
        palavrasChave: "celula celulas corpo humano sistemas digestorio respiratorio circulatorio",
        descricao: "Estrutura das células e funcionamento dos sistemas do corpo humano",
        perguntas: [
          {
            nivel: "Fácil",
            enunciado: "Qual é a menor unidade viva que forma todos os seres vivos?",
            opcoes: ["Átomo", "Célula", "Órgão", "Molécula"],
            correta: 1,
            explicacao: "A célula é a menor unidade estrutural e funcional de todos os seres vivos."
          },
          {
            nivel: "Fácil",
            enunciado: "Qual sistema do corpo humano é responsável por levar oxigênio para o sangue?",
            opcoes: ["Sistema digestório", "Sistema respiratório", "Sistema esquelético", "Sistema urinário"],
            correta: 1,
            explicacao: "O sistema respiratório (nariz, traqueia e pulmões) realiza as trocas gasosas, levando oxigênio ao sangue."
          },
          {
            nivel: "Fácil",
            enunciado: "Qual órgão funciona como uma bomba que impulsiona o sangue pelo corpo?",
            opcoes: ["Pulmão", "Estômago", "Coração", "Fígado"],
            correta: 2,
            explicacao: "O coração é um músculo oco que bombeia o sangue para todo o organismo."
          },
          {
            nivel: "Fácil",
            enunciado: "Onde começa a digestão dos alimentos no corpo humano?",
            opcoes: ["No estômago", "Na boca", "No intestino", "No esôfago"],
            correta: 1,
            explicacao: "A digestão começa na boca, com a mastigação dos dentes e a ação da saliva."
          },
          {
            nivel: "Fácil",
            enunciado: "Qual parte da célula guarda o material genético (DNA) nas células eucariontes?",
            opcoes: ["Membrana plasmática", "Núcleo", "Parede celular", "Vacúolo"],
            correta: 1,
            explicacao: "O núcleo funciona como o centro de comando da célula e protege o DNA."
          },
          {
            nivel: "Médio",
            enunciado: "Qual estrutura existe na célula vegetal, mas NÃO existe na célula animal?",
            opcoes: ["Núcleo", "Mitocôndria", "Cloroplasto", "Membrana plasmática"],
            correta: 2,
            explicacao: "Os cloroplastos possuem clorofila e realizam a fotossíntese nas plantas."
          },
          {
            nivel: "Médio",
            enunciado: "Qual organela celular é responsável por produzir energia (respiração celular)?",
            opcoes: ["Ribossomo", "Mitocôndria", "Lisossomo", "Complexo de Golgi"],
            correta: 1,
            explicacao: "A mitocôndria é a 'usina de energia' da célula, transformando glicose e oxigênio em energia."
          },
          {
            nivel: "Médio",
            enunciado: "Em qual órgão ocorre a maior parte da absorção dos nutrientes dos alimentos?",
            opcoes: ["Estômago", "Intestino delgado", "Esôfago", "Faringe"],
            correta: 1,
            explicacao: "O intestino delgado possui vilosidades que absorvem os nutrientes digeridos para o sangue."
          },
          {
            nivel: "Médio",
            enunciado: "Qual é a função principal dos glóbulos brancos (leucócitos) no sangue?",
            opcoes: ["Transportar oxigênio", "Defender o corpo contra infecções", "Coagular o sangue", "Produzir vitaminas"],
            correta: 1,
            explicacao: "Os glóbulos brancos são os soldados do sistema imunológico, combatendo vírus e bactérias."
          },
          {
            nivel: "Médio",
            enunciado: "Qual sistema coordena os movimentos, os sentidos e o pensamento?",
            opcoes: ["Sistema nervoso", "Sistema muscular", "Sistema endócrino", "Sistema linfático"],
            correta: 0,
            explicacao: "O sistema nervoso (cérebro, medula espinhal e nervos) recebe estímulos e comanda respostas."
          },
          {
            nivel: "Difícil",
            enunciado: "Qual é a diferença principal entre uma célula procarionte (bactéria) e uma eucarionte?",
            opcoes: ["A procarionte não tem membrana", "A procarionte não tem núcleo organizado por membrana", "A eucarionte não tem DNA", "A procarionte é muito maior"],
            correta: 1,
            explicacao: "Células procariontes não possuem carioteca (membrana nuclear); seu DNA fica espalhado no citoplasma."
          },
          {
            nivel: "Difícil",
            enunciado: "Nos pulmões, em qual estrutura microscópica ocorre a troca gasosa (hematose)?",
            opcoes: ["Brônquios", "Alvéolos pulmonares", "Laringe", "Diafragma"],
            correta: 1,
            explicacao: "Nos alvéolos pulmonares, o oxigênio passa para o sangue e o gás carbônico sai para ser expirado."
          },
          {
            nivel: "Difícil",
            enunciado: "Qual é a diferença entre artérias e veias no sistema cardiovascular?",
            opcoes: ["Artérias levam sangue que sai do coração; veias trazem sangue de volta ao coração", "Artérias só têm sangue azul", "Veias pulsam mais forte que artérias", "Não existe diferença"],
            correta: 0,
            explicacao: "Artérias saem do coração sob alta pressão; veias retornam com o sangue ao coração."
          },
          {
            nivel: "Difícil",
            enunciado: "Qual glândula produz o hormônio insulina, que controla o açúcar no sangue?",
            opcoes: ["Tireoide", "Pâncreas", "Hipófise", "Suprarrenal"],
            correta: 1,
            explicacao: "O pâncreas produz insulina e glucagon, regulando a quantidade de glicose no sangue."
          },
          {
            nivel: "Difícil",
            enunciado: "A sequência correta de organização dos seres vivos, do mais simples ao mais complexo, é:",
            opcoes: ["Tecido → Célula → Órgão → Sistema", "Célula → Tecido → Órgão → Sistema", "Órgão → Tecido → Célula → Sistema", "Sistema → Órgão → Tecido → Célula"],
            correta: 1,
            explicacao: "Células semelhantes formam tecidos, que formam órgãos, que trabalham juntos nos sistemas."
          }
        ]
      },
      {
        id: "ecologia-materia-energia",
        titulo: "Ecologia, Água e Estados da Matéria",
        palavrasChave: "ecologia cadeia alimentar agua estados materia solido liquido gasoso energia",
        descricao: "Cadeias alimentares, ciclo da água e transformações físicas",
        perguntas: [
          {
            nivel: "Fácil",
            enunciado: "Quais são os três estados físicos mais comuns da água na natureza?",
            opcoes: ["Quente, morno e frio", "Sólido, líquido e gasoso", "Doce, salgado e mineral", "Vapor, nuvem e chuva"],
            correta: 1,
            explicacao: "A água pode ser encontrada no estado sólido (gelo), líquido (rios) e gasoso (vapor)."
          },
          {
            nivel: "Fácil",
            enunciado: "Na cadeia alimentar, quem são os seres produtores (que fabricam seu próprio alimento)?",
            opcoes: ["Leões e lobos", "Plantas e algas", "Fungos e bactérias", "Seres humanos"],
            correta: 1,
            explicacao: "Plantas e algas fazem fotossíntese usando luz solar, por isso são a base da cadeia alimentar."
          },
          {
            nivel: "Fácil",
            enunciado: "Como se chama a passagem da água do estado líquido para o gasoso (vapor)?",
            opcoes: ["Solidificação", "Fusão", "Evaporação (Vaporização)", "Condensação"],
            correta: 2,
            explicacao: "Quando a água líquida aquece e vira vapor, ocorre a vaporização/evaporação."
          },
          {
            nivel: "Fácil",
            enunciado: "Qual gás as plantas absorvem do ar para fazer fotossíntese?",
            opcoes: ["Gás oxigênio", "Gás carbônico", "Gás hélio", "Gás nitrogênio"],
            correta: 1,
            explicacao: "As plantas absorvem gás carbônico (CO₂) e liberam gás oxigênio durante a fotossíntese."
          },
          {
            nivel: "Fácil",
            enunciado: "Qual destas fontes de energia é considerada renovável e limpa?",
            opcoes: ["Carvão mineral", "Petróleo", "Energia solar", "Gás natural"],
            correta: 2,
            explicacao: "A energia solar vem da luz do Sol, não se esgota e não emite gases poluentes."
          },
          {
            nivel: "Médio",
            enunciado: "Qual é o papel dos decompositores (fungos e bactérias) no meio ambiente?",
            opcoes: ["Produzir oxigênio", "Reciclar a matéria orgânica devolvendo nutrientes ao solo", "Caçar animais maiores", "Impedir a chuva"],
            correta: 1,
            explicacao: "Os decompositores transformam restos de seres vivos em sais minerais que adubam o solo."
          },
          {
            nivel: "Médio",
            enunciado: "Quando o vapor de água esfria no alto da atmosfera e forma as nuvens, ocorre a:",
            opcoes: ["Fusão", "Condensação (Liquefação)", "Sublimação", "Solidificação"],
            correta: 1,
            explicacao: "A passagem do estado gasoso para o líquido é chamada de condensação."
          },
          {
            nivel: "Médio",
            enunciado: "Qual fenômeno é responsável por manter a Terra aquecida na temperatura ideal para a vida, mas que em excesso causa aquecimento global?",
            opcoes: ["Chuva ácida", "Efeito estufa", "Camada de ozônio", "Maré alta"],
            correta: 1,
            explicacao: "O efeito estufa natural retém calor na Terra; o excesso de poluição intensifica esse efeito."
          },
          {
            nivel: "Médio",
            enunciado: "Na cadeia 'Capim → Gafanhoto → Sapo → Cobra', o sapo ocupa qual nível?",
            opcoes: ["Produtor", "Consumidor primário", "Consumidor secundário", "Decompositor"],
            correta: 2,
            explicacao: "Capim é produtor; gafanhoto é consumidor primário; sapo come o gafanhoto, logo é consumidor secundário."
          },
          {
            nivel: "Médio",
            enunciado: "Misturar água e óleo forma uma mistura:",
            opcoes: ["Homogênea (uma fase só)", "Heterogênea (duas fases visíveis)", "Química explosiva", "Gasosa"],
            correta: 1,
            explicacao: "Água e óleo não se dissolvem entre si, formando duas camadas visíveis (mistura heterogênea)."
          },
          {
            nivel: "Difícil",
            enunciado: "Qual método separa melhor uma mistura de água com sal dissolvido para recuperar o sal?",
            opcoes: ["Filtração simples", "Evaporação ou destilação", "Catação", "Peneiração"],
            correta: 1,
            explicacao: "Como o sal está dissolvido na água, evaporar a água deixa o sal sólido separado no recipiente."
          },
          {
            nivel: "Difícil",
            enunciado: "Qual relação ecológica ocorre quando duas espécies diferentes vivem juntas e ambas se beneficiam obrigatoriamente (ex: líquens)?",
            opcoes: ["Parasitismo", "Mutualismo", "Predatismo", "Competição"],
            correta: 1,
            explicacao: "No mutualismo, ambos os seres vivos ganham vantagens e dependem dessa associação."
          },
          {
            nivel: "Difícil",
            enunciado: "Qual é a diferença entre uma transformação física (rasgar papel) e uma química (queimar papel)?",
            opcoes: ["Na química formam-se novas substâncias (cinzas e fumaça)", "Na física o papel desaparece", "Ambas são iguais", "Na química não há mudança de cor"],
            correta: 0,
            explicacao: "Transformações químicas alteram a composição do material, criando novas substâncias."
          },
          {
            nivel: "Difícil",
            enunciado: "Por que a camada de ozônio é essencial para os seres vivos na Terra?",
            opcoes: ["Porque produz chuva", "Porque filtra grande parte dos raios ultravioleta (UV) do Sol", "Porque gera vento", "Porque congela os polos"],
            correta: 1,
            explicacao: "A camada de ozônio na estratosfera protege os seres vivos contra a radiação UV prejudicial."
          },
          {
            nivel: "Difícil",
            enunciado: "Em uma cadeia alimentar, o que acontece com a quantidade de energia disponível conforme passa para os níveis seguintes?",
            opcoes: ["Aumenta muito", "Permanece sempre igual", "Diminui a cada nível", "Duplica no topo"],
            correta: 2,
            explicacao: "Cada ser vivo gasta parte da energia para sobreviver, então menos energia passa para o próximo nível."
          }
        ]
      }
    ]
  },

  geografia: {
    nome: "Geografia",
    temas: [
      {
        id: "brasil-regioes-relevo",
        titulo: "Brasil, Regiões, Relevo e Clima",
        palavrasChave: "brasil regioes relevo clima biomas amazonia cerrado nordeste sul",
        descricao: "Regiões brasileiras, formas de relevo, climas e biomas",
        perguntas: [
          {
            nivel: "Fácil",
            enunciado: "Em quantas grandes regiões o IBGE divide oficialmente o Brasil?",
            opcoes: ["3 regiões", "4 regiões", "5 regiões", "6 regiões"],
            correta: 2,
            explicacao: "O Brasil é dividido em 5 regiões: Norte, Nordeste, Centro-Oeste, Sudeste e Sul."
          },
          {
            nivel: "Fácil",
            enunciado: "Qual é a maior floresta tropical do mundo, localizada principalmente na Região Norte do Brasil?",
            opcoes: ["Mata Atlântica", "Floresta Amazônica", "Caatinga", "Pampa"],
            correta: 1,
            explicacao: "A Floresta Amazônica é a maior floresta tropical do planeta e possui imensa biodiversidade."
          },
          {
            nivel: "Fácil",
            enunciado: "Qual é a capital federal do Brasil?",
            opcoes: ["São Paulo", "Rio de Janeiro", "Brasília", "Salvador"],
            correta: 2,
            explicacao: "Brasília, localizada no Distrito Federal (Região Centro-Oeste), é a capital do Brasil desde 1960."
          },
          {
            nivel: "Fácil",
            enunciado: "Qual bioma brasileiro é exclusivo do Brasil e apresenta clima semiárido com cactos e árvores adaptadas à seca?",
            opcoes: ["Pantanal", "Caatinga", "Cerrado", "Mata de Araucárias"],
            correta: 1,
            explicacao: "A Caatinga fica no Nordeste brasileiro e possui plantas adaptadas à falta de chuvas."
          },
          {
            nivel: "Fácil",
            enunciado: "Qual oceano banha todo o litoral leste do Brasil?",
            opcoes: ["Oceano Pacífico", "Oceano Índico", "Oceano Atlântico", "Oceano Ártico"],
            correta: 2,
            explicacao: "Toda a costa brasileira é banhada pelo Oceano Atlântico."
          },
          {
            nivel: "Médio",
            enunciado: "Qual forma de relevo é caracterizada por superfícies altas e relativamente planas, onde predomina a erosão?",
            opcoes: ["Planície", "Planalto", "Depressão absoluta", "Fossa oceânica"],
            correta: 1,
            explicacao: "Planaltos são terrenos elevados onde o desgaste (erosão) das rochas é maior que o acúmulo de sedimentos."
          },
          {
            nivel: "Médio",
            enunciado: "Qual região brasileira concentra a maior população e a maior atividade industrial do país?",
            opcoes: ["Norte", "Nordeste", "Sudeste", "Centro-Oeste"],
            correta: 2,
            explicacao: "A Região Sudeste (SP, RJ, MG, ES) é a mais populosa e industrializada do Brasil."
          },
          {
            nivel: "Médio",
            enunciado: "O Cerrado brasileiro é conhecido como 'berço das águas' porque:",
            opcoes: ["Fica no fundo do mar", "Abriga nascentes de grandes bacias hidrográficas brasileiras", "Chove o ano inteiro sem parar", "É feito apenas de geleiras"],
            correta: 1,
            explicacao: "No Cerrado nascem rios importantes que alimentam bacias como a do São Francisco, Tocantins e Paraná."
          },
          {
            nivel: "Médio",
            enunciado: "Qual é a diferença entre 'tempo atmosférico' e 'clima'?",
            opcoes: ["São exatamente a mesma coisa", "Tempo é o estado momentâneo do ar; clima é o padrão observado por muitos anos", "Clima muda toda hora e tempo nunca muda", "Tempo só existe no inverno"],
            correta: 1,
            explicacao: "O tempo pode mudar em horas (sol de manhã, chuva à tarde); o clima é a média de cerca de 30 anos."
          },
          {
            nivel: "Médio",
            enunciado: "Qual tipo climático predomina na Região Sul do Brasil, apresentando as quatro estações bem definidas?",
            opcoes: ["Equatorial", "Semiárido", "Subtropical", "Desértico"],
            correta: 2,
            explicacao: "Por estar abaixo do Trópico de Capricórnio, o Sul do Brasil tem clima Subtropical, com invernos mais frios."
          },
          {
            nivel: "Difícil",
            enunciado: "O fenômeno dos 'rios voadores' na América do Sul está ligado à:",
            opcoes: ["Umidade liberada pela Floresta Amazônica que leva chuvas ao Centro-Sul", "Poluição das fábricas", "Correntes marítimas geladas", "Erupções vulcânicas"],
            correta: 0,
            explicacao: "As árvores da Amazônia liberam milhões de litros de vapor de água que viajam pelos ventos e geram chuvas."
          },
          {
            nivel: "Difícil",
            enunciado: "O que é o processo de 'êxodo rural' que marcou o Brasil no século XX?",
            opcoes: ["Saída de moradores da cidade para o campo", "Migração em massa da população do campo para as cidades", "Mudança de brasileiros para a Europa", "Turismo ecológico"],
            correta: 1,
            explicacao: "Êxodo rural é o deslocamento de trabalhadores rurais para os centros urbanos em busca de emprego."
          },
          {
            nivel: "Difícil",
            enunciado: "Qual fator natural explica por que o Pantanal alaga grande parte de sua área todos os anos?",
            opcoes: ["Ser uma planície cercada por planaltos de onde descem muitos rios", "Estar no topo de uma montanha", "Ficar próximo ao Polo Sul", "Derretimento de neve"],
            correta: 0,
            explicacao: "O Pantanal é uma grande planície sedimentar que recebe as águas das chuvas dos planaltos ao redor."
          },
          {
            nivel: "Difícil",
            enunciado: "O que são 'ilhas de calor' nas grandes metrópoles brasileiras?",
            opcoes: ["Ilhas turísticas no litoral", "Áreas urbanas com temperatura mais alta que os arredores devido ao asfalto e falta de árvores", "Vulcões ativos", "Regiões de floresta fechada"],
            correta: 1,
            explicacao: "O excesso de concreto, asfalto e pouca vegetação retém mais calor no centro das grandes cidades."
          },
          {
            nivel: "Difícil",
            enunciado: "Por que a maior parte dos rios brasileiros tem grande potencial para gerar energia hidrelétrica?",
            opcoes: ["Porque são rios de planalto com quedas d'água e grande volume de água", "Porque são rios congelados", "Porque correm apenas em deserto", "Porque não têm água doce"],
            correta: 0,
            explicacao: "Rios que correm em terrenos de planalto possuem desníveis que movimentam as turbinas das usinas."
          }
        ]
      },
      {
        id: "cartografia-planeta-terra",
        titulo: "Cartografia, Orientação e Planeta Terra",
        palavrasChave: "mapa cartografia escala rosa dos ventos latitude longitude fuso horario",
        descricao: "Leitura de mapas, coordenadas geográficas e movimentos da Terra",
        perguntas: [
          {
            nivel: "Fácil",
            enunciado: "Quais são os quatro pontos cardeais da Rosa dos Ventos?",
            opcoes: ["Norte, Sul, Leste e Oeste", "Nordeste, Sudeste, Noroeste e Sudoeste", "Cima, Baixo, Direita e Esquerda", "Sol, Lua, Terra e Mar"],
            correta: 0,
            explicacao: "Os quatro pontos cardeais principais são Norte (N), Sul (S), Leste (L/E) e Oeste (O/W)."
          },
          {
            nivel: "Fácil",
            enunciado: "Qual linha imaginária divide a Terra nos hemisférios Norte e Sul?",
            opcoes: ["Meridiano de Greenwich", "Linha do Equador", "Trópico de Capricórnio", "Círculo Polar Ártico"],
            correta: 1,
            explicacao: "A Linha do Equador (latitude 0°) divide o planeta em Hemisfério Norte e Hemisfério Sul."
          },
          {
            nivel: "Fácil",
            enunciado: "O movimento que a Terra faz girando em torno de si mesma, originando os dias e as noites, chama-se:",
            opcoes: ["Translação", "Rotação", "Gravitação", "Inclinação"],
            correta: 1,
            explicacao: "A rotação dura cerca de 24 horas e alterna a iluminação solar entre dia e noite."
          },
          {
            nivel: "Fácil",
            enunciado: "Qual elemento do mapa explica o significado das cores e símbolos desenhados nele?",
            opcoes: ["Título", "Legenda", "Escala", "Fonte"],
            correta: 1,
            explicacao: "A legenda decodifica os símbolos, linhas e cores usados para representar informações no mapa."
          },
          {
            nivel: "Fácil",
            enunciado: "Quanto tempo a Terra leva para dar uma volta completa ao redor do Sol (movimento de translação)?",
            opcoes: ["24 horas", "30 dias", "Aproximadamente 365 dias e 6 horas", "12 horas"],
            correta: 2,
            explicacao: "A translação dura 1 ano (365 dias e 6 horas) e, junto com a inclinação da Terra, define as estações."
          },
          {
            nivel: "Médio",
            enunciado: "Qual linha imaginária divide a Terra em Hemisfério Ocidental (Oeste) e Hemisfério Oriental (Leste)?",
            opcoes: ["Linha do Equador", "Meridiano de Greenwich", "Trópico de Câncer", "Linha Internacional da Data"],
            correta: 1,
            explicacao: "O Meridiano de Greenwich (longitude 0°) divide a Terra nos hemisférios Leste e Oeste."
          },
          {
            nivel: "Médio",
            enunciado: "Para que serve a escala em um mapa?",
            opcoes: ["Mostrar a temperatura do local", "Indicar quantas vezes a realidade foi reduzida para caber no papel", "Mostrar o nome do autor", "Indicar os fusos horários"],
            correta: 1,
            explicacao: "A escala mostra a proporção entre a distância no mapa e a distância real no terreno."
          },
          {
            nivel: "Médio",
            enunciado: "O Brasil está localizado totalmente em qual hemisfério em relação ao Meridiano de Greenwich?",
            opcoes: ["Hemisfério Oriental (Leste)", "Hemisfério Ocidental (Oeste)", "Hemisfério Norte", "Hemisfério Austral"],
            correta: 1,
            explicacao: "Todo o território brasileiro fica a oeste de Greenwich, portanto no Hemisfério Ocidental."
          },
          {
            nivel: "Médio",
            enunciado: "Qual camada interna da Terra é composta por rocha derretida (magma) onde ocorrem correntes de convecção?",
            opcoes: ["Crosta terrestre", "Manto", "Atmosfera", "Hidrosfera"],
            correta: 1,
            explicacao: "O manto fica abaixo da crosta terrestre e movimenta as placas tectônicas."
          },
          {
            nivel: "Médio",
            enunciado: "A distância em graus de qualquer ponto da Terra até a Linha do Equador é chamada de:",
            opcoes: ["Longitude", "Latitude", "Altitude", "Escala"],
            correta: 1,
            explicacao: "Latitude vai de 0° (Equador) até 90° Norte ou 90° Sul."
          },
          {
            nivel: "Difícil",
            enunciado: "Por que ocorrem terremotos e formação de grandes cadeias de montanhas como os Andes?",
            opcoes: ["Pelo encontro e movimentação das placas tectônicas", "Pela força dos ventos", "Pelas marés dos oceanos", "Pelo giro da Lua"],
            correta: 0,
            explicacao: "O choque e o atrito entre placas tectônicas liberam energia (terremotos) e dobram a crosta (montanhas)."
          },
          {
            nivel: "Difícil",
            enunciado: "Em cartografia, qual mapa mostra MAIS detalhes de um bairro pequeno?",
            opcoes: ["Mapa com escala 1:10.000", "Mapa com escala 1:10.000.000", "Planisfério mundial", "Mapa continental"],
            correta: 0,
            explicacao: "Quanto menor o denominador (10.000), menor foi a redução, então a escala é grande e mostra mais detalhes."
          },
          {
            nivel: "Difícil",
            enunciado: "Quando é verão no Hemisfério Sul (Brasil), qual estação ocorre no Hemisfério Norte (Europa/EUA)?",
            opcoes: ["Verão também", "Inverno", "Primavera", "Outono"],
            correta: 1,
            explicacao: "Por causa da inclinação do eixo terrestre, as estações são opostas entre os hemisférios Norte e Sul."
          },
          {
            nivel: "Difícil",
            enunciado: "Por que os fusos horários existem e cada fuso equivale a 15° de longitude?",
            opcoes: ["Porque 360° da Terra divididos por 24 horas do dia resultam em 15° por hora", "Porque existem 15 países no mundo", "Porque o Sol gira em 15 horas", "Por escolha aleatória"],
            correta: 0,
            explicacao: "A Terra gira 360° em 24 horas (360 ÷ 24 = 15°), criando 24 faixas horárias ao redor do globo."
          },
          {
            nivel: "Difícil",
            enunciado: "Qual ferramenta moderna usa satélites em órbita para indicar a localização exata de um aparelho na Terra?",
            opcoes: ["Bússola magnética", "Sistema GPS", "Astrolábio", "Barômetro"],
            correta: 1,
            explicacao: "O GPS (Sistema de Posicionamento Global) calcula latitude e longitude usando sinais de satélites."
          }
        ]
      }
    ]
  }
};

// Variáveis de estado do jogo
let materiaAtual = null;
let temaAtual = null;
let indicePergunta = 0;
let acertosPrimeira = 0;
let tentativasTotais = 0;
let tempoInicio = 0;
let aguardandoProxima = false;

// Referências dos elementos HTML
const telaMaterias = document.getElementById("tela-materias");
const telaConteudos = document.getElementById("tela-conteudos");
const telaJogo = document.getElementById("tela-jogo");
const telaFim = document.getElementById("tela-fim");

const btnVoltar = document.getElementById("btn-voltar");
const btnTema = document.getElementById("btn-tema");
const tituloMateriaSelecionada = document.getElementById("titulo-materia-selecionada");
const campoBusca = document.getElementById("campo-busca");
const btnLimparBusca = document.getElementById("btn-limpar-busca");
const listaTemas = document.getElementById("lista-temas");

const badgeTema = document.getElementById("badge-tema");
const contadorPergunta = document.getElementById("contador-pergunta");
const nivelDificuldade = document.getElementById("nivel-dificuldade");
const barraProgresso = document.getElementById("barra-progresso-preenchida");
const textoPergunta = document.getElementById("texto-pergunta");
const listaAlternativas = document.getElementById("lista-alternativas");
const bracoApontador = document.getElementById("braco-apontador");

const caixaFeedback = document.getElementById("caixa-feedback");
const tituloFeedback = document.getElementById("titulo-feedback");
const textoExplicacao = document.getElementById("texto-explicacao");
const btnProxima = document.getElementById("btn-proxima");

const tituloFim = document.getElementById("titulo-fim");
const resumoFim = document.getElementById("resumo-fim");
const btnOutroTema = document.getElementById("btn-outro-tema");
const btnRefazer = document.getElementById("btn-refazer");

// Função para avisar o portal sobre a altura da tela
function avisarAlturaPortal() {
  const altura = document.documentElement.scrollHeight;
  window.parent.postMessage({ type: "vrgame:resize", height: altura }, "*");
}

// Função para alternar tema claro e escuro
function definirTemaVisual(novoTema) {
  const temaFinal = novoTema === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", temaFinal);
}

btnTema.addEventListener("click", () => {
  const atual = document.documentElement.getAttribute("data-theme");
  definirTemaVisual(atual === "dark" ? "light" : "dark");
});

// Troca entre as telas do caderno
function mostrarTela(telaEscolhida) {
  [telaMaterias, telaConteudos, telaJogo, telaFim].forEach((tela) => {
    tela.classList.remove("ativa");
  });
  telaEscolhida.classList.add("ativa");

  // Mostra o botão "Matérias" se não estiver na tela inicial
  if (telaEscolhida === telaMaterias) {
    btnVoltar.classList.add("escondido");
  } else {
    btnVoltar.classList.remove("escondido");
  }

  avisarAlturaPortal();
}

// Remove acentos para facilitar a busca digitada pelo aluno
function normalizarTexto(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

// Abre a lista de conteúdos da matéria escolhida
function abrirMateria(chaveMateria) {
  materiaAtual = BANCO_MATERIAS[chaveMateria];
  tituloMateriaSelecionada.textContent = "Matéria: " + materiaAtual.nome;
  campoBusca.value = "";
  renderizarTemas("");
  mostrarTela(telaConteudos);
}

// Filtra e mostra os tópicos de revisão da matéria
function renderizarTemas(filtroDigitado) {
  listaTemas.innerHTML = "";
  const termo = normalizarTexto(filtroDigitado.trim());

  const temasFiltrados = materiaAtual.temas.filter((tema) => {
    if (!termo) return true;
    const textoCompleto = normalizarTexto(
      tema.titulo + " " + tema.palavrasChave + " " + tema.descricao
    );
    return textoCompleto.includes(termo);
  });

  if (temasFiltrados.length === 0) {
    const aviso = document.createElement("p");
    aviso.textContent =
      "Nenhum tópico encontrado com essa palavra. Limpe a busca para ver todos os conteúdos disponíveis desta matéria.";
    listaTemas.appendChild(aviso);
    avisarAlturaPortal();
    return;
  }

  temasFiltrados.forEach((tema) => {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "btn-tema-item";
    botao.innerHTML = `
      <strong>${tema.titulo}</strong>
      <span>${tema.descricao} (${tema.perguntas.length} questões)</span>
    `;
    botao.addEventListener("click", () => iniciarRevisao(tema));
    listaTemas.appendChild(botao);
  });

  avisarAlturaPortal();
}

// Inicia a rodada de 15 perguntas do conteúdo selecionado
function iniciarRevisao(tema) {
  temaAtual = tema;
  indicePergunta = 0;
  acertosPrimeira = 0;
  tentativasTotais = 0;
  tempoInicio = Date.now();

  badgeTema.textContent = materiaAtual.nome + " • " + tema.titulo;
  mostrarTela(telaJogo);
  carregarPergunta();
}

// Move o braço do personagem SVG para apontar na direção da alternativa clicada
function apontarParaOpcao(indiceOpcao) {
  // Ângulos em graus para apontar para cima, meio-cima, meio-baixo ou baixo
  const angulos = [-28, -10, 12, 30];
  const angulo = angulos[indiceOpcao] !== undefined ? angulos[indiceOpcao] : 0;
  bracoApontador.style.transform = `rotate(${angulo}deg)`;
}

// Carrega a pergunta atual na folha do caderno
function carregarPergunta() {
  aguardandoProxima = false;
  const questao = temaAtual.perguntas[indicePergunta];
  const total = temaAtual.perguntas.length;

  contadorPergunta.textContent = `Questão ${indicePergunta + 1} de ${total}`;
  nivelDificuldade.textContent = `Nível: ${questao.nivel}`;
  barraProgresso.style.width = `${(indicePergunta / total) * 100}%`;

  textoPergunta.textContent = questao.enunciado;
  caixaFeedback.classList.add("escondido");
  caixaFeedback.classList.remove("acerto", "erro");

  // Volta o braço do personagem para a posição inicial
  bracoApontador.style.transform = "rotate(0deg)";

  listaAlternativas.innerHTML = "";
  const letras = ["A", "B", "C", "D"];

  questao.opcoes.forEach((textoOpcao, indice) => {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "btn-alternativa";
    botao.innerHTML = `
      <span class="letra-opcao">${letras[indice]}</span>
      <span>${textoOpcao}</span>
    `;
    botao.addEventListener("click", () => verificarResposta(indice, botao));
    listaAlternativas.appendChild(botao);
  });

  avisarAlturaPortal();
}

// Verifica se o jogador acertou ou errou
function verificarResposta(indiceEscolhido, botaoClicado) {
  if (aguardandoProxima) return;
  aguardandoProxima = true;
  tentativasTotais++;

  // Personagem mexe o braço e aponta para a opção escolhida!
  apontarParaOpcao(indiceEscolhido);

  const questao = temaAtual.perguntas[indicePergunta];
  const botoes = listaAlternativas.querySelectorAll("button");
  botoes.forEach((b) => (b.disabled = true));

  const acertou = indiceEscolhido === questao.correta;

  if (acertou) {
    botaoClicado.classList.add("correta");
    caixaFeedback.classList.add("acerto");
    tituloFeedback.textContent = "Muito bem! Resposta certa:";
    textoExplicacao.textContent = questao.explicacao;
    btnProxima.textContent =
      indicePergunta + 1 < temaAtual.perguntas.length
        ? "Próxima questão"
        : "Concluir revisão";
    acertosPrimeira++;
  } else {
    botaoClicado.classList.add("incorreta");
    caixaFeedback.classList.add("erro");
    tituloFeedback.textContent = "Ainda não! Veja a explicação e tente de novo:";
    textoExplicacao.textContent = questao.explicacao;
    btnProxima.textContent = "Tentar novamente esta questão";
  }

  caixaFeedback.dataset.acertou = acertou ? "sim" : "nao";
  caixaFeedback.classList.remove("escondido");
  avisarAlturaPortal();
}

// Botão de ação após ver a explicação
btnProxima.addEventListener("click", () => {
  const acertou = caixaFeedback.dataset.acertou === "sim";

  if (!acertou) {
    // Regra do jogo: se errar, repete a mesma pergunta para aprender
    carregarPergunta();
    return;
  }

  indicePergunta++;
  if (indicePergunta < temaAtual.perguntas.length) {
    carregarPergunta();
  } else {
    finalizarRevisao();
  }
});

// Tela final quando completa as 15 questões
function finalizarRevisao() {
  barraProgresso.style.width = "100%";
  const total = temaAtual.perguntas.length;
  const tempoEmMs = Date.now() - tempoInicio;

  tituloFim.textContent = `Você dominou: ${temaAtual.titulo}!`;
  resumoFim.textContent = `Você completou todas as ${total} perguntas de ${materiaAtual.nome} em ${tentativasTotais} tentativas. Ótima preparação para a prova!`;

  mostrarTela(telaFim);

  // Envia mensagem de conclusão exigida pelo portal
  window.parent.postMessage(
    {
      type: "vrgame:finish",
      score: total,
      maxScore: total,
      timeMs: tempoEmMs,
      detail: { jogo: "exam-review" }
    },
    "*"
  );
}

// Eventos dos cards iniciais de matérias
document.querySelectorAll(".card-materia").forEach((card) => {
  card.addEventListener("click", () => {
    abrirMateria(card.dataset.materia);
  });
});

// Eventos da busca e navegação
campoBusca.addEventListener("input", (evento) => {
  renderizarTemas(evento.target.value);
});

btnLimparBusca.addEventListener("click", () => {
  campoBusca.value = "";
  renderizarTemas("");
  campoBusca.focus();
});

btnVoltar.addEventListener("click", () => {
  mostrarTela(telaMaterias);
});

btnOutroTema.addEventListener("click", () => {
  mostrarTela(telaConteudos);
});

btnRefazer.addEventListener("click", () => {
  iniciarRevisao(temaAtual);
});

// ==========================================================================
// Contrato de comunicação com o portal escolar
// ==========================================================================
window.addEventListener("message", (evento) => {
  const dados = evento.data;
  if (!dados || typeof dados !== "object") return;

  if (dados.type === "vrgame:theme") {
    definirTemaVisual(dados.theme || dados.value);
  }

  if (dados.type === "vrgame:fullscreen") {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
  }
});

window.addEventListener("resize", avisarAlturaPortal);

window.addEventListener("DOMContentLoaded", () => {
  window.parent.postMessage({ type: "vrgame:ready" }, "*");
  avisarAlturaPortal();
});