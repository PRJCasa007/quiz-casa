// FASE 1 - Quebrando o Gelo
// Preencha as respostas certas aqui (ou deixe "?" e confira de cabeça).
const R = {
  q1: "?",   // comida favorita dele
  q2: "?",   // hobby preferido dele
  q3: "?",   // o que nunca fizemos juntos
  q4: "?",   // comida do início
  q5: "?",   // dia do primeiro beijo
  q6: "?",   // cor da roupa
  q7: "?",   // local da primeira vez
  q8: "?",   // parte do corpo
  q9: "?",   // cor da calcinha
  q10: "?",  // situação inusitada
  q11: "?"   // posição que nunca fizemos
};

export const FASES = [
  { n: 1, nome: "Quebrando o Gelo" },
  { n: 2, nome: "Mistério" },
  { n: 3, nome: "Conexão" },
  { n: 4, nome: "Sedução" },
  { n: 5, nome: "A Decisão Final" }
];

const pergunta = (nome, texto, opcoes, certa, obs = "") => ({
  fase: 1, nome, tipo: "pergunta",
  rotulo: "Pergunta " + nome.split(".")[0],
  publico: texto,
  opcoes,
  revelacao: "",
  secreto: {
    instrucao: "Ela responde em voz alta. Depois: REGISTRAR, Acertou (+15) ou 0 se errar, sem punição. Responda 'certo' ou 'quase' e avance.",
    material: "Nenhum",
    preparo: "Resposta certa: " + certa,
    tempo: "1 min",
    obs
  }
});

export const RODADAS = [
  {
    fase: 1, nome: "Abertura",
    publico: "Esta noite é só nossa.",
    revelacao: "",
    secreto: {
      instrucao: "Antes do headset: brinde com dose pequena ou versão sem álcool, igual na aparência. Depois ela coloca o headset. Use TUDO BEM? antes de começar. Lembre a palavra de segurança e o sinal físico.",
      material: "2 doses pequenas (uma sem álcool) e água",
      preparo: "Ambiente livre de objetos perigosos. Ela sentada.",
      tempo: "3 min",
      obs: "Álcool sempre opcional. Sem álcool vale igual."
    }
  },

  pergunta("1. Comida favorita",
    "Qual destas comidas está entre as favoritas dele?",
    ["Churrasco", "Strogonoff", "Dobradinha"], R.q1),

  pergunta("2. Hobby",
    "Qual é a atividade preferida dele?",
    ["Tocar violão", "Assistir filmes", "Fazer esportes"], R.q2),

  pergunta("3. O que nunca fizemos",
    "Qual destas coisas nós nunca fizemos juntos?",
    ["Academia", "Cinema", "Corrida ou trilha"], R.q3),

  pergunta("4. Comida do início",
    "No início do relacionamento, qual comida nós comíamos com mais frequência quando saíamos?",
    ["Hambúrguer", "Cachorro-quente", "Pizza"], R.q4),

  pergunta("5. Primeiro beijo: dia",
    "Em que dia da semana nos beijamos pela primeira vez?",
    ["Sábado", "Domingo"], R.q5),

  pergunta("6. Primeiro beijo: roupa",
    "Que cor de roupa você estava usando nesse dia?",
    ["Azul", "Bege", "Amarela"], R.q6),

  {
    fase: 1, nome: "BEBIDA MISTERIOSA", tipo: "pergunta",
    rotulo: "Bebida Misteriosa · +25 pontos",
    publico: "Você aceita provar agora?",
    opcoes: ["Aceitar", "Passar"],
    revelacao: "Que sabor é esse?",
    secreto: {
      instrucao: "1) ESCURECER TELA e mensagem misteriosa. 2) MOSTRAR (os +25 aparecem para ela, exceção prevista). 3) Se aceitar: TIRAR O HEADSET, olhos fechados, ela prova, pergunte 'que sabor é esse?' (sem certo ou errado), água, recolocar o headset. 4) REGISTRAR: 'Aceitou a Bebida Misteriosa (+25)'. Se passar: 'Pulou' (0), sem insistir.",
      material: "2 bebidas parecidas (uma sem álcool, a outra bem leve), copo opaco ou canudo, água",
      preparo: "Você sabe qual é qual. Quem não quiser álcool fica com a versão sem, e vale igual.",
      tempo: "4 min",
      obs: "Ao recolocar o headset, deixe 10 segundos de tela escura para virar o clima."
    }
  },

  pergunta("7. A primeira vez: local",
    "Em qual destes locais nós transamos pela primeira vez?",
    ["Motel", "Quarto dele", "Seu quarto"], R.q7,
    "Fale mais baixo e devagar daqui em diante."),

  pergunta("8. Parte do corpo",
    "Qual parte do seu corpo ele mais gosta?",
    ["Bunda", "Boca", "Cabelo"], R.q8),

  pergunta("9. A primeira vez: calcinha",
    "Qual era a cor da sua calcinha no dia em que transamos pela primeira vez?",
    ["Vermelha", "Azul", "Branca"], R.q9),

  pergunta("10. Situação inusitada",
    "Qual destas situações inusitadas já aconteceu em uma noite nossa?",
    ["Quebramos um móvel durante as preliminares", "Dormimos no meio do sexo", "Tivemos que nos esconder para não sermos vistos"], R.q10,
    "Boa para rirem juntos. Conte a sua lembrança em uma frase."),

  pergunta("11. Posição que nunca fizemos",
    "Qual destas posições nós nunca fizemos juntos?",
    ["Carrinho de mão", "Cavalgada invertida", "69"], R.q11,
    "Pergunta de risada. Fale baixo e sorria, sem pressa."),

  {
    fase: 1, nome: "12. O que toparia testar",
    tipo: "pergunta",
    rotulo: "Pergunta 12",
    publico: "Qual destes cenários nunca exploramos e você toparia testar comigo?",
    opcoes: [
      "Venda nos olhos para aumentar a sensação do toque",
      "Gelo ou óleo de massagem quente pelo corpo todo",
      "Tudo na frente do espelho com a luz acesa"
    ],
    revelacao: "",
    secreto: {
      instrucao: "Diga em voz alta ANTES de mostrar: 'Se nenhuma, pode dizer nenhuma por enquanto, ou passar.' Depois: REGISTRAR, Respondeu (+10) para qualquer resposta, inclusive 'nenhuma'. Nunca 'Acertou'. Sem comentário de aprovação ou desaprovação.",
      material: "Nenhum",
      preparo: "Anote a resposta (A, B, C ou nenhuma). Ela orienta a Fase 4. Nada é combinado aqui, só um termômetro.",
      tempo: "2 min",
      obs: "Se ela escolher uma, agradeça e diga que vão conversar depois, com calma. Não transforme em compromisso nesta noite."
    }
  },

  {
    fase: 1, nome: "Encerramento da Fase 1",
    publico: "Primeira fase concluída.\n\nA noite está só começando.",
    revelacao: "",
    secreto: {
      instrucao: "TIRAR O HEADSET. Pausa com brinde opcional (dose pequena ou sem álcool, com água). Pergunte como ela está. Só recoloque o headset se ela quiser, depois TUDO BEM? e AVANÇAR.",
      material: "Bebida opcional e água",
      preparo: "Se ela já estiver mais alta do que o planejado, só água.",
      tempo: "3 min",
      obs: "No máximo duas doses pequenas na fase."
    }
  }
];

export const CARTAS = {
  dourada: [
    { titulo: "Elogio", texto: "Diga o que mais admira em mim" },
    { titulo: "Lembrança", texto: "Conte a lembrança mais feliz que temos" }
  ],
  vermelha: [
    { titulo: "Desafio (exemplo)", texto: "Sussurre algo que você gostaria de fazer comigo" }
  ],
  preta: [
    { titulo: "Surpresa (exemplo)", texto: "Tenho um presente para você" }
  ]
};
