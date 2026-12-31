// ENTRE NÓS — conteúdo do jogo
// Entrega 1: introdução, regras, abertura de fase, desafios com narrativa e Fase 1.
// Respostas certas: preencha aqui ou deixe "?" e confira de cabeça (o repositório é público).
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

// Abertura de cada fase (as fases 2 a 5 já têm o texto pronto; entram nas rodadas quando montarmos o conteúdo delas)
export const FASES = [
  {
    n: 1, nome: "Quebrando o Gelo", rotulo: "Fase 1",
    narrativa: "Antes de elevarmos a temperatura, preciso descobrir o quanto você realmente me conhece. Preferências, curiosidades, memórias que só nós dois guardamos. Afinal, algumas descobertas podem ser surpreendentes..."
  },
  {
    n: 2, nome: "A Escalada do Desejo", rotulo: "Fase 2",
    narrativa: "Você sabe muito mais sobre mim do que eu imaginava. Porém, nesta noite, eu não quero ser o centro das atenções. Vamos explorar o que realmente desperta seus sentidos. Agora não existem mais respostas certas, apenas responda com sinceridade... o jogo está prestando atenção em cada detalhe."
  },
  {
    n: 3, nome: "Conexão", rotulo: "Fase 3",
    narrativa: "Chega de adivinhar de longe. Esta fase é feita de proximidade: mãos, respiração, ritmo. Quem conduz quem? Descubra devagar."
  },
  {
    n: 4, nome: "Sedução", rotulo: "Fase 4",
    narrativa: "A paciência vai ser testada. Aqui, cada olhar demora um segundo a mais, e cada pausa diz mais do que a pergunta. A noite sabe aonde quer chegar."
  },
  {
    n: 5, nome: "A Decisão Final", rotulo: "Fase 5",
    narrativa: "Tudo o que veio antes foi caminho. Agora a escolha é sua, e só sua. Sem pressão, sem pressa, com a coragem que você já mostrou."
  }
];

// ---------- Construtores ----------
const cena = (o) => ({
  fase: o.fase, nome: o.nome, tipo: "cena", auto: o.auto !== false, rota: o.rota || null,
  prova: o.prova || false, resultadoProvas: o.resultadoProvas || false,
  rotulo: o.rotulo || null, titulo: o.titulo || null, narrativa: o.narrativa || null, cta: o.cta || null,
  modo: o.modo || null, img: o.img || null,
  publico: "", revelacao: "",
  secreto: {
    objetivo: o.objetivo || "",
    ela: o.ela || "",
    fala: o.fala || "",
    instrucao: o.instrucao || "Aparece sozinha na tela dela. Dê um tempo para ela ler (ou leia em voz baixa) e toque em AVANÇAR.",
    material: o.material || "Nenhum",
    preparo: o.preparo || "Nenhum",
    tempo: o.tempo || "1 min",
    obs: o.obs || ""
  }
});

const introFase = (n) => {
  const f = FASES.find((x) => x.n === n);
  return cena({
    fase: n, nome: "Abertura da Fase " + n,
    rotulo: f.rotulo, titulo: f.nome, narrativa: f.narrativa, img: "fase" + n,
    tempo: "1 min"
  });
};

const pergunta = (num, titulo, narrativa, texto, opcoes, certa, obs = "") => ({
  fase: 1, nome: num + ". " + titulo, tipo: "pergunta",
  rotulo: "Pergunta " + num + " de 12",
  titulo, narrativa, publico: texto, opcoes, revelacao: "",
  secreto: {
    instrucao: "Toque em MOSTRAR. Ela responde em voz alta: marque 'Ela escolheu' para destacar na tela dela e depois 'Revelar a certa'. REGISTRAR: Acertou (+15), ou 0 se errar, sem punição.",
    material: "Nenhum",
    preparo: "Resposta certa: " + certa,
    tempo: "1 min",
    obs
  }
});

// Etapa de cartas no fim de cada fase (o fluxo é controlado pelo painel)
// Perguntas de perfil (Fase 2): A soma ponto oculto para a Rainha, B para a Submissa. A 9 não pontua.
const IMG_PERFIL = { 1: "velas", 2: "espelho", 3: "luz", 4: "quarto", 5: "olhar", 6: "seda", 7: "seda", 8: "escuro", 9: "luz" };
const perfilPergunta = (num, titulo, narrativa, texto, opcoes, pontua = true, icones = null) => ({
  fase: 2, nome: num + ". " + titulo, tipo: "pergunta", perfil: true, pontua, numPerfil: num, img: IMG_PERFIL[num],
  rotulo: "Pergunta " + num + " de 9",
  titulo, narrativa, publico: texto, opcoes, icones, revelacao: "",
  secreto: {
    instrucao: "Toque em MOSTRAR. Ela responde em voz alta: toque em 'Ela escolheu A' ou 'B' no painel Perfil. A pontuação é oculta, não aparece para ela." + (pontua ? "" : " Esta pergunta é só narrativa: não pontua."),
    material: "Nenhum",
    preparo: pontua ? "A = Rainha · B = Submissa" : "Fechamento narrativo: não pontua. A escolha fica registrada para as próximas fases.",
    tempo: "1 min",
    obs: "Não há resposta certa. Sem pontos para ela."
  }
});

const cartasRodada = (n) => ({
  fase: n, nome: "Escolha das cartas", tipo: "cartas",
  publico: "", revelacao: "",
  secreto: {
    instrucao: "Ela escolhe uma carta em voz alta e você toca na que ela disser. O painel 'Cartas' conduz o resto: sorteio, aceitar/pular/desistir, conclusão e, na Preta, a escolha da vantagem. Só toque em AVANÇAR quando a etapa estiver concluída.",
    material: "Nenhum",
    preparo: "Para a carta Vermelha, avise antes de qualquer aproximação ou toque.",
    tempo: "5 min",
    obs: "Cada etapa dá direito a UMA desistência."
  }
});

export const RODADAS = [
  // ---------- Abertura (só avança quando o mestre tocar em AVANÇAR) ----------
  cena({
    fase: 1, nome: "Abertura",
    titulo: "ENTRE NÓS", narrativa: "Uma experiência feita para dois.",
    modo: "abertura", img: "abertura",
    instrucao: "Tela de abertura. Ela fica olhando o título enquanto vocês se preparam. Quando quiser começar, toque em AVANÇAR.",
    tempo: "1 min"
  }),

  // ---------- Introdução do jogo ----------
  cena({
    fase: 1, nome: "Boas-vindas",
    rotulo: "Entre nós", titulo: "Bem-vinda",
    narrativa: "Há noites que simplesmente acontecem. Outras são desenhadas, detalhe por detalhe. Esta foi desenhada para você, e você ainda não sabe quase nada sobre ela.",
    instrucao: "Esta tela aparece assim que você toca em INICIAR, então ela já deve estar com o headset. Antes: brinde com dose pequena (ou a versão sem álcool, igual na aparência), ela sentada, ambiente livre de objetos perigosos. Lembre a palavra de segurança e o sinal físico, e use TUDO BEM? antes de começar.",
    material: "2 doses pequenas (uma sem álcool) e água",
    preparo: "Checklist de segurança marcado. Palavra de segurança e sinal combinados.",
    tempo: "3 min",
    obs: "Álcool sempre opcional. Sem álcool vale igual."
  }),
  cena({
    fase: 1, nome: "Regra 1: a voz",
    rotulo: "As regras · 1 de 4", titulo: "Sua voz é o controle",
    narrativa: "Você não precisa tocar em nada. Escolha em voz alta, e eu cuido do resto. Cada palavra sua move o jogo.",
    instrucao: "Se quiser, repita a regra em voz alta e devagar."
  }),
  cena({
    fase: 1, nome: "Regra 2: os pontos",
    rotulo: "As regras · 2 de 4", titulo: "Os pontos são segredo",
    narrativa: "Cada resposta rende pontos. Quantos você tem? Isso fica comigo, até o dia em que você mereça saber."
  }),
  cena({
    fase: 1, nome: "Regra 3: as cartas",
    rotulo: "As regras · 3 de 4", titulo: "As cartas decidem",
    narrativa: "Ao fim de cada fase, três cartas esperam por você: a Dourada, a Vermelha e a Preta. Cada uma pede algo diferente. Só uma delas esconde um poder."
  }),
  cena({
    fase: 1, nome: "Regra 4: a liberdade",
    rotulo: "As regras · 4 de 4", titulo: "Você sempre pode parar",
    narrativa: "Passar, pausar ou parar: tudo é permitido, sem explicação e sem castigo. A palavra combinada interrompe tudo na hora.",
    instrucao: "Diga a palavra de segurança em voz alta agora, para ela lembrar, e confirme o sinal físico."
  }),
  cena({
    fase: 1, nome: "O convite",
    rotulo: "Quando quiser", titulo: "Pronta?",
    narrativa: "Respire fundo. Depois da primeira pergunta, a noite já não será a mesma.",
    cta: "Diga: estou pronta",
    instrucao: "Espere ela dizer que está pronta. Só então toque em AVANÇAR."
  }),

  // ---------- Fase 1 ----------
  introFase(1),

  pergunta(1, "O Cardápio Secreto",
    "Dizem que o caminho para o coração passa pelo estômago. Vamos ver se você conhece o mapa.",
    "Qual destas comidas está entre as favoritas dele?",
    ["Churrasco", "Strogonoff", "Dobradinha"], R.q1),

  pergunta(2, "O Passatempo",
    "Todo mundo tem um lugar onde se desliga do mundo. Você sabe qual é o dele?",
    "Qual é a atividade preferida dele?",
    ["Tocar violão", "Assistir filmes", "Jogar bola"], R.q2),

  pergunta(3, "Lacunas da Nossa História",
    "Sete anos dão para muita coisa, mas não para tudo. Uma destas ainda ficou de fora.",
    "Qual destas coisas nós nunca fizemos juntos?",
    ["Academia", "Cinema", "Corrida ou trilha"], R.q3),

  pergunta(4, "Primeiros Encontros",
    "No começo, o programa era o de menos. O que importava era a companhia, e o que vinha no prato.",
    "No início do relacionamento, qual comida nós comíamos com mais frequência quando saíamos?",
    ["Hambúrguer", "Cachorro-quente", "Pizza"], R.q4),

  pergunta(5, "O Primeiro Beijo",
    "Algumas datas não aparecem no calendário, mas ficam gravadas na pele.",
    "Em que dia da semana nos beijamos pela primeira vez?",
    ["Sábado", "Domingo"], R.q5),

  pergunta(6, "O Figurino",
    "Cada detalhe daquele dia ficou guardado. Inclusive o que você vestia.",
    "Que cor de roupa você estava usando nesse dia?",
    ["Azul", "Bege", "Amarela"], R.q6),

  // ---------- Bebida Misteriosa ----------
  {
    fase: 1, nome: "BEBIDA MISTERIOSA", tipo: "pergunta", letras: false,
    rotulo: "Desafio especial", titulo: "A Bebida Misteriosa", pts: "+25 PONTOS",
    narrativa: "Sobre a mesa, um copo sem rótulo. Ninguém diz o que há dentro, só que a noite muda depois do primeiro gole. Talvez seja doce. Talvez queime. Talvez não seja nada do que você imagina.",
    publico: "Você aceita a Bebida Misteriosa?",
    opcoes: ["ACEITAR", "RECUSAR"],
    img: "taca", lado: true,
    revelacao: "Que sabor é esse?",
    secreto: {
      instrucao: "1) Toque em ESCURECER TELA e mande a mensagem misteriosa. 2) MOSTRAR (os +25 aparecem para ela: é a única exceção à regra dos pontos escondidos). 3) Marque 'Ela escolheu'. Se aceitar: TIRAR O HEADSET, olhos fechados, ela prova, pergunte 'que sabor é esse?' (sem certo ou errado), água, recolocar o headset. 4) REGISTRAR: 'Aceitou a Bebida Misteriosa'. Se recusar: 'Pulou' (0), sem insistir.",
      material: "2 bebidas parecidas (uma sem álcool, a outra bem leve), copo opaco ou canudo, água",
      preparo: "Você sabe qual é qual. Quem não quiser álcool fica com a versão sem, e vale igual.",
      tempo: "4 min",
      obs: "Ao recolocar o headset, deixe 10 segundos de tela escura para virar o clima."
    }
  },

  cena({
    fase: 1, nome: "Interlúdio",
    rotulo: "Interlúdio", titulo: "A temperatura sobe",
    narrativa: "Até aqui, as lembranças se contavam em voz alta. As próximas se contam mais baixo... e mais perto.",
    instrucao: "Daqui em diante, fale mais baixo e mais devagar.",
    tempo: "1 min"
  }),

  pergunta(7, "A Primeira Vez",
    "Existe uma noite que só vocês dois conhecem por inteiro. Até o cenário faz parte da memória.",
    "Em qual destes locais nós transamos pela primeira vez?",
    ["Motel", "Quarto dele", "Seu quarto"], R.q7,
    "Fale mais baixo e devagar."),

  pergunta(8, "O Mapa do Desejo",
    "Todo corpo tem um mapa. O dele tem um ponto que ele nunca consegue disfarçar.",
    "Qual parte do seu corpo ele mais gosta?",
    ["Bunda", "Boca", "Cabelo"], R.q8),

  pergunta(9, "Por Baixo das Roupas",
    "Nem tudo o que importava aparecia. Naquela noite, havia um segredo por baixo do que você vestia.",
    "Qual era a cor da sua calcinha no dia em que transamos pela primeira vez?",
    ["Vermelha", "Azul", "Branca"], R.q9),

  pergunta(10, "Noites Inesperadas",
    "Nem toda noite segue o roteiro. Algumas viram história para contar, e rir, depois.",
    "Qual destas situações inusitadas já aconteceu em uma noite nossa?",
    ["Quebramos um móvel durante as preliminares", "Dormimos no meio do sexo", "Tivemos que nos esconder para não sermos vistos"], R.q10,
    "Boa para rirem juntos. Conte a sua lembrança em uma frase."),

  pergunta(11, "O Que Ainda Falta",
    "O mapa é grande, e nem todo território foi visitado.",
    "Qual destas posições nós nunca fizemos juntos?",
    ["Carrinho de mão", "Cavalgada invertida", "69"], R.q11,
    "Pergunta de risada. Fale baixo e sorria, sem pressa."),

  {
    fase: 1, nome: "12. A Porta Entreaberta", tipo: "pergunta",
    rotulo: "Pergunta 12 de 12", titulo: "A Porta Entreaberta",
    narrativa: "Existem coisas que ficam em silêncio por falta de convite. Esta pergunta é o convite.",
    publico: "Qual destes cenários nunca exploramos e você toparia testar comigo?",
    opcoes: [
      "Venda nos olhos para aumentar a sensação do toque",
      "Gelo ou óleo de massagem quente pelo corpo todo",
      "Tudo na frente do espelho com a luz acesa"
    ],
    revelacao: "",
    secreto: {
      instrucao: "Diga em voz alta ANTES de mostrar: 'Se nenhuma, pode dizer nenhuma por enquanto, ou passar.' Depois: marque 'Ela escolheu' e REGISTRAR, Respondeu (+10) para qualquer resposta, inclusive 'nenhuma'. Nunca 'Acertou'. Sem comentário de aprovação ou desaprovação.",
      material: "Nenhum",
      preparo: "Anote a resposta (A, B, C ou nenhuma). Ela orienta a Fase 4. Nada é combinado aqui, só um termômetro.",
      tempo: "2 min",
      obs: "Se ela escolher uma, agradeça e diga que vão conversar depois, com calma. Não transforme em compromisso nesta noite."
    }
  },

  cena({
    fase: 1, nome: "Encerramento da Fase 1",
    rotulo: "Fase 1 concluída", titulo: "Gelo quebrado",
    narrativa: "Você me conhece mais do que admite, e ainda guarda mais do que mostrou. Respire. Daqui em diante, o jogo deixa de perguntar e começa a provocar.",
    instrucao: "Deixe ela ler e toque em AVANÇAR: vêm as cartas (com o headset ainda no rosto).",
    tempo: "1 min"
  }),

  cena({
    fase: 1, nome: "As Cartas: apresentação",
    rotulo: "Um novo momento", titulo: "As Cartas",
    narrativa: "Você chegou até aqui. Agora o jogo muda de ritmo. Ao final de cada fase, três cartas vão aparecer diante de você, e você tem o direito de escolher UMA. Cada uma guarda um tipo de desafio e uma recompensa diferentes. Vou te explicar cada uma, com calma, antes de você decidir. Nada aqui é obrigatório: você pode pular, pode desistir, pode parar quando quiser.",
    instrucao: "Deixe ela ler (ou leia em voz baixa) e toque em AVANÇAR: vêm as explicações de cada carta, uma por vez.",
    tempo: "1 min"
  }),

  cena({
    fase: 1, nome: "As Cartas: Dourada",
    rotulo: "Primeira carta", titulo: "A Dourada: Conexão",
    narrativa: "A carta da proximidade que não precisa de toque. Seus desafios são feitos de conversa, elogios, lembranças, sentimentos e demonstrações de carinho. Nenhum contato físico é exigido. Se o desafio sorteado não te agradar, você pode pular e outro será sorteado. Recompensa: +15 pontos.",
    instrucao: "Leia em voz baixa se ela precisar. Toque em AVANÇAR.",
    tempo: "30 s"
  }),

  cena({
    fase: 1, nome: "As Cartas: Vermelha",
    rotulo: "Segunda carta", titulo: "A Vermelha: Provocação",
    narrativa: "Aqui o clima esquenta. Os desafios podem envolver falas sugestivas, interpretações, provocações e interações físicas, sempre consensuais: nada acontece sem o seu aceite. Você pode pular apenas uma vez; depois disso, o desafio sorteado vale, ou você usa o seu direito de desistir. Recompensa: +30 pontos, o dobro da Dourada.",
    instrucao: "Avise antes de qualquer aproximação ou toque. Toque em AVANÇAR.",
    tempo: "30 s"
  }),

  cena({
    fase: 1, nome: "As Cartas: Preta",
    rotulo: "Terceira carta", titulo: "A Preta: Lado Proibido",
    narrativa: "A mais misteriosa. Ela te leva por revelações, dilemas e descobertas sobre os desejos e os pensamentos do casal. Diferentemente da Dourada e da Vermelha, ela não concede pontos. A recompensa é outra: você segue para a próxima fase com uma vantagem estratégica, uma só, escolhida por você. Ela vale apenas na fase seguinte e não se acumula.",
    instrucao: "Toque em AVANÇAR.",
    tempo: "45 s"
  }),

  cena({
    fase: 1, nome: "As Cartas: seu direito",
    rotulo: "Antes de escolher", titulo: "A escolha é sua",
    narrativa: "Você escolhe uma carta, e só você decide qual. Se depois de escolher mudar de ideia, pode desistir uma vez, e a carta sai do jogo; então escolha entre as outras duas. Desistir da Preta significa abrir mão da vantagem. Pausar, a palavra de segurança e o seu direito de dizer não valem o tempo todo, sem nenhuma consequência. Quando estiver pronta, diga qual carta você escolhe.",
    instrucao: "Toque em AVANÇAR: aparecem as três cartas e ela diz em voz alta qual escolhe.",
    tempo: "30 s"
  }),

  cartasRodada(1),

  cena({
    fase: 1, nome: "Intervalo da Fase 1",
    rotulo: "Intervalo", titulo: "Respire",
    narrativa: "Pode tirar o headset. Um brinde, um gole, um olhar. Nos vemos na próxima fase.",
    instrucao: "TIRAR O HEADSET. Pausa com brinde opcional (dose pequena ou sem álcool, com água). Pergunte como ela está. Quando ela estiver vestida e pronta, ela recoloca o headset. Faça TUDO BEM? e toque em AVANÇAR para a Fase 3.",
    material: "Bebida opcional e água",
    preparo: "Se ela já estiver mais alta do que o planejado, só água.",
    tempo: "3 min",
    obs: "No máximo duas doses pequenas na fase."
  }),

  // ---------- Fase 2: A Escalada do Desejo ----------
  introFase(2),

  perfilPergunta(1, "O Cenário do Desejo",
    "Toda noite inesquecível começa com um lugar. Feche os olhos, o que eles já estão vendo?",
    "Se você pudesse escolher o cenário para um encontro inesquecível, qual seria a sua escolha?",
    [
      "Um restaurante sofisticado, com jantar à luz de velas, um bom vinho e um ambiente elegante.",
      "Uma praia, com os pés na areia, uma bebida gelada e um clima descontraído que convida a esquecer o resto do mundo."
    ]),

  perfilPergunta(2, "A Roupa Certa",
    "Há roupas que vestem o corpo, e outras que vestem a intenção.",
    "Você recebeu um convite para uma noite especial e deseja vestir uma roupa para se sentir irresistível. Qual estilo você escolhe?",
    [
      "Um visual elegante e sofisticado, com acessórios marcantes e detalhes que façam você se sentir confiante e poderosa.",
      "Um visual ousado e provocante, com peças mais curtas e detalhes que valorizem seu corpo e realcem sua sensualidade."
    ]),

  perfilPergunta(3, "Fora da Rotina",
    "A rotina é confortável, mas nunca foi o lugar onde o desejo mora.",
    "Vocês decidem fazer algo diferente juntos, experimentar coisas novas ou sair completamente da rotina. Você prefere:",
    [
      "Saber antecipadamente o que está sendo planejado e participar das escolhas, para que tudo aconteça do jeito que você gosta.",
      "Estar aberta à experiência, deixar as coisas acontecerem e ser surpreendida sem saber o que está por vir."
    ]),

  perfilPergunta(4, "A Porta do Quarto",
    "Agora a conversa ficou mais perto de casa. Mais perto da cama.",
    "Imagine abrir a porta do quarto para uma noite especial a dois. Qual cenário te atrai mais à primeira vista?",
    [
      "Um clima romântico e acolhedor: iluminação suave e aconchegante, pétalas espalhadas pela cama e uma garrafa de champanhe gelado esperando por vocês.",
      "Uma atmosfera intensa e provocante: luz vermelha marcante, alguns acessórios sensuais sobre a cama e um clima cheio de mistério e desejo, indicando que naquela noite não haverá limites."
    ]),

  perfilPergunta(5, "O Olhar Dele",
    "Existe um instante em que ele te vê. E a primeira reação diz tudo.",
    "Você preparou um traje sexy para provocar seu parceiro. Ao te ver, qual reação e estilo de fala dele te dá mais tesão ouvir na hora?",
    [
      "Elogios e frases de admiração, exaltando o quanto você está linda, irresistível e gostosa, te olhando de cima a baixo, com tom de fascínio e desejo, hipnotizado por cada detalhe do seu corpo.",
      "Linguagem safada e sem filtros, falando sacanagem no seu ouvido com palavras provocantes e cheias de desejo pelo seu corpo, dizendo sem pudor o que ele deseja fazer com você."
    ]),

  perfilPergunta(6, "O Primeiro Movimento",
    "Alguém precisa dar o primeiro passo. A pergunta é: quem você quer que seja?",
    "Se você pudesse escolher o momento perfeito para entrar no clima da noite, seria:",
    [
      "Ficar totalmente relaxada enquanto o parceiro se dedica a cuidar de você com massagens, carinhos e atenção exclusiva.",
      "Dedicar-se a encantar e provocar o parceiro, usando todo o seu charme e atenção para deixá-lo completamente envolvido."
    ]),

  perfilPergunta(7, "Quando o Beijo Esquenta",
    "O clima já mudou. A respiração também. E o corpo começa a pedir.",
    "Quando os beijos ficam mais intensos e o clima começa a esquentar, você prefere:",
    [
      "Toques suaves, com as pontas dos dedos deslizando pelo seu corpo, beijos lentos alternados com selinhos, olhares fixos e sussurros quentes ao pé do ouvido.",
      "Mãos que apertam seu corpo com firmeza, puxam sua cintura para colar você ao corpo dele e pressioná-la contra a parede, acompanhadas de beijos intensos e mordidas leves."
    ]),

  perfilPergunta(8, "Entre os Sentidos",
    "Agora, sem rodeios. O prazer tem seus próprios caminhos.",
    "Durante o sexo, quando o prazer vai aumentando, você prefere:",
    [
      "Ver tudo acontecendo, olhar nos olhos e acompanhar cada ângulo, expressão e movimento dos dois juntos.",
      "Fechar os olhos e concentrar sua atenção nos sons, toques e sensações do corpo."
    ]),

  perfilPergunta(9, "As Duas Portas",
    "O jogo está quase te entregando algo. Antes, uma última escolha.",
    "Estamos chegando ao final da Fase 2. O clima até aqui está subindo e, bem à sua frente, se abrem duas portas que revelam caminhos distintos. Qual você escolhe?",
    [
      "Um caminho seguro, que você já conhece bem, podendo avançar sem pressa e aproveitar cada detalhe com total entrega.",
      "Um caminho novo e desconhecido, deixando a curiosidade te guiar e abrindo espaço para experiências diferentes do que já vivemos."
    ], false, ["porta", "portaAberta"]),

  {
    fase: 2, nome: "O Veredito do Desejo", tipo: "veredito",
    publico: "", revelacao: "",
    secreto: {
      instrucao: "O painel 'Veredito' conduz: 1) ela lê a análise; 2) toque em MOSTRAR A ESCOLHA; 3) ela diz em voz alta qual papel quer e você toca no botão correspondente. O resultado é só um espelho: a escolha dela é livre. Depois toque em AVANÇAR para as cartas.",
      material: "O traje do papel escolhido (Rainha ou Submissa), para depois do intervalo.",
      preparo: "Combinem antes os limites do papel de Submissa: é um jogo, a palavra de segurança vale sempre.",
      tempo: "3 min",
      obs: "Pontuação oculta aparece só no seu painel."
    }
  },

  cartasRodada(2),

  cena({
    fase: 2, nome: "Intervalo da Fase 2",
    rotulo: "Intervalo", titulo: "O presente espera",
    narrativa: "Pode tirar o headset. Seu papel foi escolhido, e o seu presente já está esperando. Vista o seu personagem com calma. Volte quando estiver pronta.",
    instrucao: "TIRAR O HEADSET. Entregue o traje do papel escolhido. Brinde opcional, sem álcool vale igual. Quando ela estiver vestida e pronta, ela recoloca o headset. Faça TUDO BEM? e toque em AVANÇAR para a Fase 3.",
    material: "Traje temático do papel escolhido; bebida opcional e água",
    preparo: "Deixe o presente separado antes de começar a fase.",
    tempo: "5 min",
    obs: "No máximo duas doses pequenas na fase."
  }),

  // ======================================================================
  // FASE 3: ROTA DA RAINHA
  // (as cenas com ela de headset aparecem sozinhas; as de "execução" só no seu painel)
  // ======================================================================
  cena({
    fase: 3, rota: "rainha", nome: "Fase 3 · O Reino da Rainha",
    rotulo: "Fase 3", titulo: "O Reino da Rainha", img: "reino",
    narrativa: "Até aqui, o jogo observou. A partir de agora, ele serve. Esta noite existe um trono, e ele é seu.",
    objetivo: "Abrir a Fase 3 na rota da Rainha. Ela entra no personagem.",
    instrucao: "Ela já deve estar vestida com o traje da Rainha e com o headset de volta. Faça TUDO BEM? e confirme de novo a palavra de segurança e o sinal físico. Aparece sozinha: toque em AVANÇAR depois que ela ler.",
    material: "Traje da Rainha (já vestido), água",
    preparo: "Antes de seguir, leia por cima a sequência da rota: Conquista, Desfile, Retrato, Banquete e Massagem. Separe o material de cada uma (está listado em cada dinâmica).",
    tempo: "2 min",
    obs: "Nada nesta fase é obrigação. Qualquer atividade pode ser trocada ou pulada."
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Fase 3 · A Rainha não corre atrás",
    rotulo: "Fase 3", titulo: "O Reino da Rainha", img: "reino",
    narrativa: "Uma Rainha não corre atrás de ninguém. Ela é conquistada. E quem quiser chegar até ela vai precisar provar que merece.",
    tempo: "1 min"
  }),

  // ---------- Dinâmica 1: A Conquista da Rainha ----------
  cena({
    fase: 3, rota: "rainha", nome: "Rainha 1 · A Conquista (apresentação)",
    rotulo: "Dinâmica 1 de 5", titulo: "A Conquista da Rainha", img: "conquista",
    narrativa: "Uma Rainha não se entrega a qualquer um. Quatro provas vão dizer se ele merece chegar até você: força, conhecimento, dedicação e coragem.",
    objetivo: "Abrir a jornada com uma competição leve e divertida. Ele mostra que quer conquistá-la. Duração: 7 a 8 minutos.",
    instrucao: "Aparece sozinha. Depois dela ler, toque em AVANÇAR: vêm mais duas telas (o papel dela e a hora de tirar o headset).",
    material: "Espaço livre no chão (para a prova de força), água, um celular ou relógio para marcar tempo",
    preparo: "Escolha antes a atividade da Prova da Força e a missão da Prova da Dedicação (opções estão nas rodadas). Uma atividade por prova. Não é uma maratona.",
    tempo: "7 a 8 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Rainha 1 · O papel dela",
    rotulo: "Seu papel", titulo: "A juíza das provas", img: "conquista",
    narrativa: "Você assiste, julga e tem a palavra final. O jogo mostra o resultado das provas, mas quem decide se ele foi conquistado é você.",
    tempo: "30 s"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Rainha 1 · Tire o headset",
    rotulo: "Hora das provas", titulo: "Tire o headset", img: "conquista",
    narrativa: "Tire o headset e sente-se onde possa vê-lo bem. A primeira prova vai começar.",
    instrucao: "Peça para ela tirar o headset e se acomodar (sofá, cama ou cadeira, com vista para você). A partir daqui as telas dela ficam paradas. Você conduz tudo pelo seu painel. Toque em AVANÇAR para a primeira prova.",
    tempo: "1 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Prova 1 · Força", auto: false, prova: true,
    objetivo: "Um desafio físico curto e divertido.",
    fala: "«Súdito, a Rainha quer ver do que você é capaz. Prova da Força: quinze flexões. Ela vai contar em voz alta.»",
    instrucao: "Escolha UMA atividade: 15 flexões, 20 agachamentos ou 45 segundos de prancha.\nEla conta em voz alta e pode incentivar, provocar ou exigir mais uma.\nSe ele parar antes, ela decide se vale.\nDepois toque em 'Cumpriu' ou 'Não cumpriu' no painel da Prova.",
    ela: "Sente-se de frente para ele, conte em voz alta e dê o veredito da prova.",
    tempo: "1 a 2 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Prova 2 · Conhecimento", auto: false, prova: true,
    objetivo: "Mostrar o quanto ele conhece a Rainha.",
    fala: "«Prova do Conhecimento. Três perguntas sobre a Rainha. Errar também faz parte do jogo.»",
    instrucao: "Escolha 3 perguntas e leia uma de cada vez para ele. Quem diz se ele acertou é ela.\n• Qual é a comida favorita dela?\n• Qual música ela mais ama?\n• Qual lugar do mundo ela quer conhecer?\n• Qual é o maior medo dela?\n• O que a faz rir mais?\n• Qual presente ela sonha em ganhar?\n• Qual é o perfume ou cheiro que ela mais gosta?\nCumpriu = 2 ou mais acertos.",
    ela: "Ouça a resposta dele e diga em voz alta: certo ou errado. Se errar, pode contar a resposta certa.",
    tempo: "2 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Prova 3 · Dedicação", auto: false, prova: true,
    objetivo: "Uma missão prática que mostre atenção e dedicação.",
    fala: "«Prova da Dedicação. Uma Rainha merece ser cuidada nos detalhes. Missão: massagem nos pés da Rainha, dois minutos, sem reclamar e sem pressa.»",
    instrucao: "Missão principal: massagem nos pés dela por 2 minutos, em silêncio, com capricho (polegares na sola, alongar os dedos, apertar o calcanhar).\nAlternativa: preparar o drink, café ou chá do jeito exato dela em até 3 minutos.\nDepois marque 'Cumpriu' ou 'Não cumpriu'. Ela julga a dedicação.",
    ela: "Fique sentada ou reclinada e relaxe. Diga se está bom ou se ele precisa ajustar a pressão.",
    material: "Óleo ou creme hidratante (ou os itens do drink, se escolher a alternativa)",
    tempo: "2 a 3 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Prova 4 · Criatividade e Coragem", auto: false, prova: true,
    objetivo: "Um desafio inesperado, breve e divertido.",
    fala: "«Última prova. Criatividade e Coragem. Ajoelhado, olhando nos olhos da Rainha, você vai fazer uma declaração improvisada em forma de música. Trinta segundos. Quem rir primeiro perde a pose.»",
    instrucao: "Ele se ajoelha diante dela e canta ou rima uma declaração improvisada por 30 segundos (sertanejo, rap, funk, o que quiser), sem desviar o olhar.\nSe ela gostar, ele cumpriu. Se rirem juntos, o jogo está funcionando.\nMarque 'Cumpriu' ou 'Não cumpriu'.",
    ela: "Olhe nos olhos dele e não ria antes do fim, se conseguir.",
    tempo: "1 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Rainha 1 · Resultado das provas", resultadoProvas: true,
    rotulo: "O veredito da Rainha", titulo: "Provas cumpridas: {n} de 4", img: "conquista",
    narrativa: "O jogo mostra o resultado. Mas ele não decide nada. Ele foi conquistado, ou ainda não? A palavra final é sua.",
    instrucao: "Peça para ela recolocar o headset e toque em AVANÇAR. A tela mostra quantas provas ele cumpriu. Depois leia a próxima rodada (Palavra final).",
    tempo: "1 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Rainha 1 · Palavra final", auto: false,
    objetivo: "A Rainha decide, sem o jogo decidir por ela.",
    fala: "«Majestade, o resultado está diante da senhora. Ele foi conquistado?»",
    instrucao: "Ela responde em voz alta: «conquistado» ou «ainda não».\nSe 'conquistado': ele se ajoelha, beija a mão dela e diz «Minha Rainha». \nSe 'ainda não': ele tem uma última chance, um elogio específico (algo que ele nunca disse) e um pedido de desculpa pelo que errou. Ela decide de novo. Não existe derrota aqui.\nDepois toque em AVANÇAR.",
    ela: "Dê a palavra final. Você manda.",
    tempo: "1 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Rainha 1 · A Rainha entra",
    rotulo: "Transição", titulo: "Seja bem-vinda ao seu reino", img: "reino",
    narrativa: "Conquista aceita. A partir de agora ele é seu súdito. O reino se abre, e a Rainha vai se apresentar.",
    instrucao: "Aparece sozinha. Depois toque em AVANÇAR: a próxima tela explica o Desfile.",
    tempo: "30 s"
  }),

  // ---------- Dinâmica 2: O Desfile da Rainha ----------
  cena({
    fase: 3, rota: "rainha", nome: "Rainha 2 · O Desfile (apresentação)",
    rotulo: "Dinâmica 2 de 5", titulo: "O Desfile da Rainha", img: "desfile",
    narrativa: "O traje que você escolheu esperou este momento. Agora ele serve de palco. Você vai entrar, e ele vai olhar.",
    objetivo: "Marcar a transformação visual dela. Ela se sente elegante, poderosa, confiante, sensual e admirada. Ele observa e admira, sem tocá-la.",
    instrucao: "Aparece sozinha. Toque em AVANÇAR para as telas seguintes (a entrada e a postura).",
    material: "Música (playlist escolhida), luz suave (abajur ou velas seguras), cadeira ou poltrona para ele",
    preparo: "Antes de pedir para ela tirar o headset, deixe o ambiente pronto: luz baixa, música no ponto, cadeira virada para onde ela vai entrar.",
    tempo: "6 a 8 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Rainha 2 · A postura",
    rotulo: "Sua postura", titulo: "Você não faz nada", img: "desfile",
    narrativa: "Pare a dois passos dele. Gire devagar uma volta inteira. Quem admira é ele. Você só precisa ser vista. Ele não pode te tocar.",
    instrucao: "Ela lê com o headset ainda no rosto. Depois toque em AVANÇAR para a tela de tirar o headset.",
    tempo: "30 s"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Rainha 2 · A entrada",
    rotulo: "Sua entrada", titulo: "Entre devagar", img: "desfile",
    narrativa: "Tire o headset e espere do lado de fora. Quando a música começar, entre devagar, queixo erguido, olhando só para ele.",
    instrucao: "Peça para ela tirar o headset e esperar fora do ambiente (corredor ou quarto ao lado). Ajuste a música e sente-se na cadeira. Toque em AVANÇAR e conduza pelas rodadas abaixo.",
    tempo: "1 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Desfile · Passo 1: entrada e olhar", auto: false,
    objetivo: "Fazer a Rainha entrar e ser admirada.",
    instrucao: "1. Música começa. Ela entra andando devagar, 6 a 8 passos, e para a dois passos de você.\n2. Nos primeiros 5 segundos, só olhe nos olhos dela.\n3. Depois desça o olhar devagar até os pés e suba de volta até os olhos.\n4. Não fale nada nesse momento.",
    ela: "Entre com o queixo erguido, passos lentos, olhando só para ele. Pare quando sentir que está no centro do palco.",
    tempo: "1 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Desfile · Passo 2: a volta", auto: false,
    objetivo: "Momento de observação e admiração.",
    instrucao: "1. Ela gira devagar, uma volta de 360 graus (uns 10 segundos).\n2. Enquanto ela gira, diga UMA destas frases, olhando para ela, no ritmo dela:\n• «Cada detalhe desse traje foi feito para você.»\n• «Eu não consigo tirar os olhos de você.»\n• «Você está linda e perigosa.»\n• «Eu nunca vi nada tão gostoso de olhar.»\n3. Pare de falar quando ela parar de girar.",
    ela: "Gire sem pressa e deixe o olhar dele acompanhar o seu corpo.",
    tempo: "1 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Desfile · Passo 3: as três poses", auto: false,
    objetivo: "Dar presença e poder à Rainha.",
    instrucao: "Peça uma pose de cada vez e elogie especificamente (20 segundos cada):\nPose 1, de pé: mão na cintura, queixo erguido. Elogie a postura e a confiança.\nPose 2, de costas: olhando por cima do ombro. Diga o que o seu olhar provoca em você.\nPose 3, sentada na poltrona ou na cama: pernas cruzadas e olhar de desafio. Diga o que você faria para merecer aquele olhar.\nNão encoste nela.",
    ela: "Entre em cada pose devagar e segure o olhar. Você não precisa falar.",
    tempo: "2 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Desfile · Passo 4: o pedido", auto: false,
    objetivo: "Interação entre os dois e fechamento da personagem.",
    fala: "«Majestade, posso me aproximar?»",
    instrucao: "1. Faça a pergunta, de pé e com a cabeça levemente baixa.\n2. Se ela disser «sim»: ela estende a mão e você a beija, só a mão. O único toque permitido é o que ela oferecer.\n3. Se ela disser «ainda não»: você reverencia e espera.\n4. Feche com: «Hoje, aqui, quem manda é você.»\n5. Depois peça para ela recolocar o headset e toque em AVANÇAR.",
    ela: "Você decide se ele pode se aproximar. Quando terminar, recoloque o headset.",
    tempo: "1 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Rainha 2 · Transição para o Retrato",
    rotulo: "Transição", titulo: "A Rainha foi vista", img: "desfile",
    narrativa: "Admirar não basta para ele. Uma imagem assim merece ser guardada. O jogo agora vai registrar este momento.",
    tempo: "30 s"
  }),

  // ---------- Dinâmica 3: O Retrato da Rainha ----------
  cena({
    fase: 3, rota: "rainha", nome: "Rainha 3 · O Retrato (apresentação)",
    rotulo: "Dinâmica 3 de 5", titulo: "O Retrato da Rainha", img: "retrato",
    narrativa: "Toda Rainha merece um retrato. Ele será o fotógrafo e o diretor da sessão. Você é a obra.",
    objetivo: "Transformar a admiração numa sessão de fotos sensual e privada. Ele conduz e ela se sente desejada.",
    instrucao: "Aparece sozinha. Toque em AVANÇAR. Antes da sessão, feche o item 'Privacidade' da próxima rodada.",
    material: "Celular com boa câmera, luz lateral (abajur ou janela), fundo liso (lençol escuro ou cortina), trípode ou apoio para o celular",
    preparo: "DESATIVE o backup automático (iCloud ou Google Fotos) e ative o modo avião antes de começar. Assim as fotos não vão para a nuvem sem querer.",
    tempo: "10 a 12 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Rainha 3 · As regras do retrato",
    rotulo: "Antes das fotos", titulo: "Só vocês dois", img: "retrato",
    narrativa: "Nada vai para a nuvem. As fotos ficam no celular dele, e só ficam se vocês dois concordarem no final. Você pode mandar apagar qualquer uma na hora.",
    instrucao: "Mostre o modo avião ligado e o backup desligado a ela. Peça para ela tirar o headset e se posicionar. Depois leia as rodadas abaixo.",
    tempo: "1 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Retrato · Preparação e direção", auto: false,
    objetivo: "Montar o cenário e a postura do fotógrafo.",
    instrucao: "AMBIENTE: luz principal pelo lado (abajur ou janela), nunca por trás dela. Fundo limpo. Sem flash.\nCELULAR: modo retrato, grade ligada, foco no rosto. Segure na altura dos olhos ou um pouco abaixo (assim ela parece mais poderosa). Tire várias fotos por pose.\nDIREÇÃO: fale entre as fotos («isso, assim», «segura aí», «olha para mim»). Quem dirige é você, então não fique calado.",
    tempo: "2 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Retrato · Bloco 1: Elegância", auto: false,
    objetivo: "Retratos elegantes, de poder e confiança.",
    fala: "«Majestade, queixo erguido. Agora olhe para mim como se eu ainda não tivesse sido aprovado.»",
    instrucao: "5 poses, 2 ou 3 fotos cada:\n1. Queixo erguido, braços cruzados.\n2. Mão no pescoço, olhar para a câmera.\n3. Sentada, pernas cruzadas, coluna reta.\n4. Perfil, olhando para longe.\n5. Um sorriso de canto de boca.",
    tempo: "2 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Retrato · Bloco 2: Sensualidade", auto: false,
    objetivo: "Evoluir para composições mais sensuais.",
    fala: "«Agora quero ver outro lado da Rainha. Mais perto, mais devagar, mais ousado.»",
    instrucao: "5 poses, 2 ou 3 fotos cada:\n1. Olhando por cima do ombro, de costas.\n2. Mão deslizando pela cintura.\n3. Cabelo de lado, expondo o pescoço.\n4. Mordendo o lábio, olhar de desejo.\n5. Deitada de lado, apoiada no cotovelo.\nPeça mais ousadia aos poucos. Observe o conforto dela.",
    tempo: "3 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Retrato · Bloco 3: Ousadia (opcional)", auto: false,
    objetivo: "Só se ela quiser. A Rainha decide o limite.",
    fala: "«Majestade, a senhora quer ir um pouco além? A decisão é toda sua.»",
    instrucao: "Pergunte se ela quer este bloco. Se não, pule sem comentários.\nSe sim, 3 ou 4 poses mais ousadas, SEM rosto se ela preferir (recorte só o corpo): alça caindo do ombro, mão sobre a coxa, costas arqueadas, olhar de desejo para a câmera.\nNada além do que ela concordou. Ela pode pedir para parar ou apagar na hora.",
    tempo: "2 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Retrato · Os dois juntos (opcional)", auto: false,
    objetivo: "Uma foto da dupla, se ambos quiserem.",
    instrucao: "Apoie o celular e use o temporizador de 10 segundos.\nIdeia: ele de pé atrás dela, mãos na cintura, ela sentada ou encostada nele, olhando para a câmera.\nOu uma foto do beijo.\nSe ela não quiser, pule.",
    tempo: "1 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Retrato · Revisão e decisão", auto: false,
    objetivo: "Consentimento sobre cada foto.",
    fala: "«Vamos ver cada foto juntos. As que você aprovar ficam. As outras eu apago agora, na sua frente.»",
    instrucao: "Passem foto por foto. Fica só o que os dois aprovarem.\nApague as outras NA FRENTE DELA e depois esvazie 'Apagados recentemente'.\nNunca envie para ninguém.\nDepois peça para ela recolocar o headset e toque em AVANÇAR.",
    ela: "Você tem a palavra final sobre cada foto. Pode mandar apagar qualquer uma.",
    tempo: "2 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Rainha 3 · Transição para o Banquete",
    rotulo: "Transição", titulo: "O retrato está pronto", img: "retrato",
    narrativa: "Uma imagem alimenta os olhos. Falta alimentar o resto. A Rainha tem fome, e quem serve agora é ele.",
    tempo: "30 s"
  }),

  // ---------- Dinâmica 4: O Banquete da Rainha ----------
  cena({
    fase: 3, rota: "rainha", nome: "Rainha 4 · O Banquete (apresentação)",
    rotulo: "Dinâmica 4 de 5", titulo: "O Banquete da Rainha", img: "banquete",
    narrativa: "Uma Rainha não escolhe o que prova. Ela descobre. Hoje você vai ser servida de olhos vendados, e vai adivinhar cada sabor.",
    objetivo: "Aprofundar a experiência sensorial e erótica. Aproximar os dois, aumentar o envolvimento físico. Ele serve com dedicação e ousadia.",
    instrucao: "Aparece sozinha. Toque em AVANÇAR. Prepare a bandeja ANTES de pedir para ela tirar o headset.",
    material: "Venda de tecido (ou máscara de dormir), bandeja, morangos, uvas, cereja, chocolate meio amargo, calda de chocolate morna, chantilly, gelo, mel (opcional), toalhas, água, guardanapos. Opcional: gel ou calda comestível própria para uso íntimo.",
    preparo: "PERGUNTE antes sobre alergias e restrições. Teste a calda no seu pulso (tem que estar morna, nunca quente). Envolva o gelo num pano fino. Ponha uma toalha na cama ou no sofá.",
    tempo: "12 a 15 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Rainha 4 · A sua parte",
    rotulo: "Sua parte", titulo: "Só sentir", img: "banquete",
    narrativa: "Você só precisa sentir. Abra a boca, respire e diga o que acha que é. Se não quiser algo, diga «passa» e ele troca.",
    tempo: "30 s"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Rainha 4 · A venda",
    rotulo: "Hora do banquete", titulo: "Tire o headset", img: "banquete",
    narrativa: "Tire o headset. Ele vai vendá-la com um tecido. O headset fica de fora, é mais seguro para o que vem.",
    instrucao: "Peça para ela tirar o headset. Coloque a venda de tecido com cuidado (sem apertar). Acomode-a sentada ou reclinada. Toque em AVANÇAR e conduza pelas rodadas abaixo.",
    tempo: "1 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Banquete · Regras de ouro", auto: false,
    objetivo: "Segurança e higiene primeiro.",
    instrucao: "• Comida na boca e na pele externa: pescoço, colo, seios, barriga, coxas, costas. \n• Comida NUNCA dentro da vagina, na vulva ou em outras mucosas (açúcar, mel e chocolate podem causar infecção). Se quiserem usar algo ali, só um produto comestível próprio para uso íntimo, e só por fora.\n• Calda sempre morna, nunca quente.\n• Se ela disser «passa», troque na hora.\n• Entre cada etapa, pergunte baixinho: «Tudo bem?»",
    tempo: "1 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Banquete · Etapa 1: os sabores", auto: false,
    objetivo: "Começar leve. Ela adivinha o sabor.",
    fala: "«Majestade, abra a boca. Vou servi-la.»",
    instrucao: "Alimente-a com 4 sabores, um de cada vez, devagar, com os dedos perto dos lábios dela:\n1. Morango\n2. Uva ou cereja\n3. Chocolate meio amargo\n4. Um pedaço de fruta mais ácida (abacaxi ou kiwi)\nA cada um, pergunte: «Que sabor é esse?».\nSe ela acertar, ela escolhe onde ganha um beijo (ombro, pescoço, mão). Se errar, você escolhe entre essas opções.",
    ela: "Abra a boca, saboreie devagar, diga o que acha que é.",
    tempo: "3 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Banquete · Etapa 2: a calda", auto: false,
    objetivo: "Aproximar. Primeiro contato do banquete com o corpo.",
    fala: "«Agora o banquete vai chegar na pele da Rainha.»",
    instrucao: "1. Pingue calda de chocolate morna no pescoço e no colo.\n2. Limpe devagar com beijos e a língua, seguindo o caminho da calda.\n3. Ela adivinha: «Que sabor é esse? Onde eu estou agora?»\n4. Repita na barriga e no interior dos braços.\n5. Em cada ponto, demore um segundo a mais do que ela espera.",
    ela: "Sinta o caminho que ele faz. Tente adivinhar onde ele vai chegar.",
    tempo: "3 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Banquete · Etapa 3: boca a boca", auto: false,
    objetivo: "Aumentar a proximidade.",
    fala: "«Dessa vez, o sabor vem da minha boca.»",
    instrucao: "1. Ponha um pedaço de morango ou chocolate na sua boca.\n2. Beije-a e passe o sabor para ela, devagar.\n3. Ela adivinha o sabor.\n4. Repita com outro sabor (uva, cereja ou gelo pequeno).\n5. Mantenha as mãos nos ombros, no rosto, no pescoço, nos quadris.",
    ela: "Receba o beijo e diga qual sabor chegou. Pode pedir mais.",
    tempo: "2 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Banquete · Etapa 4: gelo e calor", auto: false,
    objetivo: "Contraste e arrepio.",
    fala: "«Agora vou testar o que o seu corpo sente quando o frio encontra o calor.»",
    instrucao: "1. Passe um gelo pequeno (embrulhado em pano fino) pelo pescoço, ombros, colo e barriga. Não deixe parado em um ponto.\n2. Siga o caminho do gelo com a boca morna e a respiração.\n3. Nas coxas externas e na parte de cima dos seios (só por fora), repita o contraste.\n4. Pergunte: «Mais gelo ou mais calor?».",
    ela: "Sinta o contraste e diga se quer mais gelo, mais calor ou mais devagar.",
    tempo: "2 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Banquete · Etapa 5: o último sabor", auto: false,
    objetivo: "Chegar ao ponto mais ousado do banquete.",
    fala: "«O último sabor do banquete está em mim. A Rainha vai me encontrar com a boca.»",
    instrucao: "1. Ponha calda de chocolate ou chantilly em você mesmo (peito ou abdômen) e guie a boca dela até lá.\n2. Ela descobre o sabor e quem está ali.\n3. Depois cubra com chantilly os seios dela e saboreie devagar, com a boca, olhando para ela.\n4. Ouse nas coxas internas (só por fora), com beijos, língua e mãos firmes.\n5. Nada de calda na vulva ou na vagina. Se ela quiser, use só produto comestível próprio, por fora.\n6. Quando acabar, limpe-a com uma toalha morna.",
    ela: "Siga a boca dele no seu corpo. Peça mais, diga «devagar» ou «passa». O limite é seu.",
    tempo: "4 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Banquete · Encerramento", auto: false,
    objetivo: "Fechar o banquete e preparar o presente.",
    fala: "«A Rainha foi servida. Mas a noite ainda guarda um último segredo.»",
    instrucao: "1. Tire a venda devagar. Deixe ela abrir os olhos aos poucos.\n2. Limpem-se, hidratem-se e respirem um minuto. Se quiserem, tomem um banho rápido.\n3. Deixe o kit do presente ao alcance (mas escondido).\n4. Peça para ela recolocar o headset e toque em AVANÇAR: é hora do presente misterioso.",
    tempo: "2 min"
  }),

  // ---------- O Presente Misterioso (Rainha) ----------
  cena({
    fase: 3, rota: "rainha", nome: "Presente · Revelação",
    modo: "presente", rotulo: "Presente misterioso", titulo: "A joia da Rainha", img: "presente",
    instrucao: "Esta tela mostra a caixa de presente. Deixe a expectativa crescer uns 10 segundos e toque em AVANÇAR.",
    tempo: "30 s"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Presente · O que é",
    rotulo: "O presente", titulo: "Uma joia para a Rainha", img: "kit",
    narrativa: "Dentro da caixa existe um kit para exploração anal. Uma Rainha não recebe ordens. Ela escolhe se, quando e como usar.",
    instrucao: "Se ela tiver dúvida, converse com tranquilidade. É uma possibilidade, não uma promessa.",
    tempo: "1 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Presente · Como usar",
    rotulo: "O presente", titulo: "Sem pressa, sem obrigação", img: "kit",
    narrativa: "Ele não precisa ser usado hoje. Se vocês escolherem usar: bastante lubrificante, devagar e no seu ritmo. Se doer, para. Sempre.",
    instrucao: "Leia as regras de segurança do kit na próxima rodada.",
    tempo: "1 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Presente · A última etapa",
    rotulo: "A última etapa", titulo: "A jornada termina em descanso", img: "massagem",
    narrativa: "Você foi conquistada, admirada, fotografada e servida. Falta uma coisa: ser cuidada. Esta é a última parte. Tire o headset: ele continua guiando a noite, e você não precisa voltar para esta tela.",
    instrucao: "Esta é a ÚLTIMA tela dela. Ela não vai recolocar o headset depois. Depois que ela ler, peça para ela tirar o headset e toque em AVANÇAR para ver as suas instruções.",
    tempo: "1 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Presente · Regras de segurança do kit", auto: false,
    objetivo: "Regras para usar o kit, se os dois quiserem. Pode nem acontecer hoje.",
    instrucao: "• Só se os dois quiserem. Sem pressão, sem meta.\n• Lubrificante à base de água em abundância (se o brinquedo for de silicone). Reaplique sempre que precisar.\n• Escolha brinquedos com BASE LARGA, que não possam ser engolidos pelo corpo.\n• Higiene: lave o brinquedo com água e sabão neutro antes e depois.\n• Nunca passe do ânus para a vagina sem lavar (ou trocar a camisinha no brinquedo).\n• Comece pelo menor, devagar, com estímulo antes (carícia, massagem).\n• Dor significa parar. Desconforto leve significa respirar e ir mais devagar.\n• Se não rolar, guardem para outro dia. Não existe fracasso.",
    material: "Kit anal, lubrificante à base de água, toalha, lenços umedecidos",
    tempo: "2 min",
    obs: "Guarde o kit ao alcance, mas decida com ela se vai usar. Só se ela disser que sim."
  }),

  // ---------- Dinâmica 5: A Massagem da Rainha ----------
  cena({
    fase: 3, rota: "rainha", nome: "Massagem · Preparação", auto: false,
    objetivo: "Última dinâmica. Relaxar, aproximar e evoluir para a intimidade, no ritmo dela. A progressão é só sua: ela não sabe o que vem depois.",
    instrucao: "AMBIENTE: quarto aquecido, luz baixa, música suave, velas só em lugar seguro.\nSUPERFÍCIE: cama ou colchão com toalha grande ou lençol que possa sujar de óleo. Ela deita de bruços, sem headset, sem venda.\nÓLEO: óleo de massagem corporal. Aqueça nas mãos antes de aplicar. ATENÇÃO: óleo danifica camisinha de látex. Se for ter sexo com camisinha depois, use lubrificante à base de água na região íntima, nunca o óleo.\nTOALHAS e água por perto.",
    material: "Óleo de massagem, toalhas, travesseiro, música, água, lubrificante à base de água",
    preparo: "Lave as mãos, corte as unhas se precisar, aqueça o ambiente.",
    tempo: "3 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Massagem · Etapa 1: costas e ombros", auto: false,
    objetivo: "Relaxar e criar confiança.",
    fala: "«A noite da Rainha terminou. Agora é só relaxar. Eu cuido do resto.»",
    instrucao: "1. Ela deita de bruços. Aplique o óleo nas costas com deslizamentos longos, da lombar até os ombros.\n2. Amasse os ombros e a base do pescoço com a palma das mãos.\n3. Use os polegares ao lado da coluna (nunca em cima dela) em círculos lentos.\n4. Massageie os braços até as mãos.\n5. Demore. Respire junto com ela.",
    ela: "Só relaxe, respire fundo e diga se quiser mais pressão ou mais leveza.",
    tempo: "6 a 8 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Massagem · Etapa 2: pernas", auto: false,
    objetivo: "Descer o corpo e aumentar a proximidade.",
    instrucao: "1. Passe para as panturrilhas, depois as coxas (parte de trás), subindo devagar até perto das nádegas.\n2. Alterne pressão firme e deslizamento leve.\n3. Termine nos pés.\n4. Em cada subida de perna, demore um segundo a mais na parte interna da coxa.\n5. Beije a nuca ou o ombro de vez em quando.",
    tempo: "5 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Massagem · Etapa 3: o clima muda", auto: false,
    objetivo: "Transição da massagem para o toque sensual.",
    fala: "«Posso continuar, Majestade?»",
    instrucao: "1. Massageie nádegas e quadris com as duas mãos, devagar.\n2. Passe a ponta dos dedos pela lateral do corpo, pelas costas, pela nuca.\n3. Fale baixo ao pé do ouvido: «Você está tão linda e tão relaxada.»\n4. Pergunte: «Posso continuar?» ou «Quer que eu vire você?».\n5. Só continue se ela responder que sim.",
    ela: "Diga «sim», «mais devagar» ou «para». Seu ritmo manda.",
    tempo: "3 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Massagem · Etapa 4: de frente", auto: false,
    objetivo: "Aproximar o corpo inteiro.",
    instrucao: "1. Peça para ela virar de barriga para cima, com uma toalha na cintura se ela quiser.\n2. Massageie ombros, colo, barriga e coxas, devagar.\n3. Beije o pescoço, o colo e a barriga.\n4. Olhe nos olhos dela. Pergunte: «Quer mais?».\n5. Se ela quiser, passe para carícias mais íntimas (seios e coxas internas), sempre perguntando.",
    ela: "Diga o que quer: mais, mais devagar ou parar.",
    tempo: "4 min"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Massagem · Etapa 5: a intimidade", auto: false,
    objetivo: "Seguir o desejo dos dois, sem obrigação.",
    instrucao: "Daqui em diante é livre, guiado pelo desejo dos dois.\n• Pergunte sempre: «assim?», «mais devagar?», «mais forte?».\n• Se ela quiser, estímulo com a mão e a boca. Se quiserem seguir para o sexo, camisinha e lubrificante à base de água (nunca o óleo de massagem na região íntima).\n• Se ambos quiserem usar o presente (kit), voltem às regras de segurança do kit.\n• Se ela quiser parar a qualquer momento, pare. Sem comentários.",
    tempo: "livre"
  }),
  cena({
    fase: 3, rota: "rainha", nome: "Massagem · Cuidados finais e encerramento", auto: false,
    objetivo: "Fechar a jornada com cuidado e carinho.",
    fala: "«Majestade, a sua jornada termina aqui. Você foi conquistada, admirada, fotografada, servida e cuidada. Obrigado por confiar em mim.»",
    instrucao: "1. Cubra-a com uma toalha ou cobertor.\n2. Ofereça água e um abraço.\n3. Converse: «O que você mais gostou?», «Teve algo que você não gostou?». Escute sem se defender.\n4. Se usaram óleo, limpem-se com calma. Se usaram o kit, higienize conforme as regras de segurança.\n5. Fim da jornada. O jogo termina aqui. Toque em ENCERRAR JOGO no painel, se quiser registrar o final.",
    tempo: "livre"
  }),

  // ======================================================================
  // FASE 3: ROTA DA SUBMISSA
  // O jogo conduz. Ele só transmite e executa o que o painel manda.
  // ======================================================================
  cena({
    fase: 3, rota: "submissa", nome: "Fase 3 · O Território da Submissa",
    rotulo: "Fase 3", titulo: "O Território da Submissa", img: "territorio",
    narrativa: "Aqui as regras são outras. Quem dá as ordens não é ele. É o jogo. Ele só transmite, e você só obedece, enquanto quiser.",
    objetivo: "Abrir a Fase 3 na rota da Submissa. Ela entra no universo de autoridade e entrega.",
    instrucao: "Ela já deve estar com o traje e com o headset de volta. Faça TUDO BEM? e REPITA a palavra de segurança e o sinal físico. Combinem também as palavras que NÃO podem ser usadas nas conversas (xingamentos que machucam). Aparece sozinha: toque em AVANÇAR depois que ela ler.",
    material: "Traje da Submissa (já vestido), água, almofada ou tapete macio para o chão",
    preparo: "Combinem antes: palavra de segurança, sinal físico (ela segura um objeto pequeno e solta para parar), e o sistema de cores: VERDE continua, AMARELO mais devagar, VERMELHO para tudo.",
    tempo: "3 min",
    obs: "Obedecer aqui é um jogo. Nada é obrigatório e qualquer comando pode ser trocado por «passo»."
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Fase 3 · Seu direito de parar",
    rotulo: "Fase 3", titulo: "Antes de começar", img: "territorio",
    narrativa: "Você pode parar tudo, a qualquer momento, com a palavra de segurança ou o sinal combinado. Dizer «passo» troca qualquer comando por outro. Sem punição.",
    tempo: "1 min"
  }),

  // ---------- Dinâmica 1: Sessão de Comandos e Posições ----------
  cena({
    fase: 3, rota: "submissa", nome: "Submissa 1 · Comandos e Posições (apresentação)",
    rotulo: "Dinâmica 1 de 4", titulo: "Sessão de Comandos e Posições", img: "comandos",
    narrativa: "Toda ordem tem um começo. A primeira é ouvir. A voz dele passa a ser a voz do jogo. Responda sempre: «Sim, senhor».",
    objetivo: "Introduzir o universo de autoridade e disciplina. O jogo dá os comandos, ele os transmite. Progressão em 3 níveis: postura, movimento e boca.",
    instrucao: "Aparece sozinha. Toque em AVANÇAR: vêm a tela do papel dela e a hora de tirar o headset.",
    material: "Almofada ou tapete macio, venda opcional, água",
    preparo: "Leia os comandos em voz firme e calma, sem gritar. Entre cada comando espere a resposta «Sim, senhor».",
    tempo: "10 a 12 min"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Submissa 1 · Seu papel",
    rotulo: "Seu papel", titulo: "Obedecer", img: "comandos",
    narrativa: "Cada comando tem uma resposta: «Sim, senhor». Você fica na posição até receber outra. Se um comando não agradar, diga «passo» e o jogo troca.",
    tempo: "30 s"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Submissa 1 · Tire o headset",
    rotulo: "Hora dos comandos", titulo: "Tire o headset", img: "comandos",
    narrativa: "Tire o headset. A partir de agora, a voz que você ouve é a do jogo.",
    instrucao: "Peça para ela tirar o headset e ficar de pé, de frente para você. Toque em AVANÇAR e leia as rodadas abaixo.",
    tempo: "1 min"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Comandos · Como conduzir", auto: false,
    objetivo: "Como transmitir os comandos.",
    instrucao: "• Fale devagar, firme, sem gritar. Pausa de 2 a 3 segundos entre os comandos.\n• Depois de cada comando ela responde «Sim, senhor».\n• Se ela disser «passo», use o comando alternativo (está em cada nível).\n• Ao fim de cada nível, pergunte: «Cor?». Ela responde verde, amarelo ou vermelho.\n• Verde continua. Amarelo, mais devagar ou volta ao nível anterior. Vermelho, para tudo e vocês conversam.",
    tempo: "1 min"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Comandos · Nível 1: Postura", auto: false,
    objetivo: "Entrar no universo de disciplina com posturas simples.",
    fala: "«Daqui em diante você obedece. Responda: sim, senhor.»",
    instrucao: "Comandos (um de cada vez):\n1. De pé, mãos atrás das costas, olhos baixos. Fique assim por 20 segundos.\n2. Olhe para mim. Agora olhe para baixo.\n3. Ajoelhe-se na almofada, costas retas, mãos nas coxas.\n4. Fique parada por 30 segundos.\n5. Fique de quatro, costas arqueadas, cabeça baixa.\nAlternativa para «passo»: sentar-se em uma cadeira, mãos nos joelhos, olhando para a frente.\nNo fim: «Cor?».",
    ela: "Obedeça cada comando e responda «Sim, senhor».",
    tempo: "3 min"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Comandos · Nível 2: Movimento", auto: false,
    objetivo: "Aumentar a entrega com gestos e movimentos.",
    fala: "«Muito bem. Agora você vai se mover quando eu mandar.»",
    instrucao: "Comandos:\n1. Venha até mim, engatinhando, olhando para baixo.\n2. Pare aos meus pés.\n3. Olhe para mim só quando eu permitir. Pode olhar.\n4. Beije o meu joelho.\n5. Fique imóvel por 20 segundos enquanto eu giro ao seu redor.\n6. Levante o queixo.\nAlternativa para «passo»: caminhar até você de pé e ficar parada na sua frente por 20 segundos.\nNo fim: «Cor?».",
    ela: "Mova-se só quando ouvir o comando. Responda «Sim, senhor».",
    tempo: "3 min"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Comandos · Nível 3: A boca", auto: false,
    objetivo: "Comandos com a boca, com progressão de intensidade.",
    fala: "«Agora o jogo quer ver o que a sua boca sabe fazer quando obedece.»",
    instrucao: "Comandos:\n1. Abra a boca. Agora feche.\n2. Passe a língua nos lábios devagar.\n3. Chupe o meu dedo, olhando nos meus olhos. Por 20 segundos.\n4. Beije o meu abdômen, o peito e o pescoço, nessa ordem, sem usar as mãos.\n5. Opcional, só se os dois quiserem: sexo oral em você por 1 minuto, olhando para cima.\nAlternativa para «passo»: beijar a sua mão e o seu pescoço devagar.\nNo fim: «Cor?».",
    ela: "Faça cada comando devagar e olhe nos olhos dele quando o jogo mandar.",
    tempo: "4 min"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Comandos · Encerramento", auto: false,
    objetivo: "Fechar o nível de comandos e preparar a próxima dinâmica.",
    fala: "«Você obedeceu bem. O jogo está satisfeito. A próxima etapa vai testar um pouco mais.»",
    instrucao: "1. Ajude-a a levantar. Abrace e pergunte «Tudo bem?».\n2. Ofereça água.\n3. Peça para ela recolocar o headset e toque em AVANÇAR.",
    tempo: "1 min"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Submissa 1 · Transição",
    rotulo: "Transição", titulo: "O jogo aprova", img: "comandos",
    narrativa: "Você obedeceu. A próxima ordem exige mais entrega: a disciplina.",
    tempo: "30 s"
  }),

  // ---------- Dinâmica 2: A Sessão de Palmatória ----------
  cena({
    fase: 3, rota: "submissa", nome: "Submissa 2 · Palmatória (apresentação)",
    rotulo: "Dinâmica 2 de 4", titulo: "A Sessão de Palmatória", img: "palmatoria",
    narrativa: "Disciplina também é entrega. O jogo define quantas, onde e com que força. Você conta cada uma em voz alta e agradece.",
    objetivo: "Aprofundar a experiência de disciplina com palmadas nas nádegas, em 4 níveis de intensidade, previamente combinados.",
    instrucao: "Aparece sozinha. Toque em AVANÇAR. ANTES de começar, combinem o NÍVEL MÁXIMO (de 1 a 4) que ela aceita hoje.",
    material: "Almofada, toalha, hidratante ou gel de babosa para depois. Opcional: palmatória macia (silicone ou couro macio). Se não tiver, use a mão aberta.",
    preparo: "Aqueça a pele antes. Nunca bata em cima da coluna, do cóccix, da lombar (rins) ou do osso do quadril. Só na parte carnuda das nádegas.",
    tempo: "10 a 12 min"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Submissa 2 · Seu papel",
    rotulo: "Seu papel", titulo: "Contar e agradecer", img: "palmatoria",
    narrativa: "Posição: de quatro, apoiada na cama. Conte cada uma em voz alta e agradeça. Diga «mais» ou «devagar» quando quiser ajustar. Para parar tudo, use a palavra ou o sinal.",
    tempo: "30 s"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Submissa 2 · Tire o headset",
    rotulo: "Hora da disciplina", titulo: "Tire o headset", img: "palmatoria",
    narrativa: "Tire o headset e vá para a cama. Você sabe o que fazer.",
    instrucao: "Peça para ela tirar o headset e ir para a cama. Toque em AVANÇAR e leia as rodadas abaixo.",
    tempo: "1 min"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Palmatória · Combinados e posição", auto: false,
    objetivo: "Segurança e preparo.",
    instrucao: "ANTES: confirme o nível máximo de hoje (1 a 4).\nESCALA: 1 = palmada leve · 2 = firme, sem dor · 3 = forte · 4 = bem forte (só se combinado).\nPOSIÇÃO: ela de quatro, quadril levantado, antebraços na cama, almofada sob a barriga.\nREGIÕES: só o centro e a parte de baixo das nádegas. Alterne os lados. Evite coluna, lombar, cóccix e osso do quadril.\nPAUSA: depois de cada nível, uma carícia na região e a pergunta «Cor?».\nPALAVRAS: combinem as palavras permitidas antes. Nada que machuque.",
    tempo: "2 min"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Palmatória · Aquecimento", auto: false,
    objetivo: "Preparar o corpo.",
    fala: "«Antes da disciplina, o jogo quer aquecer.»",
    instrucao: "1. Massageie e aperte as nádegas dela com as duas mãos por 1 minuto.\n2. Dê 6 palmadinhas leves e rápidas, alternando os lados.\n3. Pergunte: «Cor?».",
    ela: "Respire fundo. Se estiver bom, diga «verde».",
    tempo: "2 min"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Palmatória · Nível 1", auto: false,
    objetivo: "Primeiro nível: leve, para construir a expectativa.",
    fala: "«Nível um. Conte cada uma em voz alta e agradeça.»",
    instrucao: "5 palmadas leves, uma a cada 3 segundos, alternando os lados.\nANTES de cada uma, avise: «Agora». Depois da quinta, passe a mão com carinho e pergunte: «Cor?».\nFRASES PARA O NÍVEL (use as que os dois gostarem):\nEle: «Boa menina. Conta.»\nEla: «Uma. Obrigada, senhor.»",
    ela: "Conte cada palmada e agradeça. Responda «Cor?» no final.",
    tempo: "2 min"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Palmatória · Nível 2", auto: false,
    objetivo: "Segundo nível: firme, com conversa mais ousada.",
    fala: "«Nível dois. Agora o jogo quer ouvir o que você está sentindo.»",
    instrucao: "5 palmadas firmes (sem dor forte), a cada 3 segundos. Depois de cada uma, uma frase:\nEle: «Você é a minha safada, não é?»\nEla: «Sou, senhor, sou toda sua.»\nEle: «Você gosta de ser castigada.»\nEla: «Gosto, senhor, quero mais.»\nDepois da quinta: carícia, respiração e «Cor?».",
    ela: "Conte e responda às frases do jeito que você gostar. Diga «devagar» se precisar.",
    tempo: "2 min"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Palmatória · Nível 3", auto: false,
    objetivo: "Terceiro nível: forte, com linguagem explícita. Só se combinado.",
    fala: "«Nível três. Fale o que você quer que eu faça com você.»",
    instrucao: "Só continue se o nível máximo combinado for 3 ou 4.\n5 palmadas fortes, uma a cada 4 segundos, nas partes carnudas.\nEle: «Diz o que você quer que eu faça com você.»\nEla: «Quero que o senhor me use, me pega com mais força.»\nEle: «Você é minha gostosa. Fala.»\nEla: «Sou sua, faz o que quiser.»\nDepois da quinta: carícia e «Cor?».",
    ela: "Conte, fale o que quiser e diga «mais» ou «devagar» quando precisar.",
    tempo: "2 min"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Palmatória · Nível 4 (opcional)", auto: false,
    objetivo: "Quarto nível: só se os dois combinaram antes.",
    fala: "«Nível quatro. Última série. Só você pode dizer o fim.»",
    instrucao: "Só se o nível máximo combinado for 4 e ela disser «verde» na verificação.\n5 palmadas bem firmes, uma a cada 4 segundos, sem bater duas vezes no mesmo ponto.\nEle: «Quem manda aqui?»\nEla: «O senhor.»\nEle: «E o que você quer agora?»\nEla: «Quero tudo que o senhor mandar.»\nDepois da quinta: pare, abrace e passe um gel frio ou hidratante. Pergunte: «Cor?».",
    ela: "Conte e decida: «mais», «devagar» ou «chega».",
    tempo: "2 min"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Palmatória · Encerramento", auto: false,
    objetivo: "Cuidar e fechar a disciplina.",
    fala: "«A disciplina terminou. Você foi corajosa. Agora quem cuida sou eu.»",
    instrucao: "1. Passe gel de babosa ou hidratante frio na pele.\n2. Abrace, ofereça água e pergunte como ela está.\n3. Pele vermelha é normal. Se ficar roxa ou com dor que persiste, avise e pare por hoje.\n4. Peça para ela recolocar o headset e toque em AVANÇAR.",
    tempo: "2 min"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Submissa 2 · Transição",
    rotulo: "Transição", titulo: "Agora, sentir", img: "palmatoria",
    narrativa: "A disciplina terminou. O jogo agora vai te tirar a visão. Você vai descobrir quem te toca só pelo corpo.",
    tempo: "30 s"
  }),

  // ---------- Dinâmica 3: O Corpo Misterioso ----------
  cena({
    fase: 3, rota: "submissa", nome: "Submissa 3 · Corpo Misterioso (apresentação)",
    rotulo: "Dinâmica 3 de 4", titulo: "O Corpo Misterioso", img: "corpo",
    narrativa: "Agora você não vai ver nada. Vai sentir. Cada toque tem dono e destino, e você precisa descobrir os dois.",
    objetivo: "Criar expectativa e curiosidade com uma experiência sensorial de descoberta. Ela deve identificar a parte do corpo dele e a região do corpo dela. Sem penetração.",
    instrucao: "Aparece sozinha. Toque em AVANÇAR.",
    material: "Venda de tecido ou máscara de dormir, toalha, água",
    preparo: "Lave as mãos e a boca. Aqueça o ambiente. Faça 6 a 8 rodadas.",
    tempo: "10 a 12 min"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Submissa 3 · Seu papel",
    rotulo: "Seu papel", titulo: "Responder duas perguntas", img: "corpo",
    narrativa: "Em cada rodada, responda duas coisas: com o que ele tocou você, e em qual parte do seu corpo. Sem penetração. Se algo não agradar, diga «passo».",
    tempo: "30 s"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Submissa 3 · A venda",
    rotulo: "Hora de descobrir", titulo: "Tire o headset", img: "corpo",
    narrativa: "Tire o headset. Ele vai vendá-la com um tecido. Fique deitada ou reclinada, confortável.",
    instrucao: "Peça para ela tirar o headset. Coloque a venda de tecido sem apertar. Acomode-a deitada, com um travesseiro sob a cabeça. Toque em AVANÇAR.",
    tempo: "1 min"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Corpo · Como conduzir", auto: false,
    objetivo: "Regras do jogo.",
    instrucao: "• Antes de cada rodada, avise com a voz: «Rodada 1». Sem dizer o que vem.\n• Depois do contato, pergunte: «Com o que eu te toquei? E onde?».\n• Revele só depois que ela responder.\n• Acertou as duas: ela escolhe a região da próxima rodada. Errou: você escolhe.\n• Contatos: pressão, aperto ou deslizamento.\n• SEM PENETRAÇÃO. Se ela disser «passo», troque a região ou a parte do corpo.\n• Mantenha as mãos e a boca limpas.",
    tempo: "1 min"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Corpo · Rodadas 1 a 3: aquecimento", auto: false,
    objetivo: "Começar leve e criar expectativa.",
    fala: "«Rodada um. Não vou dizer nada. Só sinta.»",
    instrucao: "Rodada 1: MÃO, pressão, ombros e costas.\nRodada 2: NARIZ, deslizamento lento, pescoço.\nRodada 3: PÉ, deslizamento, parte interna da coxa.\nEm cada uma: espere 3 segundos, faça o contato por 5 a 8 segundos, pergunte «Com o que eu te toquei? E onde?», revele.\nDepois de revelar, faça um comentário provocante: «Foi a minha mão. Você gostou?».",
    ela: "Responda as duas perguntas em voz alta. «Passo» troca a rodada.",
    tempo: "3 min"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Corpo · Rodadas 4 a 6: a pele", auto: false,
    objetivo: "Aumentar a ousadia.",
    fala: "«Agora o jogo vai ficar mais perto.»",
    instrucao: "Rodada 4: BOCA, beijo e deslizamento, seios.\nRodada 5: MÃO, aperto firme, nádegas.\nRodada 6: LÍNGUA, deslizamento lento, interior das coxas e barriga.\nMesmo método: avise, toque, pergunte e revele.\nPause 3 segundos antes de cada revelação.",
    ela: "Responda as duas perguntas e diga se quer mais devagar ou mais firme.",
    tempo: "3 min"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Corpo · Rodadas 7 e 8: o ápice", auto: false,
    objetivo: "As duas rodadas mais intensas. Opcionais. Só se ela disser «verde».",
    fala: "«As duas últimas rodadas são as mais ousadas. Cor?»",
    instrucao: "Pergunte antes: «Cor?». Se ela disser «verde», continue. Se disser «amarelo», troque por regiões mais leves.\nRodada 7: MÃO, deslizamento por cima da calcinha, sobre a vulva.\nRodada 8: PÊNIS, deslizamento e pressão, nas nádegas ou entre as coxas. SEM PENETRAÇÃO.\nMesmo método. Se ela disser «passo», troque pela boca nos seios ou pela mão nas coxas.",
    ela: "Você decide até onde ir. Responda às perguntas e diga «passo» quando quiser.",
    tempo: "3 min"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Corpo · Encerramento", auto: false,
    objetivo: "Fechar e preparar o presente.",
    fala: "«O jogo revelou o que estava escondido. Mas ainda existe um segredo.»",
    instrucao: "1. Tire a venda devagar. Deixe os olhos se acostumarem com a luz.\n2. Água, abraço e «Tudo bem?».\n3. Deixe o kit do presente ao alcance, escondido.\n4. Peça para ela recolocar o headset e toque em AVANÇAR: é hora do presente misterioso.",
    tempo: "2 min"
  }),

  // ---------- O Presente Misterioso (Submissa) ----------
  cena({
    fase: 3, rota: "submissa", nome: "Presente · Revelação",
    modo: "presente", rotulo: "Presente misterioso", titulo: "O presente do jogo", img: "presente",
    instrucao: "Esta tela mostra a caixa de presente. Deixe a expectativa crescer uns 10 segundos e toque em AVANÇAR.",
    tempo: "30 s"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Presente · O que é",
    rotulo: "O presente", titulo: "Um segredo para a Submissa", img: "kit",
    narrativa: "Dentro da caixa existe um kit para exploração anal. Não é uma ordem. É uma possibilidade, só se você quiser, no seu tempo.",
    instrucao: "Se ela tiver dúvida, converse com tranquilidade.",
    tempo: "1 min"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Presente · Como usar",
    rotulo: "O presente", titulo: "Sem pressa, sem obrigação", img: "kit",
    narrativa: "Ele não precisa ser usado hoje. Se vocês escolherem usar: bastante lubrificante, devagar e no seu ritmo. Se doer, para. Sempre.",
    tempo: "1 min"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Presente · O Desafio (regras)",
    rotulo: "A última etapa", titulo: "Desafio do Autocontrole", img: "autocontrole",
    narrativa: "Última etapa: você fica em silêncio enquanto ele conta de trás para frente. Se aguentar até zero, vence o nível. Se fizer um som, a contagem recomeça, sem castigo.",
    instrucao: "Ela lê as regras do último desafio. Depois de ler, toque em AVANÇAR.",
    tempo: "1 min"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Presente · A regra de ouro",
    rotulo: "Regra de ouro", titulo: "Você sempre pode parar", img: "autocontrole",
    narrativa: "O silêncio é do jogo. O seu direito de parar é inegociável. Segure um objeto pequeno: se soltar, tudo para. A palavra de segurança e duas batidas fortes também funcionam, mesmo no meio da contagem.",
    instrucao: "Entregue a ela o objeto (chaveiro, bolinha, pelúcia pequena) quando ela tirar o headset.",
    tempo: "1 min"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Presente · A última tela",
    rotulo: "Fim das telas", titulo: "Tire o headset", img: "autocontrole",
    narrativa: "Esta é a última tela. Tire o headset: ele guiará o resto. Você não precisa voltar aqui. Tudo o que precisava saber, você já sabe. Boa sorte.",
    instrucao: "Esta é a ÚLTIMA tela dela. Ela não vai recolocar o headset depois. Peça para ela tirar, coloque a venda sem apertar, entregue o objeto de segurança e toque em AVANÇAR para ver as suas instruções.",
    tempo: "1 min"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Presente · Regras de segurança do kit", auto: false,
    objetivo: "Regras para usar o kit, se os dois quiserem. Pode nem acontecer hoje.",
    instrucao: "• Só se os dois quiserem. Sem pressão, sem meta.\n• Lubrificante à base de água em abundância (se o brinquedo for de silicone). Reaplique sempre que precisar.\n• Escolha brinquedos com BASE LARGA, que não possam ser engolidos pelo corpo.\n• Higiene: lave o brinquedo com água e sabão neutro antes e depois.\n• Nunca passe do ânus para a vagina sem lavar (ou trocar a camisinha no brinquedo).\n• Comece pelo menor, devagar, com estímulo antes (carícia, massagem).\n• Dor significa parar. Desconforto leve significa respirar e ir mais devagar.\n• Se não rolar, guardem para outro dia. Não existe fracasso.",
    material: "Kit anal, lubrificante à base de água, toalha, lenços umedecidos",
    tempo: "2 min",
    obs: "Guarde o kit ao alcance, mas decida com ela se vai usar. Só se ela disser que sim."
  }),

  // ---------- Dinâmica 4: Desafio do Autocontrole ----------
  cena({
    fase: 3, rota: "submissa", nome: "Autocontrole · Preparação", auto: false,
    objetivo: "Última dinâmica. Ela completa uma contagem regressiva em silêncio, enquanto você aplica estímulos. 5 níveis, cada um mais difícil.",
    instrucao: "PREPARO:\n• Ela deitada de costas, venda (tecido) sem apertar, objeto de segurança na mão.\n• Combinem: soltar o objeto, dizer a palavra de segurança ou bater duas vezes forte PARA TUDO.\n• Material à mão: lubrificante à base de água, vibrador externo (bullet ou varinha), um acessório para penetração (opcional), mordaça (opcional) e toalha.\n• Entre os níveis, pausa de 20 segundos, água e «Cor?».\nREGRA DO SOM: se ela fizer um som durante a contagem, recomece essa contagem. Sem castigo.\nMORDAÇA: se ela fizer som 2 vezes ou mais, OFEREÇA a mordaça («Quer usar a mordaça? Pode dizer não.»). Se disser sim, use com cuidado (veja a rodada de segurança da mordaça). Se disser não, siga sem.",
    material: "Venda, objeto de segurança, lubrificante, vibrador, acessório (opcional), mordaça (opcional), toalha, água",
    tempo: "3 min"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Autocontrole · Segurança da mordaça", auto: false,
    objetivo: "Regras para a mordaça, se ela aceitar.",
    instrucao: "• Só se ela disser SIM com clareza e a mordaça for um acessório próprio (de bola com furos ou similar), nunca um pano amarrado.\n• Ela respira pelo nariz e continua com o objeto na mão. Solte-o e TUDO PARA.\n• Nunca saia de perto. Observe a respiração o tempo todo.\n• Se ela tossir, engasgar, se agitar ou soltar o objeto, retire na hora.\n• Se não tiver o acessório ou ela não quiser, use a MORDAÇA SIMBÓLICA: encoste o dedo nos lábios dela e diga «Silêncio». Vale do mesmo jeito.\n• Tire a mordaça no fim de cada contagem.",
    tempo: "1 min"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Autocontrole · Nível 1", auto: false,
    objetivo: "Contagem de 10 segundos, estímulo leve.",
    fala: "«Nível um. Contagem regressiva de dez. Nenhum som.»",
    instrucao: "Conte em voz baixa de 10 a 0, um número por segundo.\nEstímulo: ponta dos dedos, pena ou toque leve no pescoço, na barriga e na parte interna das coxas. Beijos leves no pescoço.\nSe ela fizer som: recomece a contagem.\nCompletou: «Parabéns, nível um vencido. Cor?».",
    ela: "Fique em silêncio até a contagem chegar a zero.",
    tempo: "2 min"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Autocontrole · Nível 2", auto: false,
    objetivo: "Contagem de 15 segundos, boca e mãos.",
    fala: "«Nível dois. Contagem de quinze. Mais difícil.»",
    instrucao: "Conte de 15 a 0.\nEstímulo: boca e língua no pescoço, orelha, seios e mamilos. Mãos nas coxas e nos quadris, roçando por cima da calcinha.\nSe ela fizer som: recomece. Segundo som: ofereça a mordaça.\nCompletou: «Nível dois vencido. Cor?».",
    ela: "Silêncio até o zero.",
    tempo: "2 min"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Autocontrole · Nível 3", auto: false,
    objetivo: "Contagem de 20 segundos, toque direto.",
    fala: "«Nível três. Vinte segundos. O jogo quer ver até onde vai o seu controle.»",
    instrucao: "Conte de 20 a 0.\nEstímulo: dedos sobre a vulva, por cima do tecido e depois por baixo, em ritmo lento e constante. Com lubrificante, se for preciso.\nSe ela fizer som: recomece. Segundo som (acumulado na dinâmica): ofereça a mordaça.\nCompletou: «Nível três vencido. Cor?».",
    ela: "Silêncio até o zero.",
    tempo: "2 min"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Autocontrole · Nível 4", auto: false,
    objetivo: "Contagem de 30 segundos, com acessório externo.",
    fala: "«Nível quatro. Trinta segundos. O jogo trouxe ajuda.»",
    instrucao: "Conte de 30 a 0.\nEstímulo: vibrador externo no clitóris, intensidade baixa que sobe aos poucos até média. Boca e mãos nos seios e no pescoço ao mesmo tempo.\nPergunte «Cor?» ANTES de começar. Só continue com «verde».\nSe ela fizer som: recomece. Mordaça se for o caso.\nCompletou: «Nível quatro vencido. Cor?».",
    ela: "Silêncio até o zero.",
    tempo: "3 min"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Autocontrole · Nível 5 (opcional)", auto: false,
    objetivo: "Contagem de 40 segundos, nível máximo. Com penetração por acessório, só se ela concordar.",
    fala: "«Nível cinco. O último. Quarenta segundos. Só continuo se você disser verde.»",
    instrucao: "Pergunte antes: «Cor?». Só continue com «verde» claro.\nConte de 40 a 0.\nEstímulo: vibrador externo no clitóris, mais um acessório erótico para penetração, com bastante lubrificante, bem devagar. Só penetração com acessório, nunca sem acordo prévio.\nSe doer ou ela soltar o objeto, pare na hora.\nSe ela fizer som: recomece (ou, se estiver com a mordaça, continue a contagem).\nCompletou: «Você venceu o desafio.»",
    ela: "Silêncio até o zero. Você pode parar quando quiser.",
    tempo: "3 min"
  }),
  cena({
    fase: 3, rota: "submissa", nome: "Autocontrole · Encerramento e cuidados finais", auto: false,
    objetivo: "Fechar a jornada com cuidado, carinho e cuidado físico.",
    fala: "«O desafio terminou. Seja qual for o nível em que você parou, você venceu. Obrigado por confiar em mim.»",
    instrucao: "1. Remova a mordaça (se usada), tire a venda devagar e abrace.\n2. Cubra-a, ofereça água e conversem: «O que você mais gostou?», «Teve algo que não gostou?».\n3. Higienize acessórios e se lave, se quiser.\n4. Parar em qualquer nível é vitória. Não cobre nada.\n5. Fim da jornada. O jogo termina aqui. Toque em ENCERRAR JOGO no painel, se quiser registrar o final.",
    tempo: "livre"
  })

];

// =====================================================================
// ENTREGA 7: cada momento do jogo tem a sua imagem; histórias e linguagem da Fase 3
// =====================================================================

// Foto real: imagens/<chave>.jpg (se não existir, aparece a cena ilustrada do jogo).
export const IMAGENS_POR_MOMENTO = {
  "Boas-vindas": "velas", "Regra 1: a voz": "voz", "Regra 2: os pontos": "pontos", "Regra 3: as cartas": "cartasleque",
  "Regra 4: a liberdade": "liberdade", "O convite": "convite", "Abertura da Fase 1": "fase1",
  "1. O Cardápio Secreto": "cardapio", "2. O Passatempo": "bola", "3. Lacunas da Nossa História": "molduras",
  "4. Primeiros Encontros": "mesa2", "5. O Primeiro Beijo": "beijo", "6. O Figurino": "cabide", "BEBIDA MISTERIOSA": "taca",
  "Interlúdio": "brinde", "7. A Primeira Vez": "noite", "8. O Mapa do Desejo": "mapa", "9. Por Baixo das Roupas": "renda",
  "10. Noites Inesperadas": "clarao", "11. O Que Ainda Falta": "caminho", "12. A Porta Entreaberta": "portaentre",
  "Encerramento da Fase 1": "degelo", "As Cartas: apresentação": "cartas", "As Cartas: Dourada": "ouro",
  "As Cartas: Vermelha": "brasa", "As Cartas: Preta": "misterio", "As Cartas: seu direito": "seda",
  "Intervalo da Fase 1": "ampulheta", "Abertura da Fase 2": "fase2",
  "1. O Cenário do Desejo": "cenario", "2. A Roupa Certa": "espelho", "3. Fora da Rotina": "luz", "4. A Porta do Quarto": "portaquarto",
  "5. O Olhar Dele": "olhar", "6. O Primeiro Movimento": "movimento", "7. Quando o Beijo Esquenta": "chama",
  "8. Entre os Sentidos": "sentidos", "9. As Duas Portas": "duasportas", "Intervalo da Fase 2": "cortina"
};
RODADAS.forEach((r) => { const k = IMAGENS_POR_MOMENTO[r.nome]; if (k) r.img = k; });

// Pergunta 12 e perguntas de perfil não têm resposta certa. As 11 primeiras sim.
RODADAS.forEach((r) => { if (r.fase === 1 && r.tipo === "pergunta" && /^(\d+)\./.test(r.nome) && !r.nome.startsWith("12.")) r.temCerta = true; });

const novaAntes = (nome, o) => {
  const i = RODADAS.findIndex((r) => r.nome === nome);
  if (i < 0) throw new Error("Rodada não encontrada: " + nome);
  RODADAS.splice(i, 0, cena(o));
};
const nova = (base, o) => {
  const i = RODADAS.findIndex((r) => r.nome === base.nome && (!base.rota || r.rota === base.rota));
  if (i < 0) throw new Error("Rodada não encontrada para inserir: " + base.nome);
  RODADAS.splice(i + 1, 0, cena(o));
};

// Histórias e falas da Fase 3. Chave "rota::nome" quando o nome se repete nas duas rotas.
const AJ = {
  // ---------------- RAINHA ----------------
  "Fase 3 · O Reino da Rainha": { narrativa: "O reino inteiro esperou por esta noite. O salão está vazio, as portas foram trancadas por dentro e o trono, com o seu nome, aguarda no fim do tapete. Hoje só uma pessoa tem o direito de pedir audiência." },
  "Fase 3 · A Rainha não corre atrás": { narrativa: "Ele chegou sem coroa, sem título, sem nada além do desejo de servi-la. Uma Rainha não corre atrás de ninguém: ela é conquistada. E ele vai ter de provar, diante de você, que está à altura do seu trono." },
  "Rainha 1 · A Conquista (apresentação)": { narrativa: "O Torneio da Conquista. Ao pé do trono, ele pediu o direito de cortejá-la, e a lei do reino é antiga: quem deseja a Rainha enfrenta quatro provas. Força, conhecimento, dedicação e coragem. Ele aceitou todas." },
  "Rainha 1 · O papel dela": { narrativa: "Você não levanta um dedo: assiste, provoca, exige mais. O jogo conta quantas provas ele cumpriu, mas só a Rainha decide se ele foi conquistado. Ninguém ganha este trono de graça." },
  "Rainha 1 · Tire o headset": { narrativa: "Tire o headset e sente-se onde possa olhá-lo de cima, como uma Rainha. Ele já está de pé diante de você, esperando a primeira ordem. A primeira prova começa agora." },
  "Prova 1 · Força": { fala: "«Súdito, a Rainha quer ver do que você é capaz. Prova da Força: quinze flexões, e ela conta em voz alta. Quem quer o trono não pode fraquejar.»" },
  "Rainha 1 · Resultado das provas": { narrativa: "Quatro provas, uma Rainha. O jogo fez a contagem. Mas o jogo não coroa ninguém: quem decide se ele conquistou o seu trono é você." },
  "Rainha 1 · Palavra final": { fala: "«Majestade, o reino aguarda a sua sentença. Ele foi conquistado?»" },
  "Rainha 1 · A Rainha entra": { narrativa: "Conquistado. O súdito agora serve, e o reino inteiro se curva. Uma Rainha de trono conquistado precisa ser vista. O salão do desfile está aberto, a música espera, e ele já ocupou a poltrona." },
  "Rainha 2 · O Desfile (apresentação)": { narrativa: "O Salão do Desfile. Luz baixa, música no ponto, uma única poltrona virada para a porta. Ele pediu uma audiência privada e o reino atendeu: a Rainha vai se apresentar no traje que escolheu, e ele vai assistir sem poder tocar." },
  "Rainha 2 · A postura": { narrativa: "Uma Rainha não anda: ela chega. Pare a dois passos dele e gire devagar. Quem admira é ele, e cada segundo de silêncio dele é uma homenagem a você. Ele não pode tocar, e você sabe o quanto isso custa a ele." },
  "Rainha 2 · A entrada": { narrativa: "Tire o headset e espere do lado de fora da porta. Quando a música começar, entre devagar, queixo erguido, olhando só para ele. A poltrona está virada para você, e ele já está com os olhos famintos." },
  "Desfile · Passo 2: a volta": { extra: "\nFRASES MAIS OUSADAS (se os dois gostarem):\n• «Eu quero tirar isso de você e não posso nem encostar.»\n• «Você está me deixando louco só de andar.»\n• «Essa Rainha é a minha perdição.»" },
  "Desfile · Passo 4: o pedido": { fala: "«Majestade, este súdito não aguenta mais ficar longe. Posso me aproximar?»" },
  "Rainha 2 · Transição para o Retrato": { narrativa: "Ele a viu inteira, e olhar não bastou. Uma beleza assim não pode ficar só na memória. A Rainha chamou o retratista da corte, e o único com permissão para entrar no ateliê é ele." },
  "Rainha 3 · O Retrato (apresentação)": { narrativa: "O Ateliê Secreto. Ele foi nomeado retratista particular da Rainha: o único autorizado a registrar a sua beleza, a sua elegância e a sua sensualidade. O retrato é privado, só existe se você quiser, e quem manda é o modelo." },
  "Rainha 3 · As regras do retrato": { narrativa: "O retrato é um segredo entre os dois. Nada vai para a nuvem, nada sai do celular dele, e só fica o que a Rainha aprovar. Uma palavra sua e qualquer foto desaparece na hora." },
  "Retrato · Bloco 2: Sensualidade": { fala: "«Agora eu quero a mulher que existe por baixo da Rainha. Mais perto, mais devagar... me provoca.»", extra: "\nENTRE AS FOTOS, SUSSURRE:\n• «Assim... exatamente assim.»\n• «Você sabe o que isso faz comigo.»" },
  "Retrato · Bloco 3: Ousadia (opcional)": { fala: "«Majestade, a senhora quer que o retratista veja o que mais ninguém vê? A decisão é toda sua.»" },
  "Rainha 3 · Transição para o Banquete": { narrativa: "O retratista guardou a imagem, mas continua faminto, e a Rainha ainda não jantou. A mesa real já está posta. Esta noite ela não pede nada: é servida, sabor por sabor, até o último." },
  "Rainha 4 · O Banquete (apresentação)": { narrativa: "O Banquete Real. Frutas, chocolate morno, gelo e uma bandeja que só a Rainha vai provar. Quem serve é ele, de olhos postos em você. Uma Rainha não escolhe o que vai comer: descobre." },
  "Rainha 4 · A sua parte": { narrativa: "Você só precisa receber. Abra a boca, respire e diga o que acha que é. Cada sabor vai chegar um pouco mais perto do que o anterior. Se algo não agradar, diga «passa» e ele troca na hora." },
  "Rainha 4 · A venda": { narrativa: "Tire o headset. Ele vai vendá-la com um tecido macio, porque o que vem agora se descobre com a boca, com a pele e com a respiração. A Rainha deixa de ver e passa a sentir." },
  "Banquete · Etapa 2: a calda": { fala: "«Agora o banquete chega na pele da Rainha. E eu vou seguir cada gota com a boca.»" },
  "Banquete · Etapa 3: boca a boca": { fala: "«Este sabor vem direto da minha boca. Abra, Majestade.»" },
  "Banquete · Etapa 5: o último sabor": { fala: "«O último sabor do banquete sou eu. Venha me encontrar com essa boca, Majestade, e me diga o que sente.»", extra: "\nSUSSURRE DURANTE:\n• «Você é a coisa mais gostosa que eu já provei.»" },
  "Banquete · Encerramento": { fala: "«A Rainha foi servida e saciada. Mas a noite guarda um último segredo, e ele é só seu.»" },
  "rainha::Presente · Revelação": { narrativa: "Existe uma última coisa que só uma Rainha merece receber. Ele a guardou para este momento, no fundo da noite. Dentro da caixa de veludo há uma joia que não se usa no pescoço." },
  "rainha::Presente · O que é": { narrativa: "Dentro da caixa, um kit para explorar o seu prazer anal. Sim, é isso: ele quer descobrir esse lado com você, devagar e com todo o cuidado. Uma Rainha não recebe ordens: ela decide se, quando e como." },
  "rainha::Presente · Como usar": { narrativa: "Não é obrigação nem meta. Se escolherem usar: muito lubrificante, devagar, no seu ritmo, e ele obedece ao seu primeiro «para». Se doer, para. Sempre. Sem culpa e sem cobrança." },
  "rainha::Presente · A última etapa": { rotulo: "A última tela", titulo: "Tire o headset", narrativa: "Esta é a última tela. Tire o headset: o aposento real é de verdade, e ele já está esperando. Você não precisa voltar aqui. Entregue-se: a Rainha só precisa receber." },
  "Massagem · Etapa 3: o clima muda": { fala: "«O aposento está fechado, Majestade. Ninguém vai nos interromper. Posso continuar?»", extra: "\nAO PÉ DO OUVIDO:\n• «Eu quero cada pedaço seu.»\n• «Você me deixa louco só de te tocar.»" },
  "Massagem · Etapa 4: de frente": { extra: "\nDIGA EM VOZ BAIXA: «Eu estou com muita vontade de você. Me diz o que você quer.»" },
  "Massagem · Etapa 5: a intimidade": { fala: "«Agora a Rainha manda: diga como quer ser tocada, e eu faço exatamente isso.»" },
  "Massagem · Cuidados finais e encerramento": { fala: "«A noite foi sua, Majestade. Conquistada, admirada, retratada, servida e tocada até derreter. O trono continua aqui, esperando por você, e eu também.»" },

  // ---------------- SUBMISSA ----------------
  "Fase 3 · O Território da Submissa": { narrativa: "Existe uma casa onde as regras mudam depois da meia-noite. A porta fechou atrás de você, e quem dá as ordens agora é a voz do jogo. Ele é só o instrumento: obedece ao jogo, e você obedece a ele, pelo tempo que quiser." },
  "Fase 3 · Seu direito de parar": { narrativa: "Toda autoridade tem um limite, e o seu é sagrado. A palavra de segurança, o objeto solto ou duas batidas fortes encerram tudo na hora. «Passo» troca qualquer comando. Obedecer é escolha, e recusar nunca tem punição." },
  "Submissa 1 · Comandos e Posições (apresentação)": { narrativa: "O Treinamento. Toda entrega começa pela obediência, e você acabou de entrar no território sem saber obedecer. Ele foi encarregado de ensinar, comando por comando: postura, movimento e, por último, a sua boca. Responda sempre: «Sim, senhor»." },
  "Submissa 1 · Seu papel": { narrativa: "Seu papel é obedecer sem discutir: uma ordem, uma resposta, «Sim, senhor». Fique na posição até receber a próxima. Se algum comando não servir, diga «passo» e o jogo troca. Quem obedece bem é recompensada." },
  "Submissa 1 · Tire o headset": { narrativa: "Tire o headset e fique de pé, de frente para ele. Mãos atrás das costas, olhos baixos. A voz que vai falar agora é a do jogo, e ela não costuma repetir uma ordem." },
  "Comandos · Nível 1: Postura": { fala: "«Em pé. Mãos atrás das costas, olhos no chão. Você só fala quando eu mandar, e só diz: sim, senhor.»" },
  "Comandos · Nível 2: Movimento": { fala: "«Boa menina. Agora você se move quando eu mandar, para onde eu mandar.»" },
  "Comandos · Nível 3: A boca": { fala: "«A sua boca vai mostrar ao jogo o quanto você sabe obedecer.»" },
  "Comandos · Encerramento": { fala: "«Você obedeceu bem. O jogo está satisfeito, mas ainda não terminou com você.»" },
  "Submissa 1 · Transição": { narrativa: "O jogo gosta de quem obedece, e quem obedece bem pode ser levada mais fundo. A próxima ordem vem da sala ao lado, onde a obediência tem outro nome: disciplina." },
  "Submissa 2 · Palmatória (apresentação)": { narrativa: "A Sala de Disciplina. Obedecer é fácil quando é gostoso. O jogo quer saber se você aguenta o que ele chama de disciplina: ele decide quantas, onde e com que força, sempre dentro do limite que você mesma combinou." },
  "Submissa 2 · Seu papel": { narrativa: "Posição: de quatro, apoiada na cama, quadril erguido. Conte cada uma em voz alta e agradeça. Diga «mais» ou «devagar» para ajustar. Para parar tudo, a palavra de segurança ou o objeto solto, a qualquer momento." },
  "Submissa 2 · Tire o headset": { narrativa: "Tire o headset e vá até a cama. Você sabe a posição. Ele espera em silêncio e não vai repetir a ordem. A cada palmada o jogo faz uma pergunta: você quer mais?" },
  "Palmatória · Aquecimento": { fala: "«Antes da disciplina, o jogo quer sentir a sua pele esquentar.»" },
  "Palmatória · Nível 1": { fala: "«Nível um. Conte cada uma em voz alta e agradeça, boa menina.»" },
  "Palmatória · Nível 2": { fala: "«Nível dois. Você gosta disso, não gosta? Diga em voz alta o quanto.»" },
  "Palmatória · Nível 3": { fala: "«Nível três. Agora peça: diga o que você quer que eu faça com você.»" },
  "Palmatória · Nível 4 (opcional)": { fala: "«Nível quatro. A última série. Só a sua voz decide: mais ou chega.»" },
  "Palmatória · Encerramento": { fala: "«A disciplina terminou. Você foi corajosa e foi minha. Agora quem cuida sou eu.»" },
  "Submissa 2 · Transição": { narrativa: "Você contou, agradeceu e aguentou. O jogo está impressionado, mas ainda não terminou com você. Agora ele vai tirar a sua visão: tudo o que vier a seguir vai ser pele." },
  "Submissa 3 · Corpo Misterioso (apresentação)": { narrativa: "O Quarto Escuro. Sem luz, sem referência: o jogo apaga o mundo para você sentir só pele. Cada toque tem dono e destino, e você precisa descobrir os dois. Quem acerta, escolhe. Quem erra, é escolhida." },
  "Submissa 3 · Seu papel": { narrativa: "Em cada rodada responda duas coisas: com o que ele tocou você e em que parte do corpo. Acertou as duas, a próxima região é sua escolha. Errou, o jogo escolhe. Sem penetração. «Passo» troca a rodada." },
  "Submissa 3 · A venda": { narrativa: "Tire o headset. Ele vai vendá-la com um tecido macio. A partir de agora não existe mais ver: existe sentir, respirar e adivinhar. Deite-se e deixe o escuro fazer o resto." },
  "Corpo · Rodadas 1 a 3: aquecimento": { fala: "«Rodada um. Não vou dizer o que vem. Só sinta e responda.»" },
  "Corpo · Rodadas 4 a 6: a pele": { fala: "«Agora o jogo vai chegar mais perto. Mais devagar, mais quente.»" },
  "Corpo · Rodadas 7 e 8: o ápice": { fala: "«As duas últimas são as mais ousadas. Cor? Se for verde, o jogo vai até onde você deixar.»" },
  "Corpo · Encerramento": { fala: "«O jogo descobriu tudo o que estava escondido. Mas ainda guarda uma última coisa, e ela é só sua.»" },
  "submissa::Presente · Revelação": { narrativa: "Chegou a hora do que o jogo escondeu a noite inteira. A caixa é só sua: uma recompensa para quem obedeceu e um desafio para quem ainda quer mais." },
  "submissa::Presente · O que é": { narrativa: "Dentro da caixa, um kit para o seu prazer anal. Não é uma ordem, é um convite. Aqui, até a obediência tem escolha: o jogo só entrega o que você aceitar, e só quando aceitar." },
  "submissa::Presente · Como usar": { narrativa: "Sem pressa e sem meta. Se escolherem usar: muito lubrificante, devagar, no seu ritmo. Ele obedece ao seu «para» antes de qualquer ordem do jogo. Se doer, para. Sempre." },
  "Presente · O Desafio (regras)": { narrativa: "As regras: você fica em silêncio enquanto ele conta de trás para a frente. Aguentou até zero, vence o nível. Fez um som, a contagem recomeça, sem castigo. São cinco níveis, e você escolhe onde parar." },
  "Presente · A última tela": { rotulo: "A última tela", narrativa: "Fim das telas. Tire o headset. A partir de agora o jogo não fala por escrito: fala no seu ouvido, pela voz dele. Venda nos olhos, objeto na mão, respiração controlada. Boa sorte. Você vai precisar." },
  "Autocontrole · Nível 1": { fala: "«Nível um. Dez segundos. Nem um som.»" },
  "Autocontrole · Nível 2": { fala: "«Nível dois. Quinze segundos. O jogo chegou mais perto. Aguente.»" },
  "Autocontrole · Nível 3": { fala: "«Nível três. Vinte segundos. Eu sei o que o seu corpo quer fazer agora. Não deixe sair um som.»" },
  "Autocontrole · Nível 4": { fala: "«Nível quatro. Trinta segundos. O jogo trouxe ajuda. Tente me enganar.»" },
  "Autocontrole · Nível 5 (opcional)": { fala: "«Nível cinco. O último. Quarenta segundos. Só continuo se você disser verde.»" },
  "Autocontrole · Encerramento e cuidados finais": { fala: "«O desafio terminou. Você obedeceu, aguentou e se entregou. Em qualquer nível em que tenha parado, você venceu. Obrigado por confiar em mim.»" }
};
const usados = new Set();
RODADAS.forEach((r) => {
  const ch = r.rota ? r.rota + "::" + r.nome : null;
  const k = ch && AJ[ch] ? ch : AJ[r.nome] ? r.nome : null;
  if (!k) return;
  usados.add(k);
  const a = AJ[k];
  ["rotulo", "titulo", "narrativa"].forEach((f) => { if (a[f]) r[f] = a[f]; });
  if (a.fala) r.secreto.fala = a.fala;
  if (a.ela) r.secreto.ela = a.ela;
  if (a.extra) r.secreto.instrucao += a.extra;
});
Object.keys(AJ).forEach((k) => { if (!usados.has(k)) throw new Error("Ajuste sem rodada correspondente: " + k); });

// Cenas novas: histórias que faltavam e encerramentos
nova({ nome: "Presente · Como usar", rota: "rainha" }, {
  fase: 3, rota: "rainha", nome: "Presente · A massagem (história)",
  rotulo: "Dinâmica 5 de 5", titulo: "A Massagem da Rainha", img: "massagem",
  narrativa: "Depois de uma noite inteira de conquistas, a Rainha merece o aposento mais quente do reino. Velas acesas, óleo morno, e ele nomeado para servi-la com as mãos. Ele não vai pedir nada: só vai dar, até você derreter.",
  instrucao: "Aparece sozinha na tela dela. Dê um tempo para ela ler e toque em AVANÇAR: a próxima é a última tela dela.",
  tempo: "30 s"
});
nova({ nome: "Presente · Como usar", rota: "submissa" }, {
  fase: 3, rota: "submissa", nome: "Presente · O Desafio (história)",
  rotulo: "Dinâmica 4 de 4", titulo: "O Desafio do Autocontrole", img: "autocontrole",
  narrativa: "O jogo guardou a prova mais difícil para o fim: quem obedeceu a noite inteira merece ser testada onde é mais difícil, dentro do próprio corpo. Ele vai estimular, e você vai segurar o silêncio.",
  instrucao: "Aparece sozinha na tela dela. Dê um tempo para ela ler e toque em AVANÇAR.",
  tempo: "30 s"
});
nova({ nome: "Massagem · Cuidados finais e encerramento", rota: "rainha" }, {
  fase: 3, rota: "rainha", nome: "Rainha · O reino amanhece",
  rotulo: "Fim da jornada", titulo: "O reino amanhece", img: "amanhecerr",
  narrativa: "A noite termina, o trono continua seu. Você foi conquistada, admirada, retratada, servida e tocada até derreter. O reino aprendeu o que você sempre soube: aqui, quem manda é você. E quem te adora está do seu lado.",
  objetivo: "Fechar a Fase 3 com carinho. Tela opcional.",
  instrucao: "Opcional. Se ela quiser, recoloque o headset para ela ler; senão, leia o texto em voz alta, abraçados. Depois toque em ENCERRAR JOGO no painel.",
  tempo: "1 min"
});
nova({ nome: "Autocontrole · Encerramento e cuidados finais", rota: "submissa" }, {
  fase: 3, rota: "submissa", nome: "Submissa · A porta se abre",
  rotulo: "Fim da jornada", titulo: "A porta se abre", img: "amanhecers",
  narrativa: "A casa abre as portas e a noite acaba. Você obedeceu, aguentou e se entregou, e tudo isso foi escolha sua. O jogo se cala. Quem mandou a noite inteira foi você, cada vez que disse sim. Obrigado por confiar.",
  objetivo: "Fechar a Fase 3 com carinho. Tela opcional.",
  instrucao: "Opcional. Se ela quiser, recoloque o headset para ela ler; senão, leia o texto em voz alta, abraçados. Depois toque em ENCERRAR JOGO no painel.",
  tempo: "1 min"
});

// ---------- Veredito da Fase 2 ----------
export const VEREDITO = {
  rotulo: "O Veredito do Desejo", titulo: "Seu presente surpresa",
  analise: {
    rainha: "Suas respostas revelaram alguém que aprecia a adoração, o controle sutil e o prazer de ser o centro absoluto das atenções. Pelo seu perfil, o jogo aponta para você como RAINHA.",
    submissa: "Suas respostas revelaram alguém que se entrega à intensidade, à provocação sem filtros e à adrenalina de perder o controle. Pelo seu perfil, o jogo aponta para você como SUBMISSA.",
    empate: "Suas respostas mostraram um equilíbrio irresistível entre o desejo de ser adorada e a vontade de se entregar sem limites. Você transitou perfeitamente entre RAINHA e SUBMISSA."
  },
  convite: "No entanto, nesta noite, a palavra final é sempre sua. Você acaba de desbloquear um presente especial que definirá seu traje e o rumo das próximas dinâmicas. Escolha qual papel deseja viver agora:",
  opcoes: [
    "A RAINHA · O Poder e a Adoração. Você assume o trono da noite. Ganha um traje temático exclusivo e será mimada, elogiada e servida em cada detalhe. Você dita o ritmo, recebe toda a atenção e faz seus desejos serem cumpridos.",
    "A SUBMISSA · A Entrega e a Intensidade. Você abre mão do controle para viver a pura intensidade. Ganha um traje temático provocante e será conduzida com pegada firme, linguagem sem filtros e dinâmicas onde sua única tarefa é obedecer e sentir."
  ],
  perfis: {
    rainha: { nome: "A Rainha", sub: "O Poder e a Adoração", desc: "Você assume o trono da noite. Ganha um traje temático exclusivo e será mimada, elogiada e servida em cada detalhe. Você dita o ritmo, recebe toda a atenção e faz seus desejos serem cumpridos." },
    submissa: { nome: "A Submissa", sub: "A Entrega e a Intensidade", desc: "Você abre mão do controle para viver a pura intensidade. Ganha um traje temático provocante e será conduzida com pegada firme, linguagem sem filtros e dinâmicas onde sua única tarefa é obedecer e sentir." }
  },
  botoes: ["ESCOLHER SER A RAINHA", "ESCOLHER SER A SUBMISSA"],
  icones: ["coroa", "coleira"],
  arte: { rainha: "coroa", submissa: "coleira", empate: "coroa+coleira" },
  confirmacao: {
    rainha: "Papel confirmado! Prepare-se para receber seu presente e vestir seu novo personagem: A Rainha.",
    submissa: "Papel confirmado! Prepare-se para receber seu presente e vestir seu novo personagem: A Submissa."
  }
};

// ---------- Cartas ----------
export const PONTOS_CARTAS = { dourada: 15, vermelha: 30 };

// DOURADA: conexão, sem contato físico
export const BANCO_DOURADA = [
  { titulo: "O Elogio", narrativa: "Algumas palavras só precisam de coragem para sair.", texto: "Faça um elogio sincero ao seu parceiro." },
  { titulo: "O Dia Mais Feliz", narrativa: "Entre todos os dias, um brilha mais.", texto: "Conte qual foi o momento em que você mais se sentiu feliz ao lado dele." },
  { titulo: "A Admiração", narrativa: "O que a gente admira costuma ficar calado.", texto: "Revele algo que você sempre admirou no seu parceiro." },
  { titulo: "A Lembrança que Volta", narrativa: "Algumas memórias pedem uma segunda chance.", texto: "Conte uma lembrança dos dois que você gostaria de reviver." },
  { titulo: "O Primeiro Encanto", narrativa: "Todo começo tem um detalhe que não se esquece.", texto: "Conte o que mais te encantou nele quando vocês se conheceram." },
  { titulo: "O Sorriso", narrativa: "Existem gestos pequenos com um poder enorme.", texto: "Diga uma coisa que ele faz e que sempre te faz sorrir." },
  { titulo: "Daqui a Dez Anos", narrativa: "O futuro também se conta em voz alta.", texto: "Descreva um momento que você sonha viver com ele no futuro." },
  { titulo: "Obrigada", narrativa: "Há gratidões que ficam esperando a vez.", texto: "Agradeça a ele por algo que você nunca agradeceu." }
];

// VERMELHA: provocação (a nota é só para o controlador)
export const BANCO_VERMELHA = [
  { titulo: "O Sussurro", narrativa: "Algumas frases funcionam melhor quando só uma pessoa as ouve.", texto: "Sussurre uma frase provocante no ouvido do seu parceiro.", nota: "Avise antes de qualquer aproximação. Ele se aproxima e ela sussurra." },
  { titulo: "A Interpretação", narrativa: "Esta noite, você é atriz. O palco é o escuro.", texto: "Faça uma interpretação sensual, gemendo alto e chamando o nome do seu parceiro.", nota: "Sem pressão: se ela ficar tímida, aceite uma versão mais baixa e entre na brincadeira." },
  { titulo: "O Desejo Guardado", narrativa: "Todo desejo começa como um pensamento sem dono.", texto: "Conte algo que você gostaria de experimentar com seu parceiro.", nota: "" },
  { titulo: "O Lugar do Beijo", narrativa: "Às vezes basta descrever, sem mexer um dedo.", texto: "Diga onde você gostaria de ser beijada agora, sem se mexer.", nota: "" },
  { titulo: "A Lembrança Quente", narrativa: "A memória sabe exatamente onde guardou.", texto: "Conte a lembrança mais quente que você tem com ele.", nota: "" },
  { titulo: "Três Palavras", narrativa: "Poucas palavras, bem escolhidas, valem uma noite.", texto: "Diga três palavras que descrevem o que você quer dele esta noite.", nota: "" }
];

// PRETA: três modalidades, sorteadas pelo sistema. Não dá pontos; a recompensa é uma vantagem.
export const PRETA = {
  segredo: {
    nome: "O Segredo Nunca Revelado",
    intro: {
      titulo: "O Segredo Nunca Revelado",
      narrativa: "Há palavras que passam anos esperando a coragem certa. Esta noite, uma delas pode finalmente sair. Aproxime-se, e confie."
    },
    itens: [
      {
        titulo: "A Confissão",
        narrativa: "Aqui ninguém julga. Só escuta.",
        texto: "Existe algo que seu parceiro ainda não sabe sobre você. Conte uma coisa que ele não sabe e você nunca teve coragem de revelar."
      }
    ]
  },
  decisao: {
    nome: "A Decisão Proibida",
    intro: {
      titulo: "A Decisão Proibida",
      narrativa: "Toda escolha tem um preço, e algumas cobram mais do que você imagina. Duas portas. Nenhuma delas é inocente."
    },
    itens: [
      {
        titulo: "A Fantasia Compartilhada",
        texto: "Se essa fantasia pudesse ser realizada envolvendo uma terceira pessoa, qual situação você preferiria?",
        opcoes: [
          "Você realizaria essa experiência com outra mulher.",
          "Você realizaria essa experiência com outro homem."
        ],
        icones: ["mulher", "homem"]
      },
      {
        titulo: "A Terceira Pessoa",
        texto: "Se tivesse que passar uma noite inteira em uma situação de grande intimidade com alguém que não fosse seu parceiro, preferiria que essa pessoa fosse alguém:",
        opcoes: [
          "Completamente desconhecido.",
          "Alguém que você já conhece e considera atraente."
        ],
        icones: ["desconhecido", "conhecido"]
      },
      {
        titulo: "Superpoderes Proibidos",
        texto: "Se pudesse escolher um desses poderes, qual seria?",
        opcoes: [
          "Mente transparente: ler todos os desejos, fantasias e pensamentos íntimos do seu parceiro, mas ele também teria acesso a todos os seus.",
          "Memória revelada: ter acesso a todas as conversas, fotos, vídeos e arquivos que você e seu parceiro apagaram desde o início do relacionamento, mas ele também terá acesso a todo o conteúdo que você já apagou."
        ],
        icones: ["mente", "foto"]
      }
    ]
  },
  leitura: {
    nome: "Leitura de Pensamentos",
    intro: {
      titulo: "Leitura de Pensamentos",
      narrativa: "Ele guardou uma resposta antes de você entrar na sala. Será que você consegue ouvi-la sem que ele diga uma palavra?"
    },
    itens: [
      {
        titulo: "O Cenário Dele",
        texto: "Qual destes cenários ele escolheria para uma noite só de vocês dois?",
        opcoes: ["Um hotel de luxo à beira-mar", "Uma cabana isolada na montanha", "Nossa própria casa, com tudo preparado"]
      },
      {
        titulo: "O Olhar Dele",
        texto: "Qual destas peças ele mais gosta de ver em você?",
        opcoes: ["Lingerie preta de renda", "A camisa dele, e nada mais", "Um vestido justo e salto alto"]
      },
      {
        titulo: "O Ponto Fraco",
        texto: "O que mais o deixa sem controle?",
        opcoes: ["Um sussurro no ouvido", "Beijos no pescoço", "Ser provocado sem poder tocar"]
      },
      {
        titulo: "Quem Conduz",
        texto: "Se pudesse escolher, quem ele preferiria que conduzisse a noite?",
        opcoes: ["Ela, no comando", "Ele, no comando", "Revezando ao longo da noite"]
      }
    ]
  }
};

// Vantagens da Carta Preta (uma por etapa, valem só na fase seguinte)
export const VANTAGENS = [
  { id: "inversao", nome: "Inversão de Papéis", desc: "ele responde no seu lugar a uma pergunta da próxima fase" },
  { id: "futuro", nome: "Visão do Futuro", desc: "espie um desafio da próxima fase" },
  { id: "progresso", nome: "Visão de Progresso", desc: "veja sua pontuação durante a próxima fase" }
];

// Cartas atuais (o sistema novo de cartas entra na próxima entrega)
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

novaAntes("BEBIDA MISTERIOSA", {
  fase: 1, nome: "Transição para a Bebida", rotulo: "Uma pausa", titulo: "O jogo vai servir algo",
  narrativa: "Respire. Antes da próxima pergunta, o jogo preparou uma surpresa para os dois.", img: "transbebida",
  instrucao: "Aparece sozinha. Deixe rolar a animação (se tiver GIF) e toque em AVANÇAR: vem a Bebida Misteriosa. Deixe a bebida pronta antes.",
  tempo: "30 s"
});
