// Conteúdo de EXEMPLO. Será substituído na Etapa 5.

export const FASES = [
  { n: 1, nome: "Curiosidade" },
  { n: 2, nome: "Mistério" },
  { n: 3, nome: "Conexão" },
  { n: 4, nome: "Sedução" },
  { n: 5, nome: "A Decisão Final" }
];

// publico  = o que ELA vê (só quando você tocar em "Mostrar")
// revelacao = texto opcional do botão "Revelar surpresa"
// secreto  = só aparece no SEU celular
export const RODADAS = [
  {
    fase: 1, nome: "Boas-vindas",
    publico: "Esta noite é só nossa",
    revelacao: "",
    secreto: {
      instrucao: "Fale com voz calma. Lembre a palavra de segurança e o sinal físico combinados.",
      material: "Nenhum",
      preparo: "Ambiente livre de objetos perigosos. Ela sentada.",
      tempo: "2 min",
      obs: "Pergunte se está confortável antes de começar."
    }
  },
  {
    fase: 1, nome: "Pergunta 1 (exemplo)",
    publico: "Qual foi o nosso melhor dia juntos?",
    revelacao: "",
    secreto: {
      instrucao: "Deixe ela responder à vontade. Depois responda também.",
      material: "Nenhum", preparo: "Nenhum", tempo: "3 min", obs: ""
    }
  },
  {
    fase: 1, nome: "Escolha (exemplo)",
    publico: "Jantar à luz de velas ou dia na praia?",
    revelacao: "Boa escolha. Guardei algo para isso.",
    secreto: {
      instrucao: "Depois da resposta, toque em Revelar surpresa.",
      material: "Nenhum", preparo: "Nenhum", tempo: "2 min", obs: ""
    }
  },
  {
    fase: 2, nome: "Caixa misteriosa (exemplo)",
    publico: "Na sua mão há uma caixa. O que será?",
    revelacao: "Pode abrir.",
    secreto: {
      instrucao: "Coloque a caixa na mão dela e avise antes de tocá-la. Retire o headset antes da revelação.",
      material: "Caixa com um objeto inofensivo",
      preparo: "Embrulhar e deixar ao alcance",
      tempo: "4 min", obs: "Headset fora antes de abrir."
    }
  },
  {
    fase: 3, nome: "Música (exemplo)",
    publico: "Escolha uma música para este momento",
    revelacao: "",
    secreto: {
      instrucao: "Ela diz o nome da música e você toca na caixa externa.",
      material: "Caixa de som", preparo: "Playlist pronta", tempo: "4 min", obs: ""
    }
  }
];

export const CARTAS = {
  dourada: [
    { titulo: "Elogio", texto: "Diga o que mais admira em mim" },
    { titulo: "Lembrança", texto: "Conte a lembrança mais feliz que temos" }
  ],
  vermelha: [
    { titulo: "Desafio (exemplo)", texto: "Sussurre algo que você gostaria de fazer comigo" },
    { titulo: "Escolha (exemplo)", texto: "Escolha: um beijo lento ou um abraço demorado?" }
  ],
  preta: [
    { titulo: "Surpresa (exemplo)", texto: "Tenho um presente para você" }
  ]
};
